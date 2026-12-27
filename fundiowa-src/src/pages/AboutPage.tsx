import { U, DOT, LS_URL } from "../data/catalog";

const SOURCES: { title: string; href: string }[] = [
  { title: "U.S. Census Bureau city population estimates, Vintage 2025", href: "https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/cities/totals/sub-est2025_19.csv" },
  { title: "U.S. Census Bureau 2020 Census redistricting data for Iowa", href: "https://www2.census.gov/programs-surveys/decennial/2020/data/01-Redistricting_File--PL_94-171/Iowa/" },
  { title: "U.S. Census Bureau 2024 Gazetteer, Iowa places", href: "https://www2.census.gov/geo/docs/maps-data/data/gazetteer/2024_Gazetteer/2024_gaz_place_19.txt" },
  { title: "U.S. Census Bureau cartographic county boundaries, 20m, 2023", href: "https://www2.census.gov/geo/tiger/GENZ2023/shp/cb_2023_us_county_20m.zip" },
  { title: "Iowa Code section 40.1, congressional districts", href: "https://www.legis.iowa.gov/docs/code/40.1.pdf" },
  { title: "Iowa Legislature redistricting maps", href: "https://www.legis.iowa.gov/legislators/redistricting" },
  { title: "Iowa DOT districts", href: DOT + "/about/districts" },
  { title: "Iowa DOT district transportation planners, MPOs, and RPAs", href: DOT + "/transportation-development/systems-planning/district-transportation-areas" },
  { title: "Iowa DOT MPO boundaries", href: "https://services.arcgis.com/8lRhdTsQyJpO52F1/ArcGIS/rest/services/MPO_Border_View/FeatureServer/0" },
  { title: "Iowa DOT RPA boundaries", href: "https://services.arcgis.com/8lRhdTsQyJpO52F1/ArcGIS/rest/services/RPA_Border_View/FeatureServer/0" },
  { title: "Iowa DOT Local Systems contacts", href: LS_URL },
  { title: "Iowa DOT Local Systems regions map", href: DOT + "/media/2399/download?inline" },
  { title: "HUD CDBG grantee areas", href: "https://www.arcgis.com/home/item.html?id=02646919444d4fddbc477987ef0ec1e1" },
  { title: "USAspending federal award records", href: "https://www.usaspending.gov/" },
  { title: "IEDA CDBG programs", href: U.cdbg },
  { title: "Polk County CDBG program", href: U.polk },
  { title: "Iowa DNR REAP funding opportunities", href: U.reap },
  { title: "Iowa Administrative Code 571, Chapter 33 (REAP)", href: "https://www.legis.iowa.gov/docs/iac/chapter/571.33.pdf" },
  { title: "U.S. DOT Safe Streets and Roads for All", href: U.ss4a },
  { title: "Congressional Research Service on surface transportation authorization", href: "https://www.congress.gov/crs_external_products/R/HTML/R48937.html" },
];

export function AboutPage() {
  return (
    <>
      <section className="hero">
        <div className="kicker">About and sources</div>
        <h1>How this finder works</h1>
        <p className="lede">This is an independent planning tool prototype, not an official State of Iowa website. Confirm eligibility, deadlines, and contacts with the administering agency before applying.</p>
      </section>
      <section className="stack page-end">
        <div className="note">
          Sources were checked on December 26, 2026 for grants and contacts, and on December 27, 2026 for congressional district county lists and Census map files. Program pages can change after those dates.
        </div>
        <div className="about-block">
          <h2>Eligibility screening</h2>
          <p>The finder starts from the selected city, its primary county, latest Census population estimate, 2020 Census population, MPO or RPA assignment, and CDBG status. It then applies the published rules stored with each program.</p>
          <ul>
            <li>Most Iowa DOT programs treat any incorporated Iowa city as a possible applicant. City Bridge still depends on a qualifying bridge. SS4A and the Downtown Housing Grant are listed as closed or without an open round.</li>
            <li>STBG and regional TAP route through the city's MPO when at least half of the sampled city area falls inside that MPO. Otherwise they route through the county RPA. Partial overlaps show both agencies.</li>
            <li>State CDBG through IEDA is for cities that are not HUD entitlement cities and do not participate in Polk County's urban county program. Eleven Iowa cities receive CDBG directly from HUD. Nine other cities participate through Polk County. A city at or above 50,000 residents that is not on the entitlement list used here is marked for confirmation with IEDA.</li>
            <li>REAP City Parks caps use 2020 Census population when the city was a separate incorporated place. Community Catalyst notes when the latest estimate and the 2020 Census fall on different sides of 1,500 residents.</li>
            <li>Iowa DOT RISE Immediate Opportunity uses the current program page figure of up to $14,000 per eligible job. A linked RISE fact sheet lists $12,000.</li>
          </ul>
        </div>
        <div className="about-block">
          <h2>Map and geography</h2>
          <ul>
            <li>County outlines come from U.S. Census Bureau 2023 cartographic boundary files, simplified at 1:20,000,000 and bundled with the site. No map API key is required.</li>
            <li>City pins use internal points from the U.S. Census Bureau 2024 Gazetteer for Iowa incorporated places. All 939 cities in the finder matched a Gazetteer city record by name.</li>
            <li>Cities in more than one county are assigned to the county with the most residents, matching the source dataset. The summary card notes other counties.</li>
            <li>Congressional districts follow Iowa Code section 40.1. Iowa's four districts follow whole county lines, so each county belongs to exactly one district: IA-01, IA-02, IA-03, or IA-04. If a city extends into a second county in a different district, the summary card says so.</li>
            <li>Iowa DOT districts, RPAs, MPOs, and Local Systems regions come from Iowa DOT boundary maps and contact pages used in the source dataset.</li>
          </ul>
        </div>
        <div className="about-block">
          <h2>Population and contacts</h2>
          <p>Population figures are U.S. Census Bureau Vintage 2025 city estimates for July 1, 2025, with 2020 Census counts where the city was a separate incorporated place. Contact names, emails, and phone numbers are copied from the verified source dataset. This site does not invent missing contacts.</p>
        </div>
        <div className="about-block">
          <h2>Sources</h2>
          <ul className="sources">
            {SOURCES.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noreferrer">{s.title}</a></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
