import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const srcPath = process.argv[2];
if (!srcPath) {
  console.error("Usage: node scripts/extract-data.mjs <canvas-data-file>");
  process.exit(1);
}

const src = fs.readFileSync(srcPath, "utf8");

function extractArray(name) {
  const start = src.indexOf("const " + name);
  if (start < 0) throw new Error("missing " + name);
  const eq = src.indexOf("=", start);
  const i = src.indexOf("[", eq);
  let depth = 0;
  for (let j = i; j < src.length; j++) {
    const c = src[j];
    if (c === "[") depth++;
    else if (c === "]") {
      depth--;
      if (depth === 0) return src.slice(i, j + 1);
    }
  }
  throw new Error("unclosed " + name);
}

const COUNTIES = eval(extractArray("COUNTIES"));
const CITY_ROWS = eval(extractArray("CITY_ROWS"));
const coords = JSON.parse(fs.readFileSync("/tmp/iowa-geo/city-coords.json", "utf8"));

if (COUNTIES.length !== 99) throw new Error("expected 99 counties");
if (CITY_ROWS.length !== 939) throw new Error("expected 939 cities, got " + CITY_ROWS.length);

const CD = {
  1: ["Cedar","Clinton","Des Moines","Henry","Iowa","Jackson","Jasper","Jefferson","Johnson","Jones","Keokuk","Lee","Louisa","Mahaska","Marion","Muscatine","Scott","Van Buren","Warren","Washington"],
  2: ["Allamakee","Benton","Black Hawk","Bremer","Buchanan","Butler","Cerro Gordo","Chickasaw","Clayton","Delaware","Dubuque","Fayette","Floyd","Grundy","Hardin","Howard","Linn","Mitchell","Poweshiek","Tama","Winneshiek","Worth"],
  3: ["Adair","Adams","Appanoose","Cass","Clarke","Dallas","Davis","Decatur","Greene","Guthrie","Lucas","Madison","Monroe","Montgomery","Page","Polk","Ringgold","Taylor","Union","Wapello","Wayne"],
  4: ["Audubon","Boone","Buena Vista","Calhoun","Carroll","Cherokee","Clay","Crawford","Dickinson","Emmet","Franklin","Fremont","Hamilton","Hancock","Harrison","Humboldt","Ida","Kossuth","Lyon","Marshall","Mills","Monona","O'Brien","Osceola","Palo Alto","Plymouth","Pocahontas","Pottawattamie","Sac","Shelby","Sioux","Story","Webster","Winnebago","Woodbury","Wright"],
};
const countyCd = {};
for (const [d, names] of Object.entries(CD)) {
  for (const n of names) countyCd[n] = Number(d);
}
if (Object.keys(countyCd).length !== 99) throw new Error("CD map incomplete");

const counties = COUNTIES.map((row, index) => {
  const [name, dotDistrict, rpa, localRegion] = row;
  const congressional = countyCd[name];
  if (!congressional) throw new Error("no congressional district for " + name);
  return { index, name, dotDistrict, rpa, localRegion, congressional };
});

const cities = CITY_ROWS.map((row) => {
  const [name, pop, pop2020, county, mpo = -1, share = 0, others = []] = row;
  const ll = coords[name];
  if (!ll) throw new Error("no coordinates for " + name);
  return {
    name,
    pop,
    pop2020,
    county,
    mpo,
    share,
    others,
    lat: ll[0],
    lon: ll[1],
  };
});

const outDir = path.join(root, "src", "data");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "counties.json"), JSON.stringify(counties));
fs.writeFileSync(path.join(outDir, "cities.json"), JSON.stringify(cities));
console.log("wrote", counties.length, "counties and", cities.length, "cities");
