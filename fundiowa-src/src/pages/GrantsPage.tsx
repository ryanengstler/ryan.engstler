import { useMemo, useState } from "react";
import { PROGRAM_CONTACTS, PROGRAMS } from "../data/catalog";
import type { GrantCat } from "../data/types";
import { CategoryPills, ContactCard } from "../components/ContactBits";

const CATS: { id: "all" | GrantCat; label: string }[] = [
  { id: "all", label: "All" },
  { id: "transport", label: "Transportation & Safety" },
  { id: "housing", label: "Housing & Community Dev" },
  { id: "parks", label: "Parks & Trails" },
  { id: "econ", label: "Economic Dev" },
];

export function GrantsPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<"all" | GrantCat>("all");
  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return PROGRAMS.filter((p) => {
      if (cat !== "all" && !p.cats.includes(cat)) return false;
      if (!needle) return true;
      return [p.name, p.agency, p.eligibility, p.population, p.match, p.cycle].join(" ").toLowerCase().includes(needle);
    });
  }, [q, cat]);

  return (
    <>
      <section className="hero">
        <div className="kicker">Grant programs</div>
        <h1>Every program in the finder</h1>
        <p className="lede">Eligibility rules, population tiers, match requirements, cycles, and official links for Iowa city grants.</p>
      </section>
      <section className="page-end">
        <div className="toolbar single">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search programs, agencies, or rules" aria-label="Search grant programs" />
        </div>
        <div className="pills" style={{ marginBottom: 16 }}>
          {CATS.map((c) => (
            <button key={c.id} type="button" className={"pill" + (cat === c.id ? " active" : "")} onClick={() => setCat(c.id)}>{c.label}</button>
          ))}
        </div>
        <p className="muted" style={{ marginBottom: 16 }}>{shown.length} program{shown.length === 1 ? "" : "s"} shown.</p>
        <div className="program-list">
          {shown.map((p) => (
            <article key={p.id} className="card">
              <div className="meta"><CategoryPills cats={p.cats} /></div>
              <h3><a href={p.url} target="_blank" rel="noreferrer">{p.name}</a></h3>
              <div className="muted">{p.agency}</div>
              <p><strong>Eligibility. </strong>{p.eligibility}</p>
              <p><strong>Population. </strong>{p.population}</p>
              <p><strong>Funding and match. </strong>{p.match}</p>
              <p><strong>Cycle. </strong>{p.cycle}</p>
              <ContactCard contact={PROGRAM_CONTACTS[p.contactKey]} />
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
