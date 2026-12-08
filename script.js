const status = document.querySelector("#status");

// ISO numeric codes; transcontinental countries are clipped to this map view.
const europeanCountries = new Set([
  "008", "020", "040", "056", "070", "100", "112", "191", "196", "203",
  "208", "233", "246", "250", "276", "300", "348", "352", "372", "380",
  "428", "438", "440", "442", "470", "498", "492", "499", "528", "578",
  "616", "620", "642", "643", "674", "688", "703", "705", "724", "752",
  "756", "792", "804", "807", "826", "336",
]);

const excludedIslandCountries = new Set(["Iceland", "Malta", "Cyprus", "N. Cyprus"]);

// Georgia, Armenia, Azerbaijan, and Iran provide context outlines only.
const contextCountries = new Set(["268", "051", "031", "364"]);

const religionCategoryNames = ["Christian", "Muslim", "Other", "Unaffiliated"];

const religionColumns = [
  "Christians", "Muslims", "Religiously_unaffiliated",
  "Buddhists", "Hindus", "Jews", "Other_religions",
];

function applyMapConfig() {
  if (typeof mapConfig === "undefined" || mapConfig === null ||
      !mapConfig.colors || !mapConfig.religionColors || !mapConfig.crop) {
    throw new Error("config.js must define mapConfig with colors, religionColors, and crop settings.");
  }
  if (!["dark", "light"].includes(mapConfig.colorScheme)) {
    throw new Error("config.js colorScheme must be dark or light.");
  }
  const colorProperties = [
    "page-background", "text-color", "muted-text", "water-color",
    "country-fill", "country-border", "country-hover", "frame-border", "pie-border",
    "slice-border",
  ];
  for (const name of colorProperties) {
    const color = mapConfig.colors[name];
    if (typeof color !== "string" || !CSS.supports("color", color)) {
      throw new Error(`Invalid colors.${name} in config.js.`);
    }
  }
  for (const name of religionCategoryNames) {
    const color = mapConfig.religionColors[name];
    if (typeof color !== "string" || !CSS.supports("color", color)) {
      throw new Error(`Invalid religionColors.${name} in config.js.`);
    }
  }
  if (!Number.isFinite(mapConfig.maxPieRadius) || mapConfig.maxPieRadius <= 0) {
    throw new Error("config.js maxPieRadius must be a positive number.");
  }
  for (const name of ["countryBorderWidth", "pieBorderWidth", "sliceBorderWidth"]) {
    if (!Number.isFinite(mapConfig[name]) || mapConfig[name] < 0) {
      throw new Error(`config.js ${name} must be a nonnegative number.`);
    }
  }
  for (const name of ["west", "east"]) {
    const point = mapConfig.crop[name];
    if (!Array.isArray(point) || point.length !== 2 || !point.every(Number.isFinite) ||
        Math.abs(point[0]) > 180 || Math.abs(point[1]) >= 90) {
      throw new Error(`config.js crop.${name} must contain a valid [longitude, latitude].`);
    }
  }
  if (!Number.isFinite(mapConfig.crop.padding) || mapConfig.crop.padding < 0) {
    throw new Error("config.js crop.padding must be a nonnegative number.");
  }
  const { top, bottom } = mapConfig.crop;
  if (!Number.isFinite(top) || !Number.isFinite(bottom) ||
      top < 0 || bottom > 740 || top >= bottom) {
    throw new Error("config.js crop must satisfy 0 <= top < bottom <= 740.");
  }

  for (const name of colorProperties) {
    document.documentElement.style.setProperty(`--${name}`, mapConfig.colors[name]);
  }
  document.documentElement.style.setProperty("--color-scheme", mapConfig.colorScheme);
  document.documentElement.style.setProperty("--country-border-width", mapConfig.countryBorderWidth);
  document.documentElement.style.setProperty("--pie-border-width", mapConfig.pieBorderWidth);
  document.documentElement.style.setProperty("--slice-border-width", mapConfig.sliceBorderWidth);
}

