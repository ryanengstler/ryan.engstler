import type { Agency, Contact, GrantCat } from "./types";

export const DOT = "https://iowadot.gov";

export const AREA_URLS: Record<number, string> = {
  1: DOT + "/transportation-development/systems-planning/district-transportation-areas/central-district-1",
  2: DOT + "/transportation-development/systems-planning/district-transportation-areas/northeast-district-2",
  3: DOT + "/transportation-development/systems-planning/district-transportation-areas/northwest-district-3",
  4: DOT + "/transportation-development/systems-planning/district-transportation-areas/southwest-district-4",
  5: DOT + "/transportation-development/systems-planning/district-transportation-areas/southeast-district-5",
  6: DOT + "/transportation-development/systems-planning/district-transportation-areas/east-central-district-6",
  7: DOT + "/transportation-development/systems-planning/district-transportation-areas/east-central-border-district-7",
};

export const LS_URL = DOT + "/transportation-development/local-systems/about/contact-local-systems";

export const U = {
  tsip: DOT + "/consultants-contractors/traffic-safety/traffic-safety-resource-guide/traffic-safety-improvement-program-tsip",
  rise: DOT + "/transportation-development/local-systems/grant-programs/revitalize-iowas-sound-economy-program-rise",
  stbg: DOT + "/transportation-development/grant-programs/grant-program-list/transportation-block-grant",
  tap: DOT + "/transportation-development/local-systems/grant-programs/transportation-alternatives",
  bridge: DOT + "/transportation-development/grant-programs/grant-program-list/city-bridge-program",
  icaap: DOT + "/transportation-development/local-systems/grant-programs/iowa-clean-air-attainment-program-icaap",
  srt: DOT + "/modes-travel/trails/federal-state-recreational-trails",
  cdbg: "https://opportunityiowa.gov/community/community-infrastructure/cdbg-programs",
  dtr: "https://opportunityiowa.gov/community/community-infrastructure/cdbg-programs/downtown-revitalization-fund",
  housing: "https://opportunityiowa.gov/community/community-infrastructure/cdbg-programs/housing-rehabilitation-fund",
  catalyst: "https://opportunityiowa.gov/community/downtown-resource-center/funding-opportunities/community-catalyst-program",
  downtown: "https://opportunityiowa.gov/community/revitalization/downtown-housing-grant",
  reap: "https://www.iowadnr.gov/programs-services/resource-enhancement-protection-reap/reap-funding-opportunities",
  ss4a: "https://www.transportation.gov/grants/SS4A",
  hud: "https://www.hud.gov/hud-partners/community-cdbg",
  polk: "https://www.polkcountyiowa.gov/board-of-supervisors/community-development-block-grant-application/",
};

export const PLANNER_DATA: Record<number, [string, string, string]> = {
  1: ["Shelby Ebel", "Shelby.Ebel@iowadot.us", "515-239-1996"],
  2: ["Krista Billhorn", "Krista.Billhorn@iowadot.us", "641-422-9447"],
  3: ["Sarah Tracy, P.E.", "Sarah.Tracy@iowadot.us", "712-274-5831"],
  4: ["Scott Suhr", "scott.suhr@iowadot.us", "712-243-7627"],
  5: ["Christopher Kukla", "christopher.kukla@iowadot.us", "641-469-4007"],
  6: ["Sam Shea", "Sam.Shea@iowadot.us", "319-364-0235"],
  7: ["Hector Torres-Cacho", "hector.torres-cacho@iowadot.us", "319-286-4908"],
};

export const DISTRICTS: Record<number, string> = {
  1: "District 1, Central (Ames)",
  2: "District 2, Northeast (Mason City)",
  3: "District 3, Northwest (Sioux City)",
  4: "District 4, Southwest (Atlantic)",
  5: "District 5, Southeast (Fairfield)",
  6: "District 6, East Central (Cedar Rapids)",
};

export const PLANNING_AREAS: Record<number, string> = {
  ...DISTRICTS,
  7: "East Central Border (District 7 planning area)",
};

export const LOCAL: Record<"W" | "C" | "E", Contact> = {
  W: { role: "Iowa DOT Local Systems, Western Region Field Engineer", name: "Heloisa Murphy", email: "Heloisa.Murphy@iowadot.us", phone: "712-250-0354", url: LS_URL },
  C: { role: "Iowa DOT Local Systems, Central Region Field Engineer", name: "Brian Catus", email: "brian.catus@iowadot.us", phone: "515-239-1555", url: LS_URL },
  E: { role: "Iowa DOT Local Systems, Eastern Field Engineer", name: "Dillon Feldmann", email: "Dillon.Feldmann@iowadot.us", phone: "515-290-5609", url: LS_URL },
};

