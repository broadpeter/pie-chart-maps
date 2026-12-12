function initializeMap(root, mapConfig, instanceId) {
const mapElement = root.querySelector(".map-svg, #map");
const status = root.querySelector(".map-status, #status");
const dataNote = root.querySelector(".data-note, #data-note");
const tooltipId = instanceId ? `country-tooltip-${instanceId}` : "country-tooltip";
const eventNamespace = `map-tooltip${instanceId}`;
const landClipId = instanceId ? `land-clip-${instanceId}` : "land-clip";

// ISO numeric codes; transcontinental countries are clipped to this map view.
const europeanCountries = new Set([
  "008", "020", "040", "056", "070", "100", "112", "191", "196", "203",
  "208", "233", "246", "250", "276", "300", "348", "352", "372", "380",
  "428", "438", "440", "442", "470", "498", "492", "499", "528", "578",
  "616", "620", "642", "643", "674", "688", "703", "705", "724", "752",
  "756", "792", "804", "807", "826", "336",
]);

const excludedIslandCountries = new Set(["Iceland", "Malta", "Cyprus", "N. Cyprus"]);

const countryInitials = {
  "008": "Alb", "020": "And", "040": "Aut", "056": "Bel", "070": "BiH",
  "100": "Bul", "112": "Blr", "191": "Cro", "196": "Cyp", "203": "Cze",
  "208": "Den", "233": "Est", "246": "Fin", "250": "Fra", "276": "Ger",
  "300": "Gre", "336": "Vat", "348": "Hun", "352": "Ice", "372": "Irl",
  "380": "Ita", "412": "Kos", "428": "Lat", "438": "Lie", "440": "Lit",
  "442": "Lux", "470": "Mlt", "492": "Mon", "498": "Mda", "499": "Mne",
  "528": "Ned", "578": "Nor", "616": "Pol", "620": "Por", "642": "Rou",
  "643": "Rus", "674": "SMr", "688": "Srb", "703": "Svk", "705": "Slo",
  "724": "Esp", "752": "Swe", "756": "Sui", "792": "Tur", "804": "Ukr",
  "807": "MKd", "826": "Gbr",
};

// Georgia, Armenia, Azerbaijan, and Iran provide context outlines only.
const contextCountries = new Set(["268", "051", "031", "364"]);

const isDenominationMap = mapElement.dataset.religionGroups === "denominations";
if (isDenominationMap && typeof denominationColors !== "undefined") {
  mapConfig = { ...mapConfig, religionColors: denominationColors };
}
const religionCategoryNames = isDenominationMap ?
  ["Catholic", "Protestant", "Orthodox", "Muslim", "Other", "Unaffiliated"] :
  ["Christian", "Muslim", "Other", "Unaffiliated"];

const religionColumns = [
  "Christians", "Muslims", "Religiously_unaffiliated",
  "Buddhists", "Hindus", "Jews", "Other_religions",
];

function applyMapConfig() {
  if (typeof mapConfig === "undefined" || mapConfig === null ||
      !mapConfig.colors || !mapConfig.religionColors || !mapConfig.crop ||
      !mapConfig.tooltip || !mapConfig.tooltip.colors) {
    throw new Error("config.js must define mapConfig with colors, religionColors, crop, and tooltip settings.");
  }
  if (!["dark", "light"].includes(mapConfig.colorScheme)) {
    throw new Error("config.js colorScheme must be dark or light.");
  }
  if (typeof mapConfig.showCountryLabels !== "boolean") {
    throw new Error("config.js showCountryLabels must be true or false.");
  }
  const colorProperties = [
    "page-background", "text-color", "muted-text", "water-color",
    "country-fill", "country-border", "country-hover", "frame-border", "pie-border",
    "slice-border", "pie-hover-border",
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
      throw new Error(`Invalid religionColors.${name} in ${isDenominationMap ? "denominations.js" : "config.js"}.`);
    }
  }
  const tooltipPositiveLengths = ["barWidth", "barHeight", "fontSize", "headingFontSize", "labelFontSize"];
  const tooltipLengths = [
    ...tooltipPositiveLengths, "nameBarGap", "barCountGap", "padding", "rowPadding",
    "borderWidth", "borderRadius", "labelInset", "labelOffsetY", "pointerGap",
  ];
  for (const name of tooltipLengths) {
    const value = mapConfig.tooltip[name];
    const positive = tooltipPositiveLengths.includes(name);
    if (!Number.isFinite(value) || value < 0 || (positive && value === 0)) {
      throw new Error(`config.js tooltip.${name} must be ${positive ? "a positive" : "a nonnegative"} number.`);
    }
  }
  const tooltipColors = [
    "background", "text", "muted-text", "border", "bar-track", "light-bar-text", "dark-bar-text",
  ];
  for (const name of tooltipColors) {
    const color = mapConfig.tooltip.colors[name];
    if (typeof color !== "string" || !CSS.supports("color", color)) {
      throw new Error(`Invalid tooltip.colors.${name} in config.js.`);
    }
  }
  if (typeof mapConfig.tooltip.shadow !== "string" || !CSS.supports("box-shadow", mapConfig.tooltip.shadow)) {
    throw new Error("Invalid tooltip.shadow in config.js.");
  }
  if (!Number.isFinite(mapConfig.maxPieRadius) || mapConfig.maxPieRadius <= 0) {
    throw new Error("config.js maxPieRadius must be a positive number.");
  }
  for (const name of [
    "countryBorderWidth", "pieBorderWidth", "pieHoverBorderWidth",
    "sliceBorderWidth", "labelOutlineWidth", "mapHeightOffset", "frameStrokeWidth",
  ]) {
    if (!Number.isFinite(mapConfig[name]) || mapConfig[name] < 0) {
      throw new Error(`config.js ${name} must be a nonnegative number.`);
    }
  }
  if (!["none", "land", "full", "land-frame"].includes(mapConfig.frameType)) {
    throw new Error('config.js frameType must be "none", "land", "full", or "land-frame".');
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
  document.documentElement.style.setProperty("--pie-hover-border-width", mapConfig.pieHoverBorderWidth);
  document.documentElement.style.setProperty("--slice-border-width", mapConfig.sliceBorderWidth);
  document.documentElement.style.setProperty("--label-outline-width", mapConfig.labelOutlineWidth);
  document.documentElement.style.setProperty("--map-height-offset", `${mapConfig.mapHeightOffset}px`);
  for (const name of tooltipLengths) {
    const property = name.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`);
    document.documentElement.style.setProperty(`--tooltip-${property}`, `${mapConfig.tooltip[name]}px`);
  }
  for (const name of tooltipColors) {
    document.documentElement.style.setProperty(`--tooltip-${name}`, mapConfig.tooltip.colors[name]);
  }
  document.documentElement.style.setProperty("--tooltip-shadow", mapConfig.tooltip.shadow);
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
    const isTreemap = mapElement.dataset.chart === "treemap";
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
    const populationData = parseReligionData(csv);
    const religionData = isDenominationMap ?
      parseDenominationData(await d3.text("data2.csv"), populationData) : populationData;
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
    const cropWidth = east - west;
    const cropHeight = bottom - top;
    d3.select(mapElement).attr("viewBox", `${west} ${top} ${cropWidth} ${cropHeight}`);
    root.querySelector(".map-container").style.setProperty(
      "--map-aspect-ratio", `${cropWidth} / ${cropHeight}`
    );
    const path = d3.geoPath(projection);

    const missingCountries = populationCountries
      .filter(country => !religionData.has(countryCode(country)))
      .map(country => country.properties.name);
    if (missingCountries.length) {
      console.warn("No CSV data for:", missingCountries.join(", "));
      dataNote.textContent =
        `No CSV data for ${missingCountries.join(", ")}. Outlines only; no ${isTreemap ? "treemaps" : "pie charts"}.`;
    }
    const missingPopulation = populationCountries
      .filter(country => religionData.has(countryCode(country)) &&
        !(religionData.get(countryCode(country)).population > 0))
      .map(country => country.properties.name);
    if (missingPopulation.length) {
      console.warn("No data.csv population for:", missingPopulation.join(", "));
      dataNote.textContent +=
        ` No data.csv population for ${missingPopulation.join(", ")}. Outlines only.`;
    }

    const populations = populationCountries
      .filter(country => religionData.has(countryCode(country)) &&
        religionData.get(countryCode(country)).population > 0)
      .map(country => {
        const data = religionData.get(countryCode(country));
        const center = path.centroid(country);
        if (!center.every(Number.isFinite)) {
          throw new Error(`Unable to calculate the map center for ${data.name}.`);
        }
        return { ...data, code: countryCode(country), center };
      });
    if (!populations.length) {
      throw new Error(isDenominationMap ?
        "No countries have both data2.csv shares and data.csv population in this map view." :
        "No CSV country rows match this map view.");
    }
    const radius = d3.scaleSqrt()
      .domain([0, d3.max(populations, country => country.population)])
      .range([0, mapConfig.maxPieRadius]);
    const formatPopulation = d3.format(",.3~f");
    const formatCount = d3.format(",d");
    const formatShare = d3.format(".1%");
    const formatMillions = d3.format(".1f");
    const formatTooltipCount = count => `${formatMillions(count / 1e6)}m`;
    const pie = d3.pie()
      .sortValues(isDenominationMap ? d3.descending : null)
      .value(category => category.count);
    const arc = d3.arc()
      .innerRadius(0)
      .outerRadius(slice => radius(slice.data.population));

    const countryShapes = d3.select(mapElement)
      .append("g")
      .selectAll("path")
      .data(countries)
      .join("path")
      .attr("class", "country")
      .attr("d", path);
    countryShapes
      .attr("aria-label", country => {
        const name = country.properties.name;
        if (contextCountries.has(countryCode(country))) {
          return `${name} (context outline)`;
        }
        return religionData.has(countryCode(country)) ? name : `${name} (no CSV data)`;
      });

    const countryCharts = d3.select(mapElement)
      .append("g")
      .selectAll("g")
      .data(populations.sort((a, b) => b.population - a.population))
      .join("g")
      .attr("class", isTreemap ? "country-treemap" : "country-pie")
      .attr("aria-label", country => isDenominationMap ? country.name : `${country.name} (${country.year})`);

    // Apply collision/force simulation for treemaps to prevent overlaps
    // Skip collision if data-collision="off" (for experimental versions)
    const collisionMode = mapElement.dataset.collision;
    if (isTreemap && collisionMode !== "off") {
      const gap = collisionMode === "rect" ? 2 : 3;  // 2px for rect method, 3px for legacy
      
      // Build nodes for force simulation
      const nodes = populations.map(country => {
        const side = Math.sqrt(Math.PI) * radius(country.population);
        return {
          id: country.name,
          ax: country.center[0],  // Anchor position (original geographic center)
          ay: country.center[1],
          x: country.center[0],   // Current position
          y: country.center[1],
          s: side / 2,  // Half-width/height of square
        };
      });

      // Custom rectangular collision force (d3.forceCollide is circular only)
      function forceCollideRect(padding = 0) {
        let forceNodes;
        function force(alpha) {
          const strength = 0.7;
          for (let i = 0; i < forceNodes.length; i++) {
            for (let j = i + 1; j < forceNodes.length; j++) {
              const a = forceNodes[i], b = forceNodes[j];
              const dx = b.x - a.x, dy = b.y - a.y;
              const minX = (a.s + b.s) + padding;
              const minY = (a.s + b.s) + padding;
              const ox = minX - Math.abs(dx);
              const oy = minY - Math.abs(dy);
              if (ox > 0 && oy > 0) {
                // Push apart along the axis of least penetration
                if (ox < oy) {
                  const push = ox * strength * (dx < 0 ? -1 : 1) / 2;
                  a.x -= push;
                  b.x += push;
                } else {
                  const push = oy * strength * (dy < 0 ? -1 : 1) / 2;
                  a.y -= push;
                  b.y += push;
                }
              }
            }
          }
        }
        force.initialize = n => (forceNodes = n);
        return force;
      }

      // Run D3 force simulation with rectangular collision
      const sim = d3.forceSimulation(nodes)
        .force("x", d3.forceX(d => d.ax).strength(0.08))
        .force("y", d3.forceY(d => d.ay).strength(0.08))
        .force("collide", forceCollideRect(gap))
        .stop();

      for (let i = 0; i < 300; i++) sim.tick();

      // Update populations array with new positions from simulation
      nodes.forEach((node, index) => {
        populations[index].center = [node.x, node.y];
      });

      // Debug: Add rectangles showing collision boundaries
      if (mapConfig.showDebugCollisionCircles) {
        d3.select(mapElement).append("g").attr("class", "collision-debug")
          .selectAll("rect")
          .data(nodes)
          .join("rect")
          .attr("x", d => d.x - d.s)
          .attr("y", d => d.y - d.s)
          .attr("width", d => d.s * 2)
          .attr("height", d => d.s * 2)
          .attr("fill", "none")
          .attr("stroke", "#ff6b6b")
          .attr("stroke-width", 1)
          .attr("opacity", 0.6)
          .attr("pointer-events", "none");
      }
    }

    countryCharts.attr("transform", country => `translate(${country.center[0]}, ${country.center[1]})`);

    const tooltip = d3.select("body").append("div")
      .attr("id", tooltipId)
      .attr("class", "map-tooltip")
      .attr("role", "tooltip")
      .property("hidden", true);

    const colorCanvas = document.createElement("canvas");
    colorCanvas.width = colorCanvas.height = 1;
    colorCanvas.style.colorScheme = mapConfig.colorScheme;
    const colorContext = colorCanvas.getContext("2d", { willReadFrequently: true });
    if (!colorContext) {
      throw new Error("Unable to calculate tooltip label contrast.");
    }

    function tooltipLabelColor(fill) {
      colorContext.clearRect(0, 0, 1, 1);
      colorContext.fillStyle = "Canvas";
      colorContext.fillRect(0, 0, 1, 1);
      // Composite native CSS colors, including transparency, before measuring contrast.
      for (const element of [document.documentElement, tooltip.node(), fill.parentElement, fill]) {
        colorContext.fillStyle = getComputedStyle(element).backgroundColor;
        colorContext.fillRect(0, 0, 1, 1);
      }
      const channels = [...colorContext.getImageData(0, 0, 1, 1).data].slice(0, 3)
        .map(value => {
          const channel = value / 255;
          return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
        });
      const luminance = channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
      return mapConfig.tooltip.colors[luminance > 0.179 ? "light-bar-text" : "dark-bar-text"];
    }

    function updateTooltip(code) {
      tooltip.selectAll("*").remove();
      tooltip.classed("is-stacked", false);
      tooltip.property("hidden", code === null);
      d3.select(mapElement).attr("aria-describedby", code === null ? null : tooltipId);
      if (code === null) return;

      const country = religionData.get(code);
      const shape = countries.find(country => countryCode(country) === code);
      const heading = tooltip.append("div").attr("class", "tooltip-heading");
      heading.append("h2").text(country ? country.name : shape.properties.name);
      if (!country) {
        tooltip.append("p").attr("class", "tooltip-empty")
          .text(contextCountries.has(code) ?
            "Context outline only. No population or religion data supplied." :
            "No population or religion data supplied in the CSV.");
        return;
      }

      const categories = categoriesFor(country).sort((a, b) => b.count - a.count);
      const largestCount = categories[0].count;
      const table = tooltip.append("table");
      const rows = table.append("tbody").selectAll("tr")
        .data(categories).join("tr");
      rows.append("th").attr("scope", "row").text(category => category.name);
      const bars = rows.append("td").attr("class", "tooltip-bar-cell")
        .append("span").attr("class", "tooltip-bar");
      bars.append("span").attr("class", "tooltip-bar-fill")
        .attr("aria-hidden", "true")
        .style("background-color", category => category.color)
        .style("width", category => `${category.count / largestCount * 100}%`);
      bars.append("span").attr("class", "tooltip-bar-label")
        .text(category => formatShare(category.share));
      if (!isDenominationMap) {
        rows.append("td").attr("class", "tooltip-count").text(category => formatTooltipCount(category.count));
      }
      const nameWidth = d3.max(rows.select("th").nodes(), name => {
        const range = document.createRange();
        range.selectNodeContents(name);
        return range.getBoundingClientRect().width;
      });
      tooltip.style("--tooltip-name-width", `${nameWidth}px`);
      tooltip.classed("is-stacked", tooltip.node().scrollWidth > tooltip.node().clientWidth + 1);
      function layoutBarLabels() {
        bars.style("margin-right", null);
        let overflow = 0;
        bars.each(function() {
          const fill = this.querySelector(".tooltip-bar-fill");
          const fillWidth = fill.getBoundingClientRect().width;
          const label = this.querySelector(".tooltip-bar-label");
          const labelWidth = label.getBoundingClientRect().width;
          const inset = mapConfig.tooltip.labelInset;
          const fitsInside = fillWidth >= labelWidth + inset * 2;
          const left = fitsInside ? fillWidth - labelWidth - inset : fillWidth + inset;
          d3.select(label).classed("is-inside", fitsInside)
            .style("left", `${left}px`)
            .style("color", fitsInside ? tooltipLabelColor(fill) : null);
          overflow = Math.max(overflow, left + labelWidth - this.getBoundingClientRect().width);
        });
        bars.style("margin-right", `${overflow}px`);
      }
      layoutBarLabels();
      if (!tooltip.classed("is-stacked") && tooltip.node().scrollWidth > tooltip.node().clientWidth + 1) {
        tooltip.classed("is-stacked", true);
        layoutBarLabels();
      }
    }

    function positionTooltip(event) {
      if (tooltip.property("hidden")) return;
      const { width, height } = tooltip.node().getBoundingClientRect();
      const gap = mapConfig.tooltip.pointerGap;
      const inset = 12;
      const chart = countryCharts.filter(country => country.code === highlightedCode).node();
      const anchor = chart ? chart.getBoundingClientRect() : null;
      
      const isMobile = window.innerWidth < 768;
      
      let left, top;
      
      if (isMobile && anchor) {
        // Mobile: position above or below the chart based on its position in viewport
        const chartCenterY = anchor.top + anchor.height / 2;
        const viewportMiddle = window.innerHeight / 2;
        
        // Position tooltip above or below chart
        if (chartCenterY < viewportMiddle) {
          // Chart in top half → position below
          top = anchor.bottom + gap;
        } else {
          // Chart in bottom half → position above
          top = anchor.top - gap - height;
        }
        
        // Center horizontally relative to chart
        left = anchor.left + (anchor.width - width) / 2;
      } else {
        // Desktop: original behavior (right-side positioning with fallback to left)
        left = (anchor ? anchor.right : event.clientX) + gap;
        top = anchor ? anchor.top + (anchor.height - height) / 2 : event.clientY + gap;
        
        if (left + width > window.innerWidth - inset) {
          left = (anchor ? anchor.left : event.clientX) - gap - width;
        }
        if (!anchor && top + height > window.innerHeight - inset) top = event.clientY - gap - height;
      }
      
      tooltip.style("left", `${Math.max(inset, Math.min(left, window.innerWidth - width - inset))}px`)
        .style("top", `${Math.max(inset, Math.min(top, window.innerHeight - height - inset))}px`);
    }

    let raisedChart = null;
    let highlightedCode = null;

    function moveChart(node, parent, next) {
      if (typeof parent.moveBefore === "function") {
        parent.moveBefore(node, next);
      } else {
        parent.insertBefore(node, next);
        // Traditional reparenting resets SVG styles; establish the stroke before toggling hover.
        getComputedStyle(node.querySelector(".pie-outline")).stroke;
      }
    }

    function highlightCountry(code) {
      if (code === highlightedCode) return;
      highlightedCode = code;
      updateTooltip(code);
      countryShapes.classed("is-highlighted", country => countryCode(country) === code);
      if (raisedChart) {
        moveChart(raisedChart.node, raisedChart.parent, raisedChart.next);
        raisedChart = null;
      }
      const chart = countryCharts.filter(country => country.code === code).node();
      if (chart) {
        raisedChart = {
          node: chart,
          parent: chart.parentNode,
          next: chart.nextSibling,
        };
        // Move only the active chart above the borders, not the whole chart layer.
        moveChart(chart, mapElement, null);
      }
      countryCharts.classed("is-highlighted", country => country.code === code);
    }

    let clickableTooltipActive = false;
    let lastTouchTapCode = null;
    let lastTouchTapTime = 0;

    // Delegation keeps hover stable when the active pie changes SVG parents.
    d3.select(mapElement)
      .on("pointermove", event => {
        if (clickableTooltipActive) return;
        const chart = event.target.closest(".country-pie, .country-treemap");
        const country = event.target.closest(".country");
        highlightCountry(chart ? chart.__data__.code :
          country ? countryCode(country.__data__) : null);
        positionTooltip(event);
      })
      .on("pointerleave", () => {
        if (clickableTooltipActive) return;
        highlightCountry(null);
        lastTouchTapCode = null;
      })
      .on("pointerdown", event => {
        // On touch/pen input, show tooltip like hover preview
        if (event.pointerType === "touch" || event.pointerType === "pen") {
          const chart = event.target.closest(".country-pie, .country-treemap");
          const country = event.target.closest(".country");
          const code = chart ? chart.__data__.code :
            country ? countryCode(country.__data__) : null;
          
          if (code) {
            // Only update tap tracking if this is a new country or no country is currently pinned
            // This allows the click handler to properly detect toggle-off on the pinned country
            if (!clickableTooltipActive || code !== highlightedCode) {
              lastTouchTapCode = code;
              lastTouchTapTime = Date.now();
            }
            highlightCountry(code);
            positionTooltip(event);
          }
        }
      })
      .on("click", event => {
        const chart = event.target.closest(".country-pie, .country-treemap");
        const country = event.target.closest(".country");
        const code = chart ? chart.__data__.code :
          country ? countryCode(country.__data__) : null;
        
        // Check if this click is part of an immediate tap sequence (within 300ms)
        const isImmediateClickAfterTap = code === lastTouchTapCode && (Date.now() - lastTouchTapTime < 300);
        
        if (code) {
          if (isImmediateClickAfterTap) {
            // This is the click that comes right after a tap - make it sticky
            clickableTooltipActive = true;
            lastTouchTapCode = null;
          } else if (code === highlightedCode && clickableTooltipActive) {
            // Clicked same sticky country again - toggle off
            highlightCountry(null);
            clickableTooltipActive = false;
            lastTouchTapCode = null;
          } else {
            // Clicked a different country - switch to it (make it sticky)
            highlightCountry(code);
            clickableTooltipActive = true;
            lastTouchTapCode = null;
            positionTooltip(event);
          }
        } else {
          // Clicked outside any country - dismiss tooltip
          if (clickableTooltipActive) {
            highlightCountry(null);
            clickableTooltipActive = false;
            lastTouchTapCode = null;
          }
        }
        event.stopPropagation();
      });
    
    d3.select("body").on(`click.${eventNamespace}`, event => {
      if (clickableTooltipActive && !mapElement.contains(event.target) &&
          !tooltip.node().contains(event.target)) {
        highlightCountry(null);
        clickableTooltipActive = false;
        lastTouchTapCode = null;
      }
    });
    
    d3.select(window).on(`scroll.${eventNamespace} resize.${eventNamespace}`, () => {
      highlightCountry(null);
      clickableTooltipActive = false;
      lastTouchTapCode = null;
    });
    
    // Dismiss tooltip on map container scroll (horizontal on all viewports, vertical on mobile)
    d3.select(root.querySelector(".map-container")).on(`scroll.${eventNamespace}`, () => {
      highlightCountry(null);
      clickableTooltipActive = false;
      lastTouchTapCode = null;
    });
    
    d3.select(document.fonts).on(`loadingdone.${eventNamespace}`, () => {
      if (clickableTooltipActive) return;
      highlightCountry(null);
      lastTouchTapCode = null;
    });
    d3.select(document).on(`keydown.${eventNamespace}`, event => {
      if (event.key === "Escape") {
        highlightCountry(null);
        clickableTooltipActive = false;
        lastTouchTapCode = null;
      }
    });

    function categoriesFor(country) {
      return religionCategories.map((category, index) => ({
        ...category,
        count: country.values[index],
        share: country.values[index] / (isDenominationMap ? 100 : country.total),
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
      .attr("aria-label", slice => isDenominationMap ?
        `${slice.data.country}: ${slice.data.name} ${formatShare(slice.data.share)}` :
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
    d3.select(mapElement)
      .append("path")
      .datum(boundaries)
      .attr("class", "country-borders")
      .attr("aria-hidden", "true")
      .attr("d", path);

    // Add frame border if configured
    if (mapConfig.frameType === "land") {
      // Create a frame around all land features
      const landFrame = topojson.mesh(world, {
        type: "GeometryCollection",
        geometries: world.objects.countries.geometries.filter(country =>
          displayedNames.has(country.properties.name)
        ),
      }, (a, b) => a === b); // Only exterior arcs
      d3.select(mapElement)
        .append("path")
        .datum(landFrame)
        .attr("class", "map-frame")
        .attr("aria-hidden", "true")
        .attr("stroke-width", mapConfig.frameStrokeWidth)
        .attr("d", path);
    } else if (mapConfig.frameType === "full") {
      // Add a full rectangular frame
      const svg = d3.select(mapElement);
      const viewBox = svg.attr("viewBox").split(" ").map(Number);
      d3.select(mapElement)
        .append("rect")
        .attr("class", "map-frame")
        .attr("aria-hidden", "true")
        .attr("x", viewBox[0])
        .attr("y", viewBox[1])
        .attr("width", viewBox[2])
        .attr("height", viewBox[3])
        .attr("stroke-width", mapConfig.frameStrokeWidth);
    } else if (mapConfig.frameType === "land-frame") {
      // Create a rectangular frame but only draw it where it touches land
      const svg = d3.select(mapElement);
      const viewBox = svg.attr("viewBox").split(" ").map(Number);
      const [x0, y0, width, height] = viewBox;
      const x1 = x0 + width;
      const y1 = y0 + height;
      
      // Get the land boundary mesh
      const landMesh = topojson.mesh(world, {
        type: "GeometryCollection",
        geometries: world.objects.countries.geometries.filter(country =>
          displayedNames.has(country.properties.name)
        ),
      }, (a, b) => a === b);
      
      // Create frame rectangle path
      const framePath = d3.path();
      framePath.moveTo(x0, y0);
      framePath.lineTo(x1, y0);
      framePath.lineTo(x1, y1);
      framePath.lineTo(x0, y1);
      framePath.closePath();
      
      // Convert both paths to screen coordinates and find intersections
      // For simplicity, we'll draw frame segments that are near land boundaries
      const svg_element = svg.node();
      const landPathData = path(landMesh);
      
      // Draw the frame, but use a clip path based on land boundaries
      svg.append("defs").append("clipPath")
        .attr("id", landClipId)
        .append("path")
        .attr("d", landPathData);
      
      svg.append("g")
        .attr("clip-path", `url(#${landClipId})`)
        .append("rect")
        .attr("class", "map-frame")
        .attr("aria-hidden", "true")
        .attr("x", x0)
        .attr("y", y0)
        .attr("width", width)
        .attr("height", height)
        .attr("stroke-width", mapConfig.frameStrokeWidth)
        .attr("fill", "none");
    }

    if (!isTreemap && mapConfig.showCountryLabels) {
      d3.select(mapElement)
        .append("g")
        .attr("class", "country-labels")
        .attr("aria-hidden", "true")
        .selectAll("text")
        .data(populations)
        .join("text")
        .attr("class", "country-label")
        .attr("x", country => country.center[0] +
          (radius(country.population) < 16 ? radius(country.population) + 4 : 0))
        .attr("y", country => country.center[1])
        .attr("text-anchor", country => radius(country.population) < 16 ? "start" : "middle")
        .text(country => countryInitials[country.code]);
    }

    const religionLegend = d3.select(root.querySelector(".religion-legend, #religion-legend"))
      .selectAll("li")
      .data(religionCategories)
      .join("li");
    if (isTreemap) {
      const treemapSwatches = religionLegend.append("svg")
        .attr("class", "legend-swatch legend-swatch-treemap")
        .attr("viewBox", "0 0 14 14")
        .attr("width", 14)
        .attr("height", 14)
        .attr("aria-hidden", "true");
      treemapSwatches.append("rect")
        .attr("class", "population-slice")
        .attr("x", 2)
        .attr("y", 2)
        .attr("width", 10)
        .attr("height", 10)
        .attr("fill", category => category.color);
      treemapSwatches.append("rect")
        .attr("class", "pie-outline")
        .attr("x", 2)
        .attr("y", 2)
        .attr("width", 10)
        .attr("height", 10)
        .attr("aria-hidden", "true");
    } else {
      const legendSwatches = religionLegend.append("svg")
        .attr("class", "legend-swatch")
        .attr("viewBox", "0 0 24 14")
        .attr("width", 24)
        .attr("height", 14)
        .attr("aria-hidden", "true");
      legendSwatches.append("path")
        .attr("class", "population-slice")
        .attr("transform", "translate(2, 7)")
        .attr("d", d3.arc().innerRadius(0).outerRadius(20)
          .startAngle(Math.PI / 2 - Math.PI / 12)
          .endAngle(Math.PI / 2 + Math.PI / 12)())
        .attr("fill", category => category.color);
    }
    religionLegend.append("span").text(category => category.name);

    if (religionCategories.length === 4) {
      const legendElement = religionLegend.node().parentElement;
      function updateLegendLayout() {
        const items = Array.from(legendElement.children);
        const itemWidth = items.reduce((total, item) =>
          total + Array.from(item.children).reduce((width, child) =>
            width + child.getBoundingClientRect().width, 0) +
          parseFloat(getComputedStyle(item).columnGap), 0);
        const rowWidth = itemWidth +
          (items.length - 1) * parseFloat(getComputedStyle(legendElement).columnGap);
        legendElement.classList.toggle("is-single-row",
          rowWidth <= legendElement.clientWidth);
      }
      new ResizeObserver(updateLegendLayout).observe(legendElement);
      document.fonts.ready.then(updateLegendLayout);
      document.fonts.addEventListener("loadingdone", updateLegendLayout);
      updateLegendLayout();
    }

    status.hidden = true;
  } catch (error) {
    console.error("Unable to render the Europe map:", error);
    status.textContent = `Unable to load the map: ${error.message} ` +
      `Check config.js, ${isDenominationMap ? "denominations.js, data2.csv, " : ""}data.csv, and your connection. ` +
      "Open this page through a local HTTP server, not file://.";
  }
}

drawMap();
}

const mapSections = document.querySelectorAll("[data-map-section]");
if (mapSections.length) {
  mapSections.forEach((section, index) =>
    initializeMap(section, typeof mapConfig === "undefined" ? undefined : mapConfig, index + 1));
} else {
  initializeMap(document, typeof mapConfig === "undefined" ? undefined : mapConfig, "");
}