function parseReligionData(text) {
  const rows = d3.csvParse(text.replace(/^\uFEFF/, ""));
  const requiredColumns = [
    "Region", "Country", "Year", "Population", "Level", "Countrycode",
    ...religionColumns,
  ];
  for (const column of requiredColumns) {
    if (!rows.columns.includes(column)) {
      throw new Error(`data.csv is missing the ${column} column.`);
    }
  }

  const data = new Map();
  for (const row of rows.filter(row => row.Region.trim() === "Europe" && row.Level.trim() === "1")) {
    const name = row.Country.trim();
    const code = row.Countrycode.trim();
    if (!name || !/^\d{1,3}$/.test(code) || !/^\d{4}$/.test(row.Year.trim())) {
      throw new Error(`Invalid country, code, or year in data.csv for ${name || "an unnamed row"}.`);
    }
    const key = code.padStart(3, "0");
    if (data.has(key)) {
      throw new Error(`Duplicate country in data.csv: ${name}. Supply one year per country.`);
    }

    const counts = {};
    for (const column of ["Population", ...religionColumns]) {
      const value = row[column].trim();
      if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(value)) {
        throw new Error(`Invalid ${column} count in data.csv for ${name}.`);
      }
      const count = Number(value.replace(/,/g, ""));
      if (!Number.isSafeInteger(count)) {
        throw new Error(`${column} count is too large in data.csv for ${name}.`);
      }
      counts[column] = count;
    }
    const values = [
      counts.Christians,
      counts.Muslims,
      counts.Buddhists + counts.Hindus + counts.Jews + counts.Other_religions,
      counts.Religiously_unaffiliated,
    ];
    const total = d3.sum(values);
    if (counts.Population <= 0 || total <= 0 || !Number.isSafeInteger(total)) {
      throw new Error(`Invalid population or religion total in data.csv for ${name}.`);
    }
    data.set(key, {
      name,
      year: row.Year.trim(),
      population: counts.Population / 1e6,
      values,
      total,
    });
  }
  if (!data.size) {
    throw new Error("data.csv contains no European country rows.");
  }
  if (new Set([...data.values()].map(country => country.year)).size !== 1) {
    throw new Error("data.csv must contain the same year for all countries.");
  }
  return data;
}

// World Atlas does not supply an ISO code for Kosovo.
function countryCode(country) {
  return country.properties.name === "Kosovo" ? "412" : String(country.id).padStart(3, "0");
}