function agency(kind: "MPO" | "RPA", name: string, area: number, phone: string, person: string, email: string, web?: string): Agency {
  return { name, kind, area, contact: { role: (kind === "MPO" ? "MPO: " : "RPA: ") + name, name: person, email, phone, url: AREA_URLS[area], web } };
}

export const RPA: Record<number, Agency> = {
  1: agency("RPA", "Upper Explorerland Regional Planning Commission (RPA 1)", 2, "563-382-6171", "Aaron Detter, Senior Transportation Planner", "adetter@uerpc.org", "http://www.uerpc.org/"),
  2: agency("RPA", "North Iowa Area Council of Governments (RPA 2)", 2, "641-423-0491", "Chris Diggins, Transportation Local Assistance Director", "cdiggins@niacog.org", "http://www.niacog.org/"),
  3: agency("RPA", "Northwest Iowa Planning & Development Commission (RPA 3)", 3, "712-262-7225", "Ted Kourousis, Executive Director", "ted.kourousis@nwipdc.org", "http://www.nwipdc.org/"),
  4: agency("RPA", "Siouxland Regional Transportation Planning Association (RPA 4)", 3, "712-279-6286", "Corinne Erickson, Transportation Director", "corinne@simpco.org", "http://www.simpco.org/"),
  5: agency("RPA", "MIDAS Council of Governments (RPA 5)", 1, "515-576-7183", "Stacy Lentsch, Executive Director", "slentsch@midascog.net"),
  6: agency("RPA", "Region 6 Resource Partners (RPA 6)", 1, "641-752-0717", "Julie Winter, Transportation Planner", "jwinter@region6resources.org", "https://www.region6resources.org/"),
  7: agency("RPA", "Iowa Northland Regional Transportation Authority (RPA 7)", 2, "319-235-0311", "Oghogho Oriakhi, Transportation Planner I", "ooriakhi@inrcog.org", "http://www.inrcog.org/"),
  8: agency("RPA", "East Central Intergovernmental Association (RPA 8)", 7, "563-556-4166", "Chandra Ravada, Director of Transportation, Planning and Transit Services", "cravada@ecia.org", "https://eciatrans.org/rpa8/index.php"),
  9: agency("RPA", "Bi-State Regional Commission (RPA 9)", 7, "309-793-6300", "Gena McCullough, Transportation Director", "gmccullough@bistateonline.org", "https://bistateonline.org/transportation-and-mobility/iowa-region-9-area/other-plans/region-9-tpwp"),
  10: agency("RPA", "East Central Iowa Council of Governments (RPA 10)", 6, "319-365-9941", "Mary Rump, Transportation & Regional Development Director", "mary.rump@ecicog.org", "http://www.ecicog.org/"),
  11: agency("RPA", "Central Iowa Regional Transportation Planning Alliance (RPA 11)", 1, "515-304-3524", "Andrew Collings, Transportation Director, Mid Iowa Planning Alliance", "acollings@midiowaplanning.org", "http://cirtpa.org/"),
  12: agency("RPA", "Region XII Council of Governments (RPA 12)", 3, "712-792-9914", "Chris Whitaker, Transportation Planner", "cwhitaker@region12cog.org", "http://www.region12cog.org/"),
  13: agency("RPA", "Southwest Iowa Planning Council (RPA 13)", 4, "712-243-4196", "Tammy DeBord, Transportation Planner", "tammy.debord@swipco.org", "http://www.swipco.org/"),
  14: agency("RPA", "ATURA Transportation Planning Affiliation (RPA 14)", 4, "641-782-8491", "Adam Klees, Transportation/Regional Planner", "transportation@sicog.com", "http://www.sicog.com/"),
  15: agency("RPA", "Area 15 Regional Planning Commission (RPA 15)", 5, "641-684-6551", "Hector Hernandez-Morales, Transportation Planner", "hector.hernandez@area15rpc.com", "http://www.area15rpc.com/"),
  16: agency("RPA", "Southeast Iowa Regional Planning Commission (RPA 16)", 5, "319-753-5107", "Zach James, Planning Director", "zjames@seirpc.com", "http://www.seirpc.com/"),
  17: agency("RPA", "Chariton Valley Planning & Development (RPA 17)", 5, "641-437-4359", "Julie Pribyl, Program Support Specialist", "jpribyl@charitonvalleyplanning.com", "https://cvpdcog.com/"),
  18: agency("RPA", "MAPA Rural Transportation Planning Affiliation (RPA 18)", 4, "402-444-6866", "Rachel Goettsch, Planner", "rgoettsch@mapacog.org", "http://www.mapacog.org/"),
};

