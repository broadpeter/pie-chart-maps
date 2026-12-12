// Denomination map colors; shared styling and tooltip settings remain in config.js.
const denominationColors = {
  Catholic: "#b68dcf",
  Protestant: "#91b2ed",
  Orthodox: "#fb88c0",
  Muslim: "#098147",
  Other: "#faf804",
  Unaffiliated: "#bbb9ae",
};

const denominationCountryCodes = {
  ALB: "008", AND: "020", ARM: "051", AUT: "040", AZE: "031",
  BEL: "056", BGR: "100", BIH: "070", BLR: "112", CHE: "756",
  CYP: "196", CZE: "203", DEU: "276", DNK: "208", ESP: "724",
  EST: "233", FIN: "246", FRA: "250", FRO: "234", GBR: "826",
  GEO: "268", GIB: "292", GRC: "300", HRV: "191", HUN: "348",
  IMN: "833", IRL: "372", IRN: "364", ISL: "352", ITA: "380",
  LIE: "438", LTU: "440", LUX: "442", LVA: "428", MCO: "492",
  MDA: "498", MKD: "807", MLT: "470", MNE: "499", NLD: "528",
  NOR: "578", POL: "616", PRT: "620", ROU: "642", RUS: "643",
  SMR: "674", SRB: "688", SVK: "703", SVN: "705", SWE: "752",
  TUR: "792", UKR: "804", VAT: "336", XKX: "412",
};

function parseDenominationData(text, populationData) {
  const rows = d3.csvParse(text.replace(/^\uFEFF/, ""));
  const otherColumns = ["other_christian", "hindu", "buddhist", "folk", "other_religion", "jewish"];
  const shareColumns = ["catholic", "protestant", "orthodox", "muslim", "unaffiliated", ...otherColumns];
  for (const column of ["country", "iso3", ...shareColumns]) {
    if (!rows.columns.includes(column)) {
      throw new Error(`data2.csv is missing the ${column} column.`);
    }
  }

  const data = new Map();
  for (const row of rows) {
    const name = row.country.trim();
    const iso3 = row.iso3.trim();
    if (!name) {
      throw new Error("data2.csv contains an unnamed country.");
    }
    const shares = {};
    for (const column of shareColumns) {
      const value = row[column].trim();
      if (!/^\d+(?:\.\d+)?$/.test(value) || Number(value) > 100) {
        throw new Error(`Invalid ${column} percentage in data2.csv for ${name}.`);
      }
      shares[column] = Number(value);
    }
    const values = [
      shares.catholic,
      shares.protestant,
      shares.orthodox,
      shares.muslim,
      d3.sum(otherColumns, column => shares[column]),
      shares.unaffiliated,
    ];
    const total = d3.sum(values);
    if (Math.abs(total - 100) > 1) {
      throw new Error(`Shares in data2.csv for ${name} sum to ${total}%; expected approximately 100%.`);
    }
    if (!iso3) {
      console.warn(`data2.csv has no ISO3 code for ${name}; this row cannot be mapped.`);
      continue;
    }
    if (!/^[A-Z]{3}$/.test(iso3) || !Object.hasOwn(denominationCountryCodes, iso3)) {
      throw new Error(`Unknown ISO3 code ${iso3} in data2.csv for ${name}.`);
    }
    const code = denominationCountryCodes[iso3];
    if (data.has(code)) {
      throw new Error(`Duplicate country in data2.csv: ${name}.`);
    }
    const population = populationData.get(code);
    data.set(code, {
      name,
      population: population ? population.population : null,
      values,
      total,
    });
  }
  if (!data.size) {
    throw new Error("data2.csv contains no mapped country rows.");
  }
  return data;
}
