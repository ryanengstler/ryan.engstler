export type LocalRegion = "W" | "C" | "E";

export type County = {
  index: number;
  name: string;
  dotDistrict: number;
  rpa: number;
  localRegion: LocalRegion;
  congressional: number;
};

export type City = {
  name: string;
  pop: number;
  pop2020: number;
  county: number;
  mpo: number;
  share: number;
  others: number[];
  lat: number;
  lon: number;
};

export type Contact = {
  role: string;
  name: string;
  email?: string;
  phone?: string;
  url: string;
  web?: string;
};

export type Agency = {
  name: string;
  kind: "MPO" | "RPA";
  area: number;
  contact: Contact;
};

export type GrantCat = "transport" | "housing" | "parks" | "econ";

export type Grant = {
  id: string;
  name: string;
  agency: string;
  cats: GrantCat[];
  url: string;
  available: boolean;
  status: string;
  why: string;
  funding: string;
  cycle: string;
  contact: Contact;
};

export type MapLayer = "congressional" | "dot" | "rpa";