export const MPO: Agency[] = [
  agency("MPO", "Ames Area Metropolitan Planning Organization", 1, "515-239-5165", "Kyle Thompson, Transportation Planner", "kyle.thompson@cityofames.org", "https://www.aampo.org/"),
  agency("MPO", "Bi-State Regional Commission", 7, "309-793-6300", "Gena McCullough, Transportation Director", "gmccullough@bistateonline.org", "http://bistateonline.org/"),
  agency("MPO", "Corridor Metropolitan Planning Organization", 6, "319-286-5041", "Jennifer Pratt, MPO Executive Director", "j.pratt@cedar-rapids.org", "http://www.corridormpo.com/"),
  agency("MPO", "Des Moines Area Metropolitan Planning Organization", 1, "515-334-0075", "Dylan Mullenix, Executive Director", "dmullenix@dmampo.org", "http://dmampo.org/"),
  agency("MPO", "Dubuque Metropolitan Area Transportation Study", 7, "563-556-4166", "Chandra Ravada, Director of Transportation, Planning and Transit Services", "cravada@ecia.org", "https://eciatrans.org/dmats/index.php"),
  agency("MPO", "Black Hawk County Metropolitan Planning Organization", 2, "319-235-0311", "Nick Fratzke, Transportation Director", "nfratzke@inrcog.org", "http://www.inrcog.org/"),
  agency("MPO", "Metropolitan Area Planning Agency", 4, "402-444-6866", "Carlos Morales, Transportation and Data Manager", "cmorales@mapacog.org", "http://www.mapacog.org/"),
  agency("MPO", "Metropolitan Planning Organization of Johnson County", 6, "319-356-5230", "Kent Ralston, Executive Director", "kent-ralston@iowa-city.org", "http://mpojc.org/"),
  agency("MPO", "Siouxland Interstate Metropolitan Planning Council", 3, "712-279-6286", "Corinne Erickson, Transportation Director", "corinne@simpco.org", "https://simpco.org/"),
];

export const ENTITLEMENT = ["Ames", "Cedar Falls", "Cedar Rapids", "Council Bluffs", "Davenport", "Des Moines", "Dubuque", "Iowa City", "Sioux City", "Waterloo", "West Des Moines"];
export const POLK = ["Altoona", "Bondurant", "Clive", "Grimes", "Johnston", "Pleasant Hill", "Polk City", "Urbandale", "Windsor Heights"];