async function drawMap() {
  try {
    applyMapConfig();
    const isTreemap = document.querySelector("#map").dataset.chart === "treemap";
    if (!window.d3 || !window.topojson) {
      throw new Error("The map libraries could not be loaded.");
    }
    const religionCategories = religionCategoryNames.map(name => ({
      name,
      color: mapConfig.religionColors[name],
    }));

    const [world, csv] = await Promise.all([
      d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json"),
      d3.text("data.csv"),
    ]);
    const religionData = parseReligionData(csv);
    const allCountries = topojson.feature(world, world.objects.countries).features
      .filter(country =>
        europeanCountries.has(String(country.id)) ||
        contextCountries.has(countryCode(country)) ||
        country.properties.name === "Kosovo" ||
        country.properties.name === "N. Cyprus"
      );
    const countries = allCountries.filter(country =>
      !excludedIslandCountries.has(country.properties.name)
    );
    const populationCountries = countries.filter(country =>
      !contextCountries.has(countryCode(country))
    );

    const projection = d3.geoConicConformal()
      .parallels([40, 65])
      .rotate([-15, 0])
      .center([0, 54])
      .fitExtent([[24, 24], [936, 716]], {
        type: "MultiPoint",
        coordinates: [
          [-12, 35], [15, 35], [40, 35],
          [-12, 71], [15, 71], [40, 71],
        ],
      });
    const west = projection(mapConfig.crop.west)[0] - mapConfig.crop.padding;
    const east = projection(mapConfig.crop.east)[0] + mapConfig.crop.padding;
    if (!Number.isFinite(west) || !Number.isFinite(east) || west >= east) {
      throw new Error("config.js crop anchors must define a western edge before the eastern edge.");
    }
    projection.clipExtent([[west, 0], [east, 740]]);
    // Crop the frame without changing the visible-shape centroids used for charts.
    const { top, bottom } = mapConfig.crop;
    d3.select("#map").attr("viewBox", `${west} ${top} ${east - west} ${bottom - top}`);
    const path = d3.geoPath(projection);

    const missingCountries = populationCountries
      .filter(country => !religionData.has(countryCode(country)))
      .map(country => country.properties.name);
    if (missingCountries.length) {
      console.warn("No CSV data for:", missingCountries.join(", "));
      document.querySelector("#data-note").textContent =
        `No CSV data for ${missingCountries.join(", ")}. Outlines only; no ${isTreemap ? "treemaps" : "pie charts"}.`;
    }

    const populations = populationCountries
      .filter(country => religionData.has(countryCode(country)))
      .map(country => {
        const data = religionData.get(countryCode(country));
        const center = path.centroid(country);
        if (!center.every(Number.isFinite)) {
          throw new Error(`Unable to calculate the map center for ${data.name}.`);
        }
        return { ...data, code: countryCode(country), center };
      });
    if (!populations.length) {
      throw new Error("No CSV country rows match this map view.");
    }
    const radius = d3.scaleSqrt()
      .domain([0, d3.max(populations, country => country.population)])
      .range([0, mapConfig.maxPieRadius]);
    const formatPopulation = d3.format(",.3~f");
    const formatCount = d3.format(",d");
    const formatShare = d3.format(".1%");
    const pie = d3.pie().sort(null).value(category => category.count);
    const arc = d3.arc()
      .innerRadius(0)
      .outerRadius(slice => radius(slice.data.population));

    const countryShapes = d3.select("#map")
      .append("g")
      .selectAll("path")
      .data(countries)
      .join("path")
      .attr("class", "country")
      .attr("d", path);
    countryShapes.append("title")
      .text(country => {
        const name = country.properties.name;
        if (contextCountries.has(countryCode(country))) {
          return `${name} (context outline)`;
        }
        return religionData.has(countryCode(country)) ? name : `${name} (no CSV data)`;
      });

    const countryCharts = d3.select("#map")
      .append("g")
      .selectAll("g")
      .data(populations.sort((a, b) => b.population - a.population))
      .join("g")
      .attr("class", isTreemap ? "country-treemap" : "country-pie")
      .attr("transform", country => `translate(${country.center[0]}, ${country.center[1]})`);

    function highlightCountry(code) {
      countryShapes.classed("is-highlighted", country => countryCode(country) === code);
    }

    countryShapes
      .on("pointerenter", (_, country) => highlightCountry(countryCode(country)))
      .on("pointerleave", () => highlightCountry(null));
    countryCharts
      .on("pointerenter", (_, country) => highlightCountry(country.code))
      .on("pointerleave", () => highlightCountry(null));

    function categoriesFor(country) {
      return religionCategories.map((category, index) => ({
        ...category,
        count: country.values[index],
        share: country.values[index] / country.total,
        population: country.population,
        country: country.name,
        year: country.year,
      }));
    }

    let segments;
    if (isTreemap) {
      countryCharts.each(function(country) {
        const side = Math.sqrt(Math.PI) * radius(country.population);
        const root = d3.hierarchy({ children: categoriesFor(country) })
          .sum(category => category.count || 0);
        d3.treemap().size([side, side]).padding(0).round(false)(root);
        d3.select(this)
          .selectAll("rect")
          .data(root.leaves())
          .join("rect")
          .attr("class", "population-slice")
          .attr("x", leaf => leaf.x0 - side / 2)
          .attr("y", leaf => leaf.y0 - side / 2)
          .attr("width", leaf => leaf.x1 - leaf.x0)
          .attr("height", leaf => leaf.y1 - leaf.y0);
        d3.select(this).append("rect")
          .attr("class", "pie-outline")
          .attr("x", -side / 2)
          .attr("y", -side / 2)
          .attr("width", side)
          .attr("height", side)
          .attr("aria-hidden", "true");
      });
      segments = countryCharts.selectAll(".population-slice");
    } else {
      segments = countryCharts
        .selectAll("path")
        .data(country => pie(categoriesFor(country)))
        .join("path")
        .attr("d", arc);
      countryCharts.append("circle")
        .attr("class", "pie-outline")
        .attr("r", country => radius(country.population))
        .attr("aria-hidden", "true");
    }

    segments
      .attr("class", "population-slice")
      .attr("fill", slice => slice.data.color)
      .append("title")
      .text(slice =>
        `${slice.data.country} (${slice.data.year}): ${slice.data.name} ${formatShare(slice.data.share)}\n` +
        `${formatCount(slice.data.count)} people\n` +
        `Total population: ${formatPopulation(slice.data.population)} million`
      );

    const displayedNames = new Set(countries.map(country => country.properties.name));
    // A mesh draws shared arcs once, instead of stroking both neighbouring polygons.
    const boundaries = topojson.mesh(world, {
      type: "GeometryCollection",
      geometries: world.objects.countries.geometries.filter(country =>
        displayedNames.has(country.properties.name)
      ),
    });
    d3.select("#map")
      .append("path")
      .datum(boundaries)
      .attr("class", "country-borders")
      .attr("aria-hidden", "true")
      .attr("d", path);

    const religionLegend = d3.select("#religion-legend")
      .selectAll("li")
      .data(religionCategories)
      .join("li");
    const legendSwatches = religionLegend.append("svg")
      .attr("class", "legend-swatch")
      .attr("viewBox", "0 0 24 14")
      .attr("aria-hidden", "true");
    if (isTreemap) {
      legendSwatches.append("rect")
        .attr("width", 24)
        .attr("height", 14)
        .attr("fill", category => category.color);
    } else {
      legendSwatches.append("path")
        .attr("transform", "translate(2, 7)")
        .attr("d", d3.arc().innerRadius(0).outerRadius(20)
          .startAngle(Math.PI / 2 - Math.PI / 12)
          .endAngle(Math.PI / 2 + Math.PI / 12)())
        .attr("fill", category => category.color);
    }
    religionLegend.append("span").text(category => category.name);

    status.hidden = true;
  } catch (error) {
    console.error("Unable to render the Europe map:", error);
    status.textContent = `Unable to load the map: ${error.message} ` +
      "Check config.js, data.csv, and your connection. Open this page through a local HTTP server, not file://.";
  }
}

drawMap();
