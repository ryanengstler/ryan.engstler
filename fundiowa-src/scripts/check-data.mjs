import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const counties = JSON.parse(fs.readFileSync(path.join(root, "src/data/counties.json"), "utf8"));
const cities = JSON.parse(fs.readFileSync(path.join(root, "src/data/cities.json"), "utf8"));
const geo = JSON.parse(fs.readFileSync(path.join(root, "public/iowa-counties.geojson"), "utf8"));

const errors = [];
if (counties.length !== 99) errors.push("county count " + counties.length);
if (cities.length !== 939) errors.push("city count " + cities.length);
if (geo.features.length !== 99) errors.push("geojson count " + geo.features.length);

const cdCounts = { 1: 0, 2: 0, 3: 0, 4: 0 };
for (const c of counties) {
  if (![1, 2, 3, 4].includes(c.congressional)) errors.push("bad CD for " + c.name);
  cdCounts[c.congressional]++;
  const feat = geo.features.find((f) => f.properties.name === c.name);
  if (!feat) errors.push("missing geojson for " + c.name);
  else if (feat.properties.congressional !== c.congressional) errors.push("CD mismatch " + c.name);
}
if (cdCounts[1] !== 20 || cdCounts[2] !== 22 || cdCounts[3] !== 21 || cdCounts[4] !== 36) {
  errors.push("CD counts " + JSON.stringify(cdCounts));
}

const expect = {
  Maxwell: { county: "Story", pop: 844, cd: 4, dot: 1, cdbg: "non" },
  Ames: { county: "Story", pop: 68220, cd: 4, dot: 1, cdbg: "entitlement" },
  "Des Moines": { county: "Polk", pop: 212086, cd: 3, dot: 1, cdbg: "entitlement" },
  Decorah: { county: "Winneshiek", pop: 7417, cd: 2, dot: 2, cdbg: "non" },
  "Cedar Rapids": { county: "Linn", pop: 137935, cd: 2, dot: 6, cdbg: "entitlement" },
  Pella: { county: "Marion", pop: 10992, cd: 1, dot: 5, cdbg: "non" },
};

for (const [name, exp] of Object.entries(expect)) {
  const city = cities.find((c) => c.name === name);
  if (!city) { errors.push("missing city " + name); continue; }
  const county = counties[city.county];
  if (county.name !== exp.county) errors.push(name + " county " + county.name);
  if (city.pop !== exp.pop) errors.push(name + " pop " + city.pop);
  if (county.congressional !== exp.cd) errors.push(name + " cd " + county.congressional);
  if (county.dotDistrict !== exp.dot) errors.push(name + " dot " + county.dotDistrict);
  if (!city.lat || !city.lon) errors.push(name + " missing coords");
}

for (const city of cities) {
  if (typeof city.lat !== "number" || typeof city.lon !== "number") errors.push("coords " + city.name);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("data checks passed");