export const PROGRAM_CONTACTS: Record<string, Contact> = {
  tsip: { role: "Iowa DOT Traffic Safety Improvement Program", name: "Iowa DOT TSIP program office", email: "DOT-TSIP@iowadot.us", phone: "515-239-1557", url: U.tsip },
  rise: { role: "Iowa DOT RISE", name: "Jennifer Kolacia, RISE & FLAP Program Manager", email: "jennifer.kolacia@iowadot.us", phone: "515-239-1738", url: LS_URL },
  tap: { role: "Iowa DOT Transportation Alternatives and Safe Routes to School", name: "Susan Hollenkamp, Transportation Alternatives", email: "Susan.Hollenkamp@iowadot.us", phone: "515-239-1810", url: LS_URL },
  stbg: { role: "Iowa DOT Systems Planning, metropolitan and regional planning", name: "Travis Halm, Metropolitan and Regional Planning Coordinator", email: "travis.halm@iowadot.us", phone: "515-239-1351", url: DOT + "/transportation-development/systems-planning/staff-contacts" },
  bridge: { role: "Iowa DOT City Bridge Program", name: "Tyler Wilson, Urban Engineer", email: "tyler.wilson@iowadot.us", phone: "515-744-8778", url: LS_URL },
  icaap: { role: "Iowa DOT Iowa Clean Air Attainment Program", name: "Jared Smith, ICAAP Program Manager", email: "jared.smith@iowadot.us", phone: "515-239-1713", url: LS_URL },
  srt: { role: "Iowa DOT State Recreational Trails", name: "Scott Flagg, Federal and State Recreational Trails", email: "Scott.Flagg@iowadot.us", phone: "515-239-1252", url: LS_URL },
  cdbg: { role: "IEDA Community Development Block Grant", name: "CDBG Team", email: "community@iowaeda.com", phone: "515-348-6200", url: U.dtr },
  catalyst: { role: "IEDA Community Catalyst Building Remediation", name: "Jim Thompson, Community Catalyst Program", email: "catalyst@iowaeda.com", phone: "515-348-6183", url: U.catalyst },
  downtown: { role: "IEDA Downtown Housing Grant (closed)", name: "Program Manager, via the IowaGrants Correspondence portal", url: U.downtown },
  reap: { role: "Iowa DNR REAP City Parks & Open Spaces", name: "Michelle Wilson, REAP Coordinator", email: "Michelle.Wilson@dnr.iowa.gov", phone: "515-446-0535", url: "https://www.iowadnr.gov/media/262/download?inline" },
  ss4a: { role: "U.S. DOT Safe Streets and Roads for All", name: "SS4A program inbox", email: "ss4a@dot.gov", url: "https://www.grants.gov/search-results-detail/361291" },
  hud: { role: "HUD Community Development Block Grant", name: "Direct federal entitlement program", url: U.hud },
  polk: { role: "Polk County Community Development Block Grant", name: "Polk County Administration Building, 111 Court Avenue, Room 300", phone: "515-286-3120", url: U.polk },
};

export const CAT_LABEL: Record<GrantCat, string> = {
  transport: "Transportation & Safety",
  housing: "Housing & Community Dev",
  parks: "Parks & Trails",
  econ: "Economic Dev",
};

export type ProgramCard = {
  id: string;
  name: string;
  agency: string;
  cats: GrantCat[];
  url: string;
  eligibility: string;
  population: string;
  match: string;
  cycle: string;
  contactKey: string;
};

