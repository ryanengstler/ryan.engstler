import { COUNTIES } from "../data/load";
import {
  DISTRICTS,
  ENTITLEMENT,
  LOCAL,
  MPO,
  PLANNER_DATA,
  POLK,
  PROGRAM_CONTACTS,
  RPA,
  U,
  AREA_URLS,
} from "../data/catalog";
import type { Agency, City, Contact, County, Grant } from "../data/types";
import { fmt, money } from "./format";

export function reap(p: number): { cap: number; tier: string } {
  const tiers: [number, number, string][] = [
    [1000, 50000, "1,000 or fewer"],
    [5000, 75000, "1,001 to 5,000"],
    [10000, 100000, "5,001 to 10,000"],
    [25000, 125000, "10,001 to 25,000"],
    [50000, 150000, "25,001 to 50,000"],
    [75000, 200000, "50,001 to 75,000"],
  ];
  for (const t of tiers) if (p <= t[0]) return { cap: t[1], tier: t[2] };
  return { cap: 300000, tier: "over 75,000" };
}

export type Profile = {
  county: County;
  rpa: Agency;
  mpo: Agency | null;
  primary: Agency;
  secondary: Agency | null;
  entitlement: boolean;
  polk: boolean;
  cdbg: string;
};

export function profile(c: City): Profile {
  const county = COUNTIES[c.county];
  const rpa = RPA[county.rpa];
  const mpo = c.mpo >= 0 ? MPO[c.mpo] : null;
  const primary = mpo && c.share >= 50 ? mpo : rpa;
  const secondary = mpo && c.share < 99 ? (primary === mpo ? rpa : mpo) : null;
  const entitlement = ENTITLEMENT.includes(c.name);
  const polk = POLK.includes(c.name);
  const cdbg = entitlement
    ? "Direct HUD entitlement"
    : polk
      ? "Polk County urban county participant"
      : c.pop >= 50000
        ? "Confirm with IEDA"
        : "State IEDA non-entitlement";
  return { county, rpa, mpo, primary, secondary, entitlement, polk, cdbg };
}

