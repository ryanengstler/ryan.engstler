import type { Contact, GrantCat } from "../data/types";
import { CAT_LABEL } from "../data/catalog";
import { telHref } from "../lib/format";

export function CategoryPills({ cats }: { cats: GrantCat[] }) {
  return (
    <>
      {cats.map((cat) => (
        <span key={cat} className={"cat " + cat}>{CAT_LABEL[cat]}</span>
      ))}
    </>
  );
}

export function StatusBadge({ available, status }: { available: boolean; status: string }) {
  const kind = !available ? (status === "Closed" || status === "No open round" ? "closed" : "warn") : status === "Depends on bridge" ? "warn" : "good";
  return <span className={"badge " + kind}>{status}</span>;
}

export function ContactCard({ contact }: { contact: Contact }) {
  return (
    <article className="card contact-card">
      <div className="muted">{contact.role}</div>
      <h3>{contact.name}</h3>
      {contact.email ? <div><a href={"mailto:" + contact.email}>{contact.email}</a></div> : null}
      {contact.phone ? <div><a href={telHref(contact.phone)}>{contact.phone}</a></div> : null}
      <div><a href={contact.url} target="_blank" rel="noreferrer">Official directory</a></div>
      {contact.web ? <div><a href={contact.web} target="_blank" rel="noreferrer">Agency website</a></div> : null}
    </article>
  );
}