export const PROGRAMS: ProgramCard[] = [
  {
    id: "tsip",
    name: "Traffic Safety Improvement Program (TSIP)",
    agency: "Iowa DOT",
    cats: ["transport"],
    url: U.tsip,
    eligibility: "Any Iowa jurisdiction responsible for public roads may apply for safety improvements.",
    population: "No population tier.",
    match: "Up to $500,000 per project. The applicant pays costs above the award.",
    cycle: "FY 2029 applications due August 15, 2027.",
    contactKey: "tsip",
  },
  {
    id: "stbg",
    name: "Surface Transportation Block Grant (STBG)",
    agency: "Iowa DOT through MPO or RPA",
    cats: ["transport"],
    url: U.stbg,
    eligibility: "Iowa cities apply through their MPO or RPA. Funds roads on federal-aid routes, bridges, trails, and transit.",
    population: "No statewide population cutoff. Award amounts are set by each MPO or RPA.",
    match: "Local requirements are set by each MPO or RPA.",
    cycle: "Deadlines vary by MPO or RPA; selected projects enter its Transportation Improvement Program.",
    contactKey: "stbg",
  },
  {
    id: "tap",
    name: "Regional Transportation Alternatives (TAP)",
    agency: "Iowa DOT through MPO or RPA",
    cats: ["transport", "parks"],
    url: U.tap,
    eligibility: "Cities submit local walking, biking, and trail projects to their MPO or RPA.",
    population: "No statewide population cutoff. Regional limits vary.",
    match: "Up to 80% of eligible costs, with at least 20% non-federal match.",
    cycle: "Deadline announced by the MPO or RPA.",
    contactKey: "tap",
  },
  {
    id: "tapstate",
    name: "Statewide Transportation Alternatives (TAP)",
    agency: "Iowa DOT",
    cats: ["transport", "parks"],
    url: U.tap,
    eligibility: "Iowa cities may apply directly to Iowa DOT for projects with statewide or multi-regional impact.",
    population: "No population tier.",
    match: "Up to 80% of eligible costs, with at least 20% non-federal match. No absolute award minimum or maximum.",
    cycle: "Last round closed October 1, 2026; awards anticipated January 2027. Next round not yet announced.",
    contactKey: "tap",
  },
  {
    id: "srts",
    name: "Safe Routes to School (through TAP)",
    agency: "Iowa DOT",
    cats: ["transport"],
    url: U.tap,
    eligibility: "A city may apply on its own or work with a school. Statewide construction projects must be within two miles of a K-12 school.",
    population: "No population tier.",
    match: "TAP terms: up to 80% funding. Covers infrastructure and non-infrastructure activities.",
    cycle: "Regional deadlines through the MPO or RPA. Last statewide round closed October 1, 2026.",
    contactKey: "tap",
  },
  {
    id: "bridge",
    name: "City Bridge Program",
    agency: "Iowa DOT",
    cats: ["transport"],
    url: U.bridge,
    eligibility: "A city may nominate a bridge within its city limits, generally one rated Poor with average daily traffic of at least 25.",
    population: "No population tier. One bridge per city per fiscal year.",
    match: "Construction only, up to $1,500,000 per bridge in federal bridge funds (state bridge funds up to $500,000). The city pays design and right-of-way.",
    cycle: "Requests accepted any time; October 1 is the annual deadline for the next federal fiscal year.",
    contactKey: "bridge",
  },
  {
    id: "icaap",
    name: "Iowa Clean Air Attainment Program (ICAAP)",
    agency: "Iowa DOT",
    cats: ["transport"],
    url: U.icaap,
    eligibility: "Iowa cities may apply for projects that reduce congestion or vehicle emissions. A resolution from the city's MPO or RPA is required.",
    population: "No population tier.",
    match: "Up to 80% of eligible costs, paid as reimbursement.",
    cycle: "Last round closed October 1, 2026; awards anticipated January 2027. Next round not yet announced.",
    contactKey: "icaap",
  },
  {
    id: "ss4a",
    name: "Safe Streets and Roads for All (SS4A)",
    agency: "U.S. DOT",
    cats: ["transport"],
    url: U.ss4a,
    eligibility: "Iowa cities were eligible applicants in FY 2026. That round is closed and no later round is listed on Grants.gov.",
    population: "No population tier in the FY 2026 notice used here.",
    match: "FY 2026 awards ranged from $100,000 to $25,000,000, generally up to 80% federal funding.",
    cycle: "FY 2026 closed May 26, 2026; awards announced October 30, 2026. Federal surface transportation authorization is extended through March 19, 2027.",
    contactKey: "ss4a",
  },
  {
    id: "rise",
    name: "Revitalize Iowa's Sound Economy (RISE)",
    agency: "Iowa DOT",
    cats: ["econ", "transport"],
    url: U.rise,
    eligibility: "Incorporated Iowa cities may apply for public road or street projects tied to economic development.",
    population: "No population tier.",
    match: "Immediate Opportunity: up to 80% and up to $14,000 per eligible job. Local Development: typically 50% local match.",
    cycle: "Immediate Opportunity accepted any time. Local Development deadlines are February 1 and September 1, through IowaGrants.",
    contactKey: "rise",
  },
  {
    id: "cdbg",
    name: "Community Development Block Grant (CDBG)",
    agency: "IEDA",
    cats: ["housing", "econ"],
    url: U.cdbg,
    eligibility: "State CDBG through IEDA is for cities that are not HUD entitlement cities and do not participate in Polk County's urban county program. Eleven Iowa cities receive CDBG directly from HUD. Nine other cities participate through Polk County.",
    population: "IEDA Commercial Facades requires fewer than 50,000 residents. Cities at or above 50,000 that are not on the entitlement list used here should confirm eligibility with IEDA.",
    match: "Varies by subprogram. Commercial Facades: up to $650,000, local match required. Streetscapes: up to $250,000 after a completed Commercial Facades project.",
    cycle: "Downtown Revitalization Fund: February 1 to March 31, 2027. Other subprograms have their own schedules.",
    contactKey: "cdbg",
  },
  {
    id: "housing",
    name: "CDBG Housing Rehabilitation Fund",
    agency: "IEDA",
    cats: ["housing"],
    url: U.housing,
    eligibility: "Same CDBG path as the state program: non-entitlement cities apply through IEDA. Projects must primarily benefit low- and moderate-income people. Upper-story housing conversion or roof replacement are the uses listed here.",
    population: "Follows the city's CDBG status rather than a separate population tier.",
    match: "Upper-story conversion: up to 4 units at $100,000 each ($400,000 maximum). Roof replacement: up to $180,000 per project and $30,000 per unit.",
    cycle: "February 1 to March 31, 2027.",
    contactKey: "cdbg",
  },
  {
    id: "catalyst",
    name: "Community Catalyst Building Remediation",
    agency: "IEDA",
    cats: ["econ", "housing"],
    url: U.catalyst,
    eligibility: "The city is the applicant. Cities with fewer than 1,500 residents fall within the group designated to receive 40% of program funds. Larger cities are not excluded.",
    population: "Fewer than 1,500 residents: small-city set-aside. Confirm the population basis with IEDA if the 2020 Census and latest estimate fall on different sides of 1,500.",
    match: "Up to $100,000 for one commercial building, or two adjacent buildings with the same owner. The city must contribute financial or in-kind resources.",
    cycle: "FY 2027 applications due April 14, 2027; awards announced June 2027.",
    contactKey: "catalyst",
  },
  {
    id: "downtown",
    name: "Downtown Housing Grant",
    agency: "IEDA",
    cats: ["housing"],
    url: U.downtown,
    eligibility: "Former program for new and renovated downtown housing in communities under 30,000. IEDA has fully allocated this funding and is not accepting applications.",
    population: "Former limit: under 30,000 residents.",
    match: "Closed. No current award terms.",
    cycle: "Closed.",
    contactKey: "downtown",
  },
  {
    id: "reap",
    name: "REAP City Parks & Open Spaces",
    agency: "Iowa DNR",
    cats: ["parks"],
    url: U.reap,
    eligibility: "Iowa cities may apply for parkland acquisition, conservation, and recreation. Athletic fields, pools, and playground equipment are excluded. The cap uses 2020 Census population when the city was a separate incorporated place.",
    population: "Tiers: 1,000 or fewer, $50,000; 1,001 to 5,000, $75,000; 5,001 to 10,000, $100,000; 10,001 to 25,000, $125,000; 25,001 to 50,000, $150,000; 50,001 to 75,000, $200,000; over 75,000, $300,000.",
    match: "Competitive grant up to the city population tier cap.",
    cycle: "Annual deadline August 15, or the closest day if August 15 is a weekend. Next deadline: August 2027.",
    contactKey: "reap",
  },
  {
    id: "srt",
    name: "State Recreational Trails (SRT)",
    agency: "Iowa DOT",
    cats: ["parks"],
    url: U.srt,
    eligibility: "Municipal corporations may apply to acquire, build, or improve public recreational trails.",
    population: "No population tier.",
    match: "Up to 75% of eligible costs, with at least 25% matching funds.",
    cycle: "Last round closed July 1, 2026. The annual deadline is generally July 1; confirm the next notice.",
    contactKey: "srt",
  },
];