export function grantsFor(c: City): Grant[] {
  const p = profile(c);
  const n = c.name;
  const rp = c.pop2020 >= 0 ? c.pop2020 : c.pop;
  const rt = reap(rp);
  const out: Grant[] = [];
  const add = (g: Grant) => out.push(g);
  const base = { available: true, status: "Eligible to apply" };

  add({
    ...base,
    id: "tsip",
    name: "Traffic Safety Improvement Program (TSIP)",
    agency: "Iowa DOT",
    cats: ["transport"],
    url: U.tsip,
    why: n + " can apply for safety improvements on public roads; any Iowa jurisdiction responsible for roads is eligible.",
    funding: "Up to $500,000 per project. The applicant pays costs above the award.",
    cycle: "FY 2029 applications due August 15, 2027.",
    contact: PROGRAM_CONTACTS.tsip,
  });

  add({
    ...base,
    id: "stbg",
    name: "Surface Transportation Block Grant (STBG)",
    agency: "Iowa DOT through MPO or RPA",
    cats: ["transport"],
    url: U.stbg,
    why: n + " applies through " + p.primary.name + (p.secondary ? "; projects in the other part of the city may go through " + p.secondary.name : "") + ".",
    funding: "Award amounts and local requirements are set by each MPO or RPA. Funds roads on federal-aid routes, bridges, trails, and transit.",
    cycle: "Deadlines vary by MPO or RPA; selected projects enter its Transportation Improvement Program.",
    contact: PROGRAM_CONTACTS.stbg,
  });

  add({
    ...base,
    id: "tap",
    name: "Regional Transportation Alternatives (TAP)",
    agency: "Iowa DOT through MPO or RPA",
    cats: ["transport", "parks"],
    url: U.tap,
    why: n + " can submit local walking, biking, and trail projects to " + p.primary.name + ".",
    funding: "Up to 80% of eligible costs, with at least 20% non-federal match. Regional limits vary.",
    cycle: "Deadline announced by the MPO or RPA.",
    contact: PROGRAM_CONTACTS.tap,
  });

  add({
    ...base,
    id: "tapstate",
    name: "Statewide Transportation Alternatives (TAP)",
    agency: "Iowa DOT",
    cats: ["transport", "parks"],
    url: U.tap,
    why: n + ", as an Iowa city, can apply directly to Iowa DOT for projects with statewide or multi-regional impact.",
    funding: "Up to 80% of eligible costs, with at least 20% non-federal match. No absolute award minimum or maximum.",
    cycle: "Last round closed October 1, 2026; awards anticipated January 2027. Next round not yet announced.",
    contact: PROGRAM_CONTACTS.tap,
  });

  add({
    ...base,
    id: "srts",
    name: "Safe Routes to School (through TAP)",
    agency: "Iowa DOT",
    cats: ["transport"],
    url: U.tap,
    why: n + " can apply on its own or work with a school; school safety projects are funded within Transportation Alternatives.",
    funding: "TAP terms: up to 80% funding. Covers infrastructure and non-infrastructure activities. Statewide construction projects must be within two miles of a K-12 school.",
    cycle: "Regional deadlines through the MPO or RPA. Last statewide round closed October 1, 2026.",
    contact: PROGRAM_CONTACTS.tap,
  });

  add({
    ...base,
    id: "bridge",
    name: "City Bridge Program",
    agency: "Iowa DOT",
    cats: ["transport"],
    url: U.bridge,
    status: "Depends on bridge",
    why: n + " can nominate a bridge within its city limits, generally one rated Poor with average daily traffic of at least 25.",
    funding: "Construction only, up to $1,500,000 per bridge in federal bridge funds (state bridge funds up to $500,000). One bridge per city per fiscal year; the city pays design and right-of-way.",
    cycle: "Requests accepted any time; October 1 is the annual deadline for the next federal fiscal year.",
    contact: PROGRAM_CONTACTS.bridge,
  });

  add({
    ...base,
    id: "icaap",
    name: "Iowa Clean Air Attainment Program (ICAAP)",
    agency: "Iowa DOT",
    cats: ["transport"],
    url: U.icaap,
    why: n + " can apply as an Iowa city for projects that reduce congestion or vehicle emissions; a resolution from its MPO or RPA is required.",
    funding: "Up to 80% of eligible costs, paid as reimbursement.",
    cycle: "Last round closed October 1, 2026; awards anticipated January 2027. Next round not yet announced.",
    contact: PROGRAM_CONTACTS.icaap,
  });

  add({
    ...base,
    id: "ss4a",
    name: "Safe Streets and Roads for All (SS4A)",
    agency: "U.S. DOT",
    cats: ["transport"],
    url: U.ss4a,
    available: false,
    status: "No open round",
    why: n + " was an eligible applicant in FY 2026, but that round is closed and no later round is listed on Grants.gov.",
    funding: "FY 2026 awards ranged from $100,000 to $25,000,000, generally up to 80% federal funding.",
    cycle: "FY 2026 closed May 26, 2026; awards announced October 30, 2026. Federal surface transportation authorization is extended through March 19, 2027.",
    contact: PROGRAM_CONTACTS.ss4a,
  });

  add({
    ...base,
    id: "rise",
    name: "Revitalize Iowa's Sound Economy (RISE)",
    agency: "Iowa DOT",
    cats: ["econ", "transport"],
    url: U.rise,
    why: n + " can apply as an incorporated Iowa city for public road or street projects tied to economic development.",
    funding: "Immediate Opportunity: up to 80% and up to $14,000 per eligible job. Local Development: typically 50% local match.",
    cycle: "Immediate Opportunity accepted any time. Local Development deadlines are February 1 and September 1, through IowaGrants.",
    contact: PROGRAM_CONTACTS.rise,
  });

  let cdbgWhy = n + " is not a HUD entitlement city, so it can compete for state CDBG funds through IEDA.";
  let cdbgAvailable = true;
  let cdbgStatus = "Eligible to apply";
  let cdbgContact = PROGRAM_CONTACTS.cdbg;
  if (p.entitlement) {
    cdbgWhy = n + " is a HUD CDBG entitlement city, so it receives CDBG directly from HUD rather than applying through IEDA's state CDBG program.";
    cdbgAvailable = false;
    cdbgStatus = "Direct from HUD";
    cdbgContact = PROGRAM_CONTACTS.hud;
  } else if (p.polk) {
    cdbgWhy = n + " participates in Polk County's HUD urban county CDBG program and can apply to Polk County for those funds.";
    cdbgAvailable = false;
    cdbgStatus = "Through Polk County";
    cdbgContact = PROGRAM_CONTACTS.polk;
  } else if (c.pop >= 50000) {
    cdbgWhy = n + " is not on the HUD entitlement list used here, but its population is above 50,000; IEDA's Commercial Facades program requires fewer than 50,000 residents, so confirm eligibility with IEDA.";
    cdbgAvailable = false;
    cdbgStatus = "Confirm eligibility";
  }
  add({
    id: "cdbg",
    name: "Community Development Block Grant (CDBG)",
    agency: "IEDA",
    cats: ["housing", "econ"],
    url: p.entitlement ? U.hud : p.polk ? U.polk : U.cdbg,
    available: cdbgAvailable,
    status: cdbgStatus,
    why: cdbgWhy,
    funding: p.entitlement
      ? "Annual formula allocation directly from HUD."
      : p.polk
        ? "Competitive funding from Polk County's CDBG allocation."
        : "Varies by subprogram. Commercial Facades: up to $650,000, local match required. Streetscapes: up to $250,000 after a completed Commercial Facades project.",
    cycle: p.entitlement || p.polk ? "Follow the entitlement jurisdiction's annual program." : "Downtown Revitalization Fund: February 1 to March 31, 2027. Other subprograms have their own schedules.",
    contact: cdbgContact,
  });

  add({
    id: "housing",
    name: "CDBG Housing Rehabilitation Fund",
    agency: "IEDA",
    cats: ["housing"],
    url: p.entitlement ? U.hud : p.polk ? U.polk : U.housing,
    available: cdbgAvailable,
    status: cdbgStatus,
    why: cdbgAvailable
      ? n + " can apply through IEDA for upper-story housing conversion or roof replacement that primarily benefits low- and moderate-income people."
      : cdbgWhy,
    funding:
      cdbgAvailable || cdbgStatus === "Confirm eligibility"
        ? "Upper-story conversion: up to 4 units at $100,000 each ($400,000 maximum). Roof replacement: up to $180,000 per project and $30,000 per unit."
        : "Housing assistance depends on the priorities of the entitlement program.",
    cycle: cdbgAvailable || cdbgStatus === "Confirm eligibility" ? "February 1 to March 31, 2027." : "Follow the entitlement jurisdiction's annual program.",
    contact: cdbgContact,
  });

  const small = c.pop < 1500;
  const crossed = c.pop2020 >= 0 && (c.pop2020 < 1500) !== small;
  add({
    ...base,
    id: "catalyst",
    name: "Community Catalyst Building Remediation",
    agency: "IEDA",
    cats: ["econ", "housing"],
    url: U.catalyst,
    why: small
      ? n + " has fewer than 1,500 residents and falls within the group of small cities designated to receive 40% of program funds." + (crossed ? " Its 2020 Census population was " + fmt(c.pop2020) + "; confirm the population basis with IEDA." : "")
      : n + " can apply as the city applicant; the 40% set-aside for cities under 1,500 does not exclude larger cities." + (crossed ? " Its 2020 Census population was " + fmt(c.pop2020) + "; confirm the population basis with IEDA." : ""),
    funding: "Up to $100,000 for one commercial building, or two adjacent buildings with the same owner. The city must contribute financial or in-kind resources.",
    cycle: "FY 2027 applications due April 14, 2027; awards announced June 2027.",
    contact: PROGRAM_CONTACTS.catalyst,
  });

  add({
    id: "downtown",
    name: "Downtown Housing Grant",
    agency: "IEDA",
    cats: ["housing"],
    url: U.downtown,
    available: false,
    status: "Closed",
    why:
      (c.pop < 30000 ? n + " is under the former 30,000 population limit, but " : n + " is at or above the former 30,000 population limit, and ") +
      "IEDA has fully allocated this funding and is not accepting applications.",
    funding: "Former program for new and renovated downtown housing in communities under 30,000.",
    cycle: "Closed.",
    contact: PROGRAM_CONTACTS.downtown,
  });

  add({
    ...base,
    id: "reap",
    name: "REAP City Parks & Open Spaces",
    agency: "Iowa DNR",
    cats: ["parks"],
    url: U.reap,
    why:
      c.pop2020 >= 0
        ? n + " falls in the REAP tier for " + rt.tier + " residents (2020 Census: " + fmt(c.pop2020) + "), with a maximum grant of " + money(rt.cap) + "."
        : n + " was not a separate incorporated place in the 2020 Census; its 2025 estimate falls in the tier for " + rt.tier + " residents (" + money(rt.cap) + "), which should be confirmed with Iowa DNR.",
    funding: "Competitive grant up to " + money(rt.cap) + " for parkland acquisition, conservation, and recreation. Athletic fields, pools, and playground equipment are excluded.",
    cycle: "Annual deadline August 15, or the closest day if August 15 is a weekend. Next deadline: August 2027.",
    contact: PROGRAM_CONTACTS.reap,
  });

  add({
    ...base,
    id: "srt",
    name: "State Recreational Trails (SRT)",
    agency: "Iowa DOT",
    cats: ["parks"],
    url: U.srt,
    why: n + " can apply as a municipal corporation to acquire, build, or improve public recreational trails.",
    funding: "Up to 75% of eligible costs, with at least 25% matching funds.",
    cycle: "Last round closed July 1, 2026. The annual deadline is generally July 1; confirm the next notice.",
    contact: PROGRAM_CONTACTS.srt,
  });

  return out;
}

