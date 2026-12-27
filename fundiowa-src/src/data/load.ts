import countiesJson from "./counties.json";
import citiesJson from "./cities.json";
import type { City, County } from "./types";

export const COUNTIES = countiesJson as County[];
export const CITIES = citiesJson as City[];

export const COUNTY_BY_NAME = new Map(COUNTIES.map((c) => [c.name, c]));
export const CITY_BY_NAME = new Map(CITIES.map((c) => [c.name, c]));