export const QUICK_CITIES = ["Maxwell", "Ames", "Des Moines", "Decorah", "Pella", "Cedar Rapids"];

export const CD_COUNTIES: Record<number, string[]> = {
  1: ["Cedar", "Clinton", "Des Moines", "Henry", "Iowa", "Jackson", "Jasper", "Jefferson", "Johnson", "Jones", "Keokuk", "Lee", "Louisa", "Mahaska", "Marion", "Muscatine", "Scott", "Van Buren", "Warren", "Washington"],
  2: ["Allamakee", "Benton", "Black Hawk", "Bremer", "Buchanan", "Butler", "Cerro Gordo", "Chickasaw", "Clayton", "Delaware", "Dubuque", "Fayette", "Floyd", "Grundy", "Hardin", "Howard", "Linn", "Mitchell", "Poweshiek", "Tama", "Winneshiek", "Worth"],
  3: ["Adair", "Adams", "Appanoose", "Cass", "Clarke", "Dallas", "Davis", "Decatur", "Greene", "Guthrie", "Lucas", "Madison", "Monroe", "Montgomery", "Page", "Polk", "Ringgold", "Taylor", "Union", "Wapello", "Wayne"],
  4: ["Audubon", "Boone", "Buena Vista", "Calhoun", "Carroll", "Cherokee", "Clay", "Crawford", "Dickinson", "Emmet", "Franklin", "Fremont", "Hamilton", "Hancock", "Harrison", "Humboldt", "Ida", "Kossuth", "Lyon", "Marshall", "Mills", "Monona", "O'Brien", "Osceola", "Palo Alto", "Plymouth", "Pocahontas", "Pottawattamie", "Sac", "Shelby", "Sioux", "Story", "Webster", "Winnebago", "Woodbury", "Wright"],
};
