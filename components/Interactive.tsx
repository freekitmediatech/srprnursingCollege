"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { programs, type CourseCategory } from "@/data/programs";
import { facilities, type FacilityItem } from "@/data/campus";
import { site } from "@/data/site";

export function ProgramFilterList() {
  const [filter, setFilter] = useState<"All" | CourseCategory>("All");
  const filtered = filter === "All" ? programs : programs.filter((p) => p.category === filter);

  return (
    <div>
      <div className="tabs" role="tablist" aria-label="Filter programmes by category">
        {(["All", "Nursing", "Paramedical"] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={filter === cat}
            className={filter === cat ? "tab active" : "tab"}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <ul className="rows">
        {filtered.map((p) => (
          <li key={p.slug}>
            <Link href={`/programmes/${p.slug}`} className="row-link">
              <div>
                <span className={p.status === "verified" ? "badge badge-ok" : "badge badge-draft"}>
                  {p.category} · {p.status === "verified" ? "Approved" : "Pending confirmation"}
                </span>
                <h3 className="mt-1">{p.name}</h3>
              </div>
              <p className="muted">{p.summary}</p>
              <small style={{ fontWeight: 600 }}>
                {p.duration ?? "View details →"}
              </small>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FacilityFilterGrid() {
  const [filter, setFilter] = useState<"All" | FacilityItem["category"]>("All");
  const filtered = filter === "All" ? facilities : facilities.filter((f) => f.category === filter);

  return (
    <div>
      <div className="tabs" role="tablist" aria-label="Filter facilities by category">
        {(["All", "Laboratory", "Academic", "Campus Life"] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={filter === cat}
            className={filter === cat ? "tab active" : "tab"}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="grid-3">
        {filtered.map((f) => (
          <article key={f.name} className="card">
            <span className={f.status === "Available" ? "badge badge-ok" : "badge badge-draft"}>
              {f.status}
            </span>
            <h3>{f.name}</h3>
            <p className="muted" style={{ fontSize: "15px" }}>{f.summary}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function EnquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState(programs[0]?.name ?? "");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (site.contact.email) {
      const subject = encodeURIComponent(`Admission Enquiry: ${course} — ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nProgramme: ${course}\n\n${message}`);
      window.location.href = `mailto:${site.contact.email}?subject=${subject}&body=${body}`;
    }
    setSubmitted(true);
  }

  return (
    <div id="enquiry" className="card">
      <h3>Admission Enquiry</h3>
      <p className="muted" style={{ fontSize: "15px" }}>
        Share your details and preferred programme. Once the official admissions email or WhatsApp desk is connected, enquiries route directly to the office.
      </p>
      {submitted ? (
        <div className="notice">
          <strong>Enquiry prepared for {name || "applicant"}.</strong>{" "}
          {site.contact.email
            ? `Your email client should open to send this to ${site.contact.email}.`
            : "Official college email/WhatsApp is pending configuration in data/site.ts."}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="form-grid mt-1">
          <div className="field">
            <label htmlFor="enq-name">Full Name</label>
            <input
              id="enq-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Student or parent name"
            />
          </div>
          <div className="field">
            <label htmlFor="enq-phone">Phone / WhatsApp</label>
            <input
              id="enq-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="10-digit mobile number"
            />
          </div>
          <div className="field full">
            <label htmlFor="enq-course">Programme of Interest</label>
            <select id="enq-course" value={course} onChange={(e) => setCourse(e.target.value)}>
              {programs.map((p) => (
                <option key={p.slug} value={p.name}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
          <div className="field full">
            <label htmlFor="enq-msg">Questions (optional)</label>
            <textarea
              id="enq-msg"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Eligibility, hostel, fee structure, or campus visit timing..."
            />
          </div>
          <div className="field full">
            <button type="submit" className="btn-ed btn-dark">Prepare Enquiry</button>
          </div>
        </form>
      )}
    </div>
  );
}

export function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <div className="faq-list">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.q} className="faq-item">
            <button
              type="button"
              className="faq-btn"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
            >
              {item.q}
              <span aria-hidden="true">{isOpen ? <Minus size={18} /> : <Plus size={18} />}</span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  style={{ overflow: "hidden" }}
                >
                  <p className="faq-ans">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