export function planner(area: number, role: string): Contact {
  const d = PLANNER_DATA[area];
  return { role, name: d[0] + ", Iowa DOT Transportation Planner", email: d[1], phone: d[2], url: AREA_URLS[area] };
}

export function regionalContacts(c: City): Contact[] {
  const p = profile(c);
  const district = p.county.dotDistrict;
  const regional: Contact[] = [p.primary.contact];
  if (p.secondary) regional.push(p.secondary.contact);
  regional.push(planner(p.primary.area, "Iowa DOT District Transportation Planner for " + p.primary.kind));
  if (p.secondary && p.secondary.area !== p.primary.area) {
    regional.push(planner(p.secondary.area, "Iowa DOT District Transportation Planner for " + p.secondary.kind));
  }
  if (district !== 6 && district !== p.primary.area && (!p.secondary || district !== p.secondary.area)) {
    regional.push(planner(district, "Iowa DOT District " + district + " Transportation Planner"));
  }
  regional.push(LOCAL[p.county.localRegion]);
  return regional;
}

export function countyLabel(c: City): string {
  const county = COUNTIES[c.county];
  const extra = c.others.length ? " (also extends into " + c.others.map((i) => COUNTIES[i].name).join(", ") + ")" : "";
  return county.name + " County" + extra;
}

export function congressionalLabel(c: City): string {
  const county = COUNTIES[c.county];
  const primary = "IA-0" + county.congressional;
  const extras = c.others
    .map((i) => COUNTIES[i])
    .filter((other) => other.congressional !== county.congressional)
    .map((other) => other.name + " County (IA-0" + other.congressional + ")");
  if (!extras.length) return primary;
  return primary + " in " + county.name + " County; also extends into " + extras.join(", ");
}

export function planningLabel(c: City): string {
  const p = profile(c);
  const plan = p.primary.name + (p.primary.kind === "MPO" ? " (MPO)" : " (RPA)");
  return p.secondary ? plan + ". Part of the city is also in " + p.secondary.name : plan;
}

export function districtLabel(c: City): string {
  return DISTRICTS[COUNTIES[c.county].dotDistrict];
}

export function uniqueContacts(list: Contact[]): Contact[] {
  const seen = new Set<string>();
  const out: Contact[] = [];
  for (const c of list) {
    const key = c.role + "|" + c.name + "|" + (c.email ?? "") + "|" + (c.phone ?? "");
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(c);
  }
  return out;
}
