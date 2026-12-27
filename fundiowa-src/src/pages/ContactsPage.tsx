import { useMemo, useState } from "react";
import { ContactCard } from "../components/ContactBits";
import {
  AREA_URLS,
  LOCAL,
  MPO,
  PLANNER_DATA,
  PLANNING_AREAS,
  PROGRAM_CONTACTS,
  RPA,
} from "../data/catalog";
import type { Contact } from "../data/types";

type Kind = "all" | "dot" | "programs" | "ieda" | "dnr" | "mpo" | "rpa";

function districtContacts(): Contact[] {
  return [1, 2, 3, 4, 5, 6].map((n) => ({
    role: "Iowa DOT " + PLANNING_AREAS[n] + " Transportation Planner",
    name: PLANNER_DATA[n][0] + ", Iowa DOT Transportation Planner",
    email: PLANNER_DATA[n][1],
    phone: PLANNER_DATA[n][2],
    url: AREA_URLS[n],
  }));
}

export function ContactsPage() {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState<Kind>("all");

  const groups = useMemo(() => {
    const programs = Object.values(PROGRAM_CONTACTS).filter((c) => !["IEDA Community Development Block Grant", "IEDA Community Catalyst Building Remediation", "IEDA Downtown Housing Grant (closed)", "Iowa DNR REAP City Parks & Open Spaces", "HUD Community Development Block Grant", "Polk County Community Development Block Grant"].includes(c.role));
    const ieda = [PROGRAM_CONTACTS.cdbg, PROGRAM_CONTACTS.catalyst, PROGRAM_CONTACTS.downtown, PROGRAM_CONTACTS.hud, PROGRAM_CONTACTS.polk];
    const all: { kind: Kind; title: string; contacts: Contact[] }[] = [
      { kind: "dot", title: "Iowa DOT Districts 1 through 6", contacts: districtContacts() },
      { kind: "dot", title: "Iowa DOT East Central Border planning area", contacts: [{
        role: "Iowa DOT East Central Border (District 7 planning area) Transportation Planner",
        name: PLANNER_DATA[7][0] + ", Iowa DOT Transportation Planner",
        email: PLANNER_DATA[7][1],
        phone: PLANNER_DATA[7][2],
        url: AREA_URLS[7],
      }] },
      { kind: "dot", title: "Iowa DOT Local Systems field engineers", contacts: [LOCAL.W, LOCAL.C, LOCAL.E] },
      { kind: "programs", title: "Grant program offices", contacts: programs },
      { kind: "ieda", title: "IEDA and CDBG contacts", contacts: ieda },
      { kind: "dnr", title: "Iowa DNR", contacts: [PROGRAM_CONTACTS.reap] },
      { kind: "mpo", title: "Iowa MPOs", contacts: MPO.map((a) => a.contact) },
      { kind: "rpa", title: "Iowa RPAs", contacts: Object.values(RPA).map((a) => a.contact) },
    ];
    const needle = q.trim().toLowerCase();
    return all
      .filter((g) => kind === "all" || g.kind === kind)
      .map((g) => ({
        ...g,
        contacts: g.contacts.filter((c) => !needle || [c.role, c.name, c.email, c.phone].filter(Boolean).join(" ").toLowerCase().includes(needle)),
      }))
      .filter((g) => g.contacts.length > 0);
  }, [q, kind]);

  return (
    <>
      <section className="hero">
        <div className="kicker">State and regional contacts</div>
        <h1>The offices behind each grant</h1>
        <p className="lede">Iowa DOT districts, grant program offices, IEDA, Iowa DNR, and Iowa's 9 MPOs and 18 RPAs. Names, emails, and phone numbers come from the verified source dataset.</p>
      </section>
      <section className="page-end">
        <div className="toolbar">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, office, email, or phone" aria-label="Search contacts" />
          <select value={kind} onChange={(e) => setKind(e.target.value as Kind)} aria-label="Filter contacts">
            <option value="all">All offices</option>
            <option value="dot">Iowa DOT districts and Local Systems</option>
            <option value="programs">Grant program offices</option>
            <option value="ieda">IEDA</option>
            <option value="dnr">Iowa DNR</option>
            <option value="mpo">MPOs</option>
            <option value="rpa">RPAs</option>
          </select>
        </div>
        {groups.map((g) => (
          <div key={g.title} className="section">
            <h2>{g.title}</h2>
            <div className="contact-grid">
              {g.contacts.map((c) => <ContactCard key={c.role + c.name} contact={c} />)}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
