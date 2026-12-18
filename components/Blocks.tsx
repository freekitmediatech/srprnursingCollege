import Link from "next/link";
import { programs } from "@/data/programs";
import { faculty } from "@/data/faculty";
import { site } from "@/data/site";

export const tba = (v: string | null) => v ?? "To be announced";
export function Facts({ items }: { items: { label: string; value: string | null }[] }) {
  return <dl className="facts">{items.map((i) => <div key={i.label}><dt>{i.label}</dt><dd>{tba(i.value)}</dd></div>)}</dl>;
}
export function ProgramList() {
  return <ul className="rows">{programs.map((p) => <li key={p.slug}><Link href={`/programmes/${p.slug}`}><h3>{p.name}</h3><p>{p.summary}</p><small>{p.status === "draft" ? "Pending confirmation" : p.duration}</small></Link></li>)}</ul>;
}
export function FacultyList() {
  if (!faculty.length) return <p className="note">Faculty profiles will appear here after verification.</p>;
  return <ul className="rows">{faculty.map((f) => <li key={f.name}><h3>{f.name}</h3><p>{f.role}, {f.qualification}</p></li>)}</ul>;
}
export function Contact() {
  const c = site.contact;
  return <Facts items={[{ label: "Phone", value: c.phone }, { label: "Email", value: c.email }, { label: "Address", value: c.address }]} />;
}
