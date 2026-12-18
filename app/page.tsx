import Link from "next/link";
import {
  ArrowRight,
  Bell,
  BookOpen,
  Building2,
  Calendar,
  Coffee,
  GraduationCap,
  HeartPulse,
  MessageSquareQuote,
  Microscope,
  Quote,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
  Utensils,
} from "lucide-react";
import { site } from "@/data/site";
import { programs } from "@/data/programs";
import { leadership } from "@/data/leadership";
import { FaqAccordion } from "@/components/Interactive";
import { AnimatedHero, ParallaxFrame, RevealBlock, StaggerGrid } from "@/components/Motion";
import { tba } from "@/components/Blocks";

const programIcons = [Stethoscope, HeartPulse, BookOpen, Microscope];
const statIcons = [Users, GraduationCap, Building2, Calendar];
const canteenIcons = [ShieldCheck, Utensils, Coffee, Sparkles];

export default function Home() {
  return (
    <>
      {/* Animated Kinetic Hero with Parallax & Ambient Aura */}
      <AnimatedHero
        eyebrow={site.hero.eyebrow}
        title={site.hero.title}
        text={site.hero.text}
        cta={site.hero.cta}
        secondaryCta={site.hero.secondaryCta}
        imageSrc={site.heroImage.src}
        imageAlt={site.heroImage.alt}
      />

      {/* Welcome & Floating Notice Board (Reference 4) */}
      <section id="welcome">
        <div className="welcome-grid">
          <RevealBlock>
            <span className="eyebrow">Welcome to SRPR</span>
            <h2>Welcome To SRPR Nursing College</h2>
            <p className="lead" style={{ marginBottom: "18px" }}>
              Serving Surajpur and neighbouring districts with structured nursing and paramedical education grounded in clinical discipline, patient empathy, and hospital practice.
            </p>
            <p className="muted" style={{ maxWidth: "56ch" }}>
              Students train across dedicated skills laboratories and clinical rotations associated with {site.associatedHospital}, guided by experienced educators and clinical mentors.
            </p>
            <div className="actions mt-2">
              <Link className="btn" href="/about">About the College <ArrowRight size={15} /></Link>
              <Link className="btn btn-outline" href="/recognition">Approvals &amp; Documents</Link>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.1}>
            <aside className="notice-board" aria-label="Notice Board">
              <div className="notice-board-head">
                <span>Notice Board</span>
                <Bell size={15} />
              </div>
              <ul className="notice-board-list">
                {site.updates.map((u) => (
                  <li key={u.title}>
                    <Link href={u.href}>
                      <small>{u.date}</small>
                      <strong style={{ fontSize: "14.5px" }}>{u.title}</strong>
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          </RevealBlock>
        </div>
      </section>

      {/* Clean White Stats Strip */}
      <section className="stats-band section-surface">
        <StaggerGrid className="stats-row">
          {site.stats.map((s, idx) => {
            const Icon = statIcons[idx % statIcons.length];
            return (
              <div key={s.label} className="stat-item">
                <div className="icon-badge" style={{ margin: "0 auto 12px" }}>
                  <Icon size={18} />
                </div>
                <div className="stat-value">{tba(s.value)}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            );
          })}
        </StaggerGrid>
      </section>

      {/* Editorial Quote */}
      <section className="quote-section">
        <RevealBlock>
          <div className="quote-inner">
            <div className="quote-mark" aria-hidden="true">“</div>
            <p className="quote-text">
              <span>Compassion</span>, clinical discipline, and <span>practical judgement</span> are built side by side—through guided labs, hospital rotations, and mentorship.
            </p>
            <p className="quote-author">
              {leadership.keyLeaders.find((l) => l.id === "principal")?.name ?? "SRPR Nursing College · Academic Leadership"}
            </p>
          </div>
        </RevealBlock>
      </section>

      {/* Study Programmes Grid */}
      <section className="section-surface">
        <div className="center mb-2">
          <span className="eyebrow">Academic Programmes</span>
          <h2>Study Programmes</h2>
          <p className="muted" style={{ maxWidth: "46ch", margin: "0 auto" }}>
            Structured nursing and paramedical pathways designed around clinical competence and patient care.
          </p>
        </div>
        <StaggerGrid className="grid-2">
          {programs.map((p, idx) => {
            const Icon = programIcons[idx % programIcons.length];
            return (
              <article key={p.slug} className="card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div className="icon-badge"><Icon size={19} /></div>
                  <span className={p.status === "verified" ? "badge badge-ok" : "badge badge-draft"}>
                    {p.category} · {p.status === "verified" ? "Approved" : "Pending confirmation"}
                  </span>
                </div>
                <h3>{p.name}</h3>
                <p className="muted" style={{ fontSize: "15px" }}>{p.summary}</p>
                <Link href={`/programmes/${p.slug}`} style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontWeight: 600, color: "var(--purple)", fontSize: "14.5px", marginTop: "auto" }}>
                  Learn more <ArrowRight size={14} />
                </Link>
              </article>
            );
          })}
        </StaggerGrid>
      </section>

      {/* Labs & Hospital Practice with GSAP Parallax */}
      <section>
        <div className="grid-2" style={{ alignItems: "center" }}>
          <RevealBlock>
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
              <Link className="btn" href="/campus">Explore all 12 facilities <ArrowRight size={15} /></Link>
              <Link className="btn btn-outline" href="/recognition">Approvals &amp; Documents</Link>
            </div>
          </RevealBlock>
          <div className="grid-2" style={{ gap: "16px" }}>
            <ParallaxFrame src={site.images.nursingLab.src} alt={site.images.nursingLab.alt} />
            <ParallaxFrame src={site.images.paramedicalLab.src} alt={site.images.paramedicalLab.alt} />
          </div>
        </div>
      </section>

      {/* Canteen & Campus Dining Facilities */}
      <section className="section-surface">
        <div className="center mb-2">
          <span className="eyebrow">Campus Amenities</span>
          <h2>Canteen &amp; Dining Facilities</h2>
          <p className="muted" style={{ maxWidth: "48ch", margin: "0 auto" }}>
            Hygienic, nutritious meals and a comfortable dining space supporting students through lectures and clinical shifts.
          </p>
        </div>
        <StaggerGrid className="grid-2">
          {site.canteenHighlights.map((item, idx) => {
            const Icon = canteenIcons[idx % canteenIcons.length];
            return (
              <article key={item.title} className="card">
                <div className="card-head">
                  <div className="icon-badge"><Icon size={18} /></div>
                  <h3>{item.title}</h3>
                </div>
                <p className="muted" style={{ fontSize: "15px" }}>{item.detail}</p>
              </article>
            );
          })}
        </StaggerGrid>
      </section>

      {/* Student Talk */}
      <section>
        <div className="center mb-2">
          <span className="eyebrow">Student Talk</span>
          <h2>Life &amp; learning at SRPR</h2>
          <p className="muted" style={{ maxWidth: "48ch", margin: "0 auto" }}>
            Student perspectives on laboratory training, clinical postings, and daily campus life (to be updated with verified student quotes).
          </p>
        </div>
        <StaggerGrid className="grid-3">
          {site.studentTalk.map((s) => (
            <article key={s.topic} className="card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="badge badge-draft">{s.program}</span>
                <MessageSquareQuote size={18} color="var(--purple)" />
              </div>
              <h4 style={{ marginTop: "4px" }}>{s.topic}</h4>
              <p className="muted" style={{ fontSize: "15px" }}>“{s.quote}”</p>
              <strong style={{ fontSize: "13.5px", color: "var(--purple)", marginTop: "auto" }}>{s.name}</strong>
            </article>
          ))}
        </StaggerGrid>
      </section>

      {/* Testimonials */}
      <section className="section-surface">
        <div className="center mb-2">
          <span className="eyebrow">Testimonials</span>
          <h2>Voices of Parents &amp; Mentors</h2>
        </div>
        <StaggerGrid className="grid-3">
          {site.testimonials.map((t) => (
            <article key={t.author} className="card">
              <Quote size={20} color="var(--purple)" />
              <p style={{ fontSize: "15.5px" }}>“{t.quote}”</p>
              <div style={{ marginTop: "auto", paddingTop: "8px", borderTop: "1px solid var(--line)" }}>
                <strong style={{ display: "block", fontSize: "14px" }}>{t.author}</strong>
                <span className="muted" style={{ fontSize: "13px" }}>{t.role}</span>
              </div>
            </article>
          ))}
        </StaggerGrid>
      </section>

      {/* FAQ Accordion with Campus Life Parallax Image */}
      <section>
        <div className="center mb-2">
          <span className="eyebrow">FAQ &amp; Guidance</span>
          <h2>Answers to your questions, every step of the way</h2>
        </div>
        <div className="grid-2" style={{ alignItems: "center", gap: "36px" }}>
          <ParallaxFrame src={site.images.campusLife.src} alt={site.images.campusLife.alt} />
          <FaqAccordion items={site.faqs} />
        </div>
      </section>
    </>
  );
}
