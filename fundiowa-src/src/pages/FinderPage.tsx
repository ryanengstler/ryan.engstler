import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CitySearch } from "../components/CitySearch";
import { FinderAtmosphere } from "../components/FinderAtmosphere";
import { IowaMap } from "../components/IowaMap";
import { CategoryPills, ContactCard, StatusBadge } from "../components/ContactBits";
import { CITIES, CITY_BY_NAME, COUNTIES } from "../data/load";
import type { GrantCat, MapLayer } from "../data/types";
import {
  congressionalLabel,
  countyLabel,
  districtLabel,
  grantsFor,
  planningLabel,
  profile,
  regionalContacts,
  uniqueContacts,
} from "../lib/eligibility";
import { fmt } from "../lib/format";

const CATS: { id: "all" | GrantCat; label: string }[] = [
  { id: "all", label: "All" },
  { id: "transport", label: "Transportation & Safety" },
  { id: "housing", label: "Housing & Community Dev" },
  { id: "parks", label: "Parks & Trails" },
  { id: "econ", label: "Economic Dev" },
];

export function FinderPage() {
  const [params, setParams] = useSearchParams();
  const requested = params.get("city") ?? "Maxwell";
  const city = CITY_BY_NAME.get(requested) ?? CITY_BY_NAME.get("Maxwell")!;
  const [layer, setLayer] = useState<MapLayer>("congressional");
  const [cat, setCat] = useState<"all" | GrantCat>("all");
  const [view, setView] = useState<"yes" | "no">("yes");
  const [countyFocus, setCountyFocus] = useState<string | null>(null);
  const shownCounty = countyFocus ?? COUNTIES[city.county].name;

  const choose = (name: string) => {
    const next = CITY_BY_NAME.get(name);
    if (!next) return;
    setParams({ city: name });
    setCountyFocus(null);
  };

  const p = profile(city);
  const grants = useMemo(() => grantsFor(city), [city]);
  const inCat = grants.filter((g) => cat === "all" || g.cats.includes(cat));
  const yes = inCat.filter((g) => g.available);
  const no = inCat.filter((g) => !g.available);
  const shown = view === "yes" ? yes : no;
  const regional = regionalContacts(city);
  const programContacts = uniqueContacts(grants.map((g) => g.contact));
  const countyCities = CITIES.filter((c) => COUNTIES[c.county].name === shownCounty || c.others.some((i) => COUNTIES[i].name === shownCounty));

  return (
    <div className="finder-page">
      <FinderAtmosphere />
      <section className="hero">
        <div className="kicker">Iowa Municipal Grant Finder</div>
        <h1>Grants for every Iowa city</h1>
        <p className="lede">
          Search 939 incorporated cities, see the county and congressional district on the map, and review verified grant paths and contacts.
        </p>
      </section>

      <div className="stat-row" aria-label="Coverage">
        <div className="stat"><strong>939</strong><span>Incorporated cities</span></div>
        <div className="stat"><strong>99</strong><span>Iowa counties</span></div>
        <div className="stat"><strong>4</strong><span>Congressional districts</span></div>
        <div className="stat"><strong>6</strong><span>Iowa DOT districts</span></div>
      </div>

      <div className="feature-row">
        <div className="feature"><strong>Find</strong><span>Search any Iowa city by name</span></div>
        <div className="feature"><strong>Map</strong><span>See city, county, and district</span></div>
        <div className="feature"><strong>Match</strong><span>Screen grants by city rules</span></div>
        <div className="feature"><strong>Contact</strong><span>Open the right state and regional offices</span></div>
      </div>

      <section className="panel" id="city-search-panel">
        <CitySearch selected={city.name} onChoose={choose} />
      </section>

      <section className="band mist section">
        <div className="grid-2">
          <div className="panel">
            <div className="toggles" role="tablist" aria-label="Map color layers">
              <button type="button" className={"toggle" + (layer === "congressional" ? " active" : "")} onClick={() => setLayer("congressional")}>Congressional District</button>
              <button type="button" className={"toggle" + (layer === "dot" ? " active" : "")} onClick={() => setLayer("dot")}>Iowa DOT District</button>
              <button type="button" className={"toggle" + (layer === "rpa" ? " active" : "")} onClick={() => setLayer("rpa")}>MPO / RPA</button>
            </div>
            <p className="muted" style={{ margin: "12px 0" }}>Click a county to list its cities. Iowa congressional districts follow whole county lines.</p>
            <IowaMap city={city} layer={layer} selectedCounty={shownCounty} onCountyClick={setCountyFocus} />
            <div className="county-list">
              <h3>{shownCounty} County cities</h3>
              <div className="chips">
                {countyCities.map((c) => (
                  <button key={c.name} type="button" className={"chip" + (c.name === city.name ? " active" : "")} onClick={() => choose(c.name)}>
                    {c.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="panel">
            <h2 style={{ fontSize: 32, marginBottom: 8 }}>{city.name}</h2>
            <p className="muted" style={{ marginBottom: 8 }}>Municipality summary</p>
            <dl className="facts">
              <div className="fact"><dt>City</dt><dd>{city.name}, Iowa</dd></div>
              <div className="fact"><dt>County</dt><dd>{countyLabel(city)}</dd></div>
              <div className="fact"><dt>Population</dt><dd>{fmt(city.pop)} (Census estimate, July 1, 2025){city.pop2020 >= 0 ? "; " + fmt(city.pop2020) + " in the 2020 Census" : ""}</dd></div>
              <div className="fact"><dt>Congressional District</dt><dd>{congressionalLabel(city)}</dd></div>
              <div className="fact"><dt>Iowa DOT District</dt><dd>{districtLabel(city)}</dd></div>
              <div className="fact"><dt>MPO or RPA</dt><dd>{planningLabel(city)}</dd></div>
              <div className="fact"><dt>CDBG status</dt><dd>{p.cdbg}</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Grants for {city.name}</h2>
        <p className="muted" style={{ marginBottom: 16 }}>Eligibility is a screening based on the city. Each project must still meet program rules, and most awards are competitive.</p>
        <div className="pills">
          {CATS.map((c) => (
            <button key={c.id} type="button" className={"pill" + (cat === c.id ? " active" : "")} onClick={() => setCat(c.id)}>{c.label}</button>
          ))}
        </div>
        <div className="toggles" style={{ marginTop: 10 }}>
          <button type="button" className={"toggle" + (view === "yes" ? " active" : "")} onClick={() => setView("yes")}>Eligible ({yes.length})</button>
          <button type="button" className={"toggle" + (view === "no" ? " active" : "")} onClick={() => setView("no")}>Different path / not eligible ({no.length})</button>
        </div>
        <div className="grant-list" style={{ marginTop: 16 }}>
          {shown.length === 0 ? (
            <p>{view === "no" ? "Every program in this category is open to " + city.name + " as an applicant." : "No program in this category is currently available to " + city.name + "."}</p>
          ) : shown.map((g) => (
            <article key={g.id} className="card">
              <div className="meta">
                <CategoryPills cats={g.cats} />
                <StatusBadge available={g.available} status={g.status} />
              </div>
              <h3><a href={g.url} target="_blank" rel="noreferrer">{g.name}</a></h3>
              <div className="muted">{g.agency}</div>
              <p className="why">{g.why}</p>
              <p className="muted">{g.funding}</p>
              <p className="muted">{g.cycle}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band dark section">
        <h2>Contacts for {city.name}</h2>
        <p className="lede" style={{ marginBottom: 20 }}>Filtered to this city's Iowa DOT district, Local Systems region, MPO or RPA, and the grant program offices used in the screening above.</p>
        <h3 style={{ fontSize: 18, marginBottom: 12 }}>District and regional offices</h3>
        <div className="contact-grid">
          {regional.map((c) => <ContactCard key={c.role + c.name} contact={c} />)}
        </div>
        <h3 style={{ fontSize: 18, margin: "24px 0 12px" }}>Grant program offices</h3>
        <div className="contact-grid">
          {programContacts.map((c) => <ContactCard key={c.role + c.name} contact={c} />)}
        </div>
        <p className="muted" style={{ marginTop: 16 }}>Iowa DOT now assigns Local Systems field engineers to Western, Central, and Eastern regions rather than to each of its six districts.</p>
      </section>
    </div>
  );
}
