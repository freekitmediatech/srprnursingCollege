import Link from "next/link";
import { site } from "@/data/site";
import { programs } from "@/data/programs";
import { leadership } from "@/data/leadership";
import { Rise } from "@/components/Shell";
import { FaqAccordion } from "@/components/Interactive";
import { tba } from "@/components/Blocks";

export default function Home() {
  return (
    <>
      {/* Minimal White & Purple Hero Card */}
      <div className="hero-wrap">
        <div className="hero-card">
          <div className="hero-content">
            <Rise>
              <span className="eyebrow">{site.hero.eyebrow}</span>
              <h1>{site.hero.title}</h1>
              <p className="lead">{site.hero.text}</p>
              <div className="actions">
                <Link className="btn" href={site.hero.cta.href}>
                  {site.hero.cta.label} →
                </Link>
                <Link className="btn btn-outline" href={site.hero.secondaryCta.href}>
                  {site.hero.secondaryCta.label}
                </Link>
              </div>
            </Rise>
          </div>
          <div className="hero-media">
            <img src={site.heroImage.src} alt={site.heroImage.alt} />
          </div>
        </div>
      </div>

      {/* Clean White Stats Strip */}
      <section className="stats-band mt-3">
        <div className="stats-row">
          {site.stats.map((s) => (
            <div key={s.label} className="stat-item">
              <div className="stat-value">{tba(s.value)}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Quote */}
      <section className="quote-section">
        <div className="quote-inner">
          <div className="quote-mark" aria-hidden="true">“</div>
          <p className="quote-text">
            <span>Compassion</span>, clinical discipline, and <span>practical judgement</span> are built side by side—through guided labs, hospital rotations, and mentorship.
          </p>
          <p className="quote-author">
            {leadership.keyLeaders.find((l) => l.id === "principal")?.name ?? "SRPR Nursing College · Academic Leadership"}
          </p>
        </div>
      </section>

      {/* Study Programmes 2-Column Grid */}
      <section className="section-surface">
        <div className="center mb-2">
          <span className="eyebrow">Academic Programmes</span>
          <h2>Study Programmes</h2>
          <p className="muted" style={{ maxWidth: "46ch", margin: "0 auto" }}>
            Structured nursing and paramedical pathways designed around clinical competence and patient care.
          </p>
        </div>
        <div className="grid-2">
          {programs.map((p, idx) => (
            <article key={p.slug} className="card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div className="icon-badge">0{idx + 1}</div>
                <span className={p.status === "verified" ? "badge badge-ok" : "badge badge-draft"}>
                  {p.category} · {p.status === "verified" ? "Approved" : "Pending confirmation"}
                </span>
              </div>
              <h3>{p.name}</h3>
              <p className="muted" style={{ fontSize: "15px" }}>{p.summary}</p>
              <Link href={`/programmes/${p.slug}`} style={{ fontWeight: 600, color: "var(--purple)", fontSize: "14.5px", marginTop: "auto" }}>
                Learn more →
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Campus & Laboratories Showcase with Images */}
      <section>
        <div className="grid-2" style={{ alignItems: "center" }}>
          <div>
            <span className="eyebrow">Campus &amp; Clinical Training</span>
            <h2>Hands-on labs &amp; hospital practice</h2>
            <p className="lead" style={{ fontSize: "17px", margin: "12px 0 22px" }}>
              From Nursing Foundation and Anatomy &amp; Physiology laboratories to clinical pathology and associated hospital rotations at {site.associatedHospital}.
            </p>
            <div className="grid-2" style={{ gap: "14px" }}>
              <div className="card-soft" style={{ padding: "18px" }}>
                <strong>Nursing &amp; Anatomy Labs</strong>
                <span className="muted" style={{ fontSize: "14px" }}>
                  Demonstration beds, mannequins, and procedure stations.
                </span>
              </div>
              <div className="card-soft" style={{ padding: "18px" }}>
                <strong>Paramedical &amp; Pathology</strong>
                <span className="muted" style={{ fontSize: "14px" }}>
                  Microscopes, diagnostics, and clinical specimen training.
                </span>
              </div>
            </div>
            <div className="actions mt-2">
              <Link className="btn" href="/campus">Explore all 12 facilities</Link>
              <Link className="btn btn-outline" href="/recognition">Approvals &amp; Documents</Link>
            </div>
          </div>
          <div className="grid-2" style={{ gap: "16px" }}>
            <div className="photo-frame">
              <img src={site.images.nursingLab.src} alt={site.images.nursingLab.alt} />
            </div>
            <div className="photo-frame">
              <img src={site.images.paramedicalLab.src} alt={site.images.paramedicalLab.alt} />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion with Campus Life Image */}
      <section className="section-surface">
        <div className="center mb-2">
          <span className="eyebrow">FAQ &amp; Guidance</span>
          <h2>Answers to your questions, every step of the way</h2>
        </div>
        <div className="grid-2" style={{ alignItems: "center", gap: "36px" }}>
          <div className="photo-frame" style={{ aspectRatio: "4 / 3" }}>
            <img src={site.images.campusLife.src} alt={site.images.campusLife.alt} />
          </div>
          <FaqAccordion items={site.faqs} />
        </div>
      </section>

      {/* Admissions & Notices List */}
      <section>
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "16px", alignItems: "baseline", marginBottom: "24px" }}>
          <div>
            <span className="eyebrow">Admissions &amp; Updates</span>
            <h2 style={{ marginBottom: 0 }}>Essential information</h2>
          </div>
          <Link className="btn btn-outline" href="/admissions">Admissions &amp; Fee Structure →</Link>
        </div>
        <div>
          {site.updates.map((u) => (
            <Link
              key={u.title}
              href={u.href}
              className={u.featured ? "notice-row featured" : "notice-row"}
            >
              <span className="date">{u.date}</span>
              <strong style={{ fontSize: "16px" }}>{u.title}</strong>
              <span style={{ fontSize: "14px", fontWeight: 600 }}>Read more →</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
