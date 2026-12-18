"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  HeartPulse,
  Microscope,
  Stethoscope,
  X,
} from "lucide-react";
import { site } from "@/data/site";
import { programs } from "@/data/programs";
import { faculty, departments } from "@/data/faculty";
import { Magnetic } from "./Motion";

gsap.registerPlugin(ScrollTrigger);

const progIcons = [Stethoscope, HeartPulse, BookOpen, Microscope];
const progImages = [
  site.images.nursingLab.src,
  site.images.campusLife.src,
  site.heroImage.src,
  site.images.paramedicalLab.src,
];

const campusGallery = [
  {
    id: "01",
    title: "Campus Architecture & Lawns",
    tag: "Campus",
    description: "Main academic building, lecture halls, and landscaped campus grounds in Surajpur.",
    src: site.heroImage.src,
    alt: site.heroImage.alt,
    variant: "wide",
  },
  {
    id: "02",
    title: "Library & Academic Commons",
    tag: "Study",
    description: "Quiet reading rooms, nursing reference textbooks, journals, and collaborative study tables.",
    src: site.images.campusLife.src,
    alt: site.images.campusLife.alt,
    variant: "tall",
  },
  {
    id: "03",
    title: "Nursing Foundation Lab",
    tag: "Clinical Lab",
    description: "Demonstration beds, mannequins, and supervised bedside procedure stations.",
    src: site.images.nursingLab.src,
    alt: site.images.nursingLab.alt,
    variant: "square",
  },
  {
    id: "04",
    title: "Paramedical & Pathology Lab",
    tag: "Diagnostics",
    description: "Binocular microscopes, diagnostic instruments, and clinical laboratory benches.",
    src: site.images.paramedicalLab.src,
    alt: site.images.paramedicalLab.alt,
    variant: "wide",
  },
];

export default function EditorialHome() {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroPhotoRef = useRef<HTMLDivElement>(null);
  const clinicalPinRef = useRef<HTMLElement>(null);
  const clinicalMainImgRef = useRef<HTMLDivElement>(null);
  const clinicalSubImgRef = useRef<HTMLDivElement>(null);
  const gallerySecRef = useRef<HTMLElement>(null);
  const galleryTrackRef = useRef<HTMLDivElement>(null);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [drawerIdx, setDrawerIdx] = useState<number | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !rootRef.current) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // Hero: line-by-line reveal + clip-path photo entrance
      gsap.from(".hero-line", {
        yPercent: 110,
        duration: 0.9,
        stagger: 0.12,
        ease: "power4.out",
        delay: 0.15,
      });

      if (heroPhotoRef.current) {
        gsap.fromTo(
          heroPhotoRef.current,
          { clipPath: "inset(0 0 0 100%)" },
          {
            clipPath: "inset(0 0 0 0%)",
            duration: 1.1,
            ease: "power3.out",
            delay: 0.25,
          }
        );

        gsap.to(heroPhotoRef.current.querySelector("img"), {
          yPercent: 10,
          scale: 1.06,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero-arch",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // Desktop-only overlapping speed + pinned clinical + horizontal gallery
      mm.add("(min-width: 821px)", () => {
        gsap.from(".overlap-img-a", {
          rotation: -3,
          y: 40,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: ".overlap-section", start: "top 75%", once: true },
        });
        gsap.from(".overlap-img-b", {
          rotation: 3,
          y: 60,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: ".overlap-section", start: "top 75%", once: true },
        });
        gsap.to(".white-overlap-card", {
          y: -36,
          ease: "none",
          scrollTrigger: {
            trigger: ".overlap-section",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        // Pinned Section 05: Clinical Training
        if (clinicalPinRef.current && clinicalMainImgRef.current && clinicalSubImgRef.current) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: clinicalPinRef.current,
              start: "top top",
              end: "+=90%",
              pin: true,
              scrub: 0.8,
              anticipatePin: 1,
            },
          });
          tl.to(clinicalMainImgRef.current, { y: -32, scale: 1.03 }, 0)
            .to(clinicalSubImgRef.current, { y: 38, x: -20 }, 0)
            .from(".clinical-copy", { y: 24, opacity: 0.85 }, 0);
        }

        // Section 06: Horizontal Campus Gallery
        if (gallerySecRef.current && galleryTrackRef.current) {
          const track = galleryTrackRef.current;
          const dist = Math.max(0, track.scrollWidth - window.innerWidth + 80);
          if (dist > 0) {
            gsap.to(track, {
              x: -dist,
              ease: "none",
              scrollTrigger: {
                trigger: gallerySecRef.current,
                start: "top 20%",
                end: () => `+=${dist}`,
                scrub: 1,
                pin: true,
                anticipatePin: 1,
              },
            });
          }
        }
      });
    }, rootRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [reduce]);

  return (
    <div ref={rootRef}>
      {/* SECTION 02: HERO / INTRODUCTION */}
      <section className="hero-arch">
        <div className="hero-arch-grid">
          <div>
            <span className="label" style={{ color: "var(--teal)" }}>
              SRPR Nursing College · Surajpur, Chhattisgarh
            </span>
            <h1 className="hero-title">
              <span className="line-mask">
                <span className="line-inner hero-line">Learn to care.</span>
              </span>
              <span className="line-mask">
                <span className="line-inner hero-line">Lead with purpose.</span>
              </span>
            </h1>
            <p className="hero-copy">{site.hero.text}</p>
            <div className="actions">
              <Magnetic>
                <Link href="/about" className="btn-ed btn-teal">
                  Explore College <ArrowRight size={15} />
                </Link>
              </Magnetic>
              <Link href="/programmes" className="btn-ed btn-ghost-light">
                Programmes
              </Link>
            </div>
          </div>

          <div ref={heroPhotoRef} className="hero-photo-bleed">
            <img src={site.heroImage.src} alt={site.heroImage.alt} />
          </div>
        </div>
      </section>

      {/* SECTION 03: CAMPUS / ABOUT (Overlapping Black & White Panels) */}
      <section className="overlap-section">
        <div className="overlap-stage">
          <div className="black-panel">
            <span className="vertical-label">Campus &amp; Clinical Practice</span>
            <div className="black-panel-photos">
              <div className="overlap-img-a">
                <img src={site.images.campusLife.src} alt={site.images.campusLife.alt} />
              </div>
              <div className="overlap-img-b">
                <img src={site.images.nursingLab.src} alt={site.images.nursingLab.alt} />
              </div>
            </div>
          </div>

          <div className="white-overlap-card">
            <span className="label" style={{ color: "var(--teal)" }}>01 · Institutional Identity</span>
            <h2 className="sec-heading serif-accent">A place to learn. A purpose to serve.</h2>
            <p className="lead" style={{ marginBottom: "28px" }}>
              Built in Surajpur to prepare nurses and paramedical professionals with rigorous laboratory foundations, supervised hospital postings, and ethical patient care.
            </p>
            <Link href="/about" className="btn-ed btn-dark">
              Read Institutional Overview <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 04: PROGRAMMES (Editorial Table + Desktop Hover Preview) */}
      <section className="prog-editorial">
        <div className="prog-header">
          <div>
            <span className="label" style={{ color: "var(--teal)" }}>02 · Academic Pathways</span>
            <h2 className="sec-heading" style={{ marginBottom: 0 }}>Programmes</h2>
          </div>
          <p className="muted" style={{ maxWidth: "42ch" }}>
            Structured nursing and paramedical courses. Approvals, intake seats, and fee schedules are published as verified.
          </p>
        </div>

        <div className="prog-table" onMouseLeave={() => setHoverIdx(null)}>
          {programs.map((p, idx) => {
            const Icon = progIcons[idx % progIcons.length];
            return (
              <Link
                key={p.slug}
                href={`/programmes/${p.slug}`}
                className="prog-row"
                onMouseEnter={() => setHoverIdx(idx)}
              >
                <span className="prog-num">
                  0{idx + 1} <Icon size={16} />
                </span>
                <span className="prog-name">{p.name}</span>
                <span className="muted" style={{ fontSize: "15px" }}>{p.summary}</span>
                <span className="label" style={{ justifySelf: "end", color: "var(--teal)" }}>
                  {p.duration ?? "View Details →"}
                </span>
              </Link>
            );
          })}

          {hoverIdx !== null && (
            <div className="prog-preview" aria-hidden="true">
              <img src={progImages[hoverIdx % progImages.length]} alt="" />
            </div>
          )}
        </div>
      </section>

      {/* SECTION 05: CLINICAL TRAINING (Black Pinned Section) */}
      <section ref={clinicalPinRef} className="clinical-pin">
        <div className="clinical-grid">
          <div className="clinical-copy">
            <span className="label" style={{ color: "var(--teal)" }}>03 · Clinical Immersion</span>
            <h2 className="sec-heading" style={{ color: "var(--white)" }}>
              Learning beyond<br />the classroom.
            </h2>
            <p style={{ color: "rgba(248, 247, 244, 0.8)", maxWidth: "42ch", marginBottom: "28px" }}>
              Hands-on skills laboratories and supervised hospital rotations connect anatomy, pharmacology, and bedside judgement across every term.
            </p>
            <div style={{ display: "flex", gap: "28px", flexWrap: "wrap", borderTop: "1px solid var(--line-light)", paddingTop: "20px", marginBottom: "28px" }}>
              <div>
                <span className="label" style={{ color: "var(--teal)" }}>Skills Labs</span>
                <div style={{ fontWeight: 600, marginTop: "4px" }}>Foundation, Anatomy &amp; Nutrition</div>
              </div>
              <div>
                <span className="label" style={{ color: "var(--teal)" }}>Hospital Partner</span>
                <div style={{ fontWeight: 600, marginTop: "4px" }}>{site.associatedHospital}</div>
              </div>
            </div>
            <Link href="/campus" className="btn-ed btn-ghost-light">
              Explore Campus &amp; Labs <ArrowRight size={15} />
            </Link>
          </div>

          <div className="clinical-media-stack">
            <div ref={clinicalMainImgRef} className="clinical-img-main">
              <img src={site.images.nursingLab.src} alt={site.images.nursingLab.alt} />
            </div>
            <div ref={clinicalSubImgRef} className="clinical-img-sub">
              <img src={site.images.paramedicalLab.src} alt={site.images.paramedicalLab.alt} />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06: CAMPUS LIFE (Asymmetric Horizontal Gallery) */}
      <section ref={gallerySecRef} className="campus-gallery-sec">
        <div className="campus-gallery-head">
          <div>
            <span className="label" style={{ color: "var(--teal)" }}>04 · Campus &amp; Facilities</span>
            <h2 className="sec-heading" style={{ marginBottom: 0 }}>Campus Life</h2>
          </div>
          <Link href="/student-life" className="btn-ed btn-dark">
            Student Development <ArrowUpRight size={15} />
          </Link>
        </div>

        <div ref={galleryTrackRef} className="gallery-track">
          {campusGallery.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`gallery-item ${item.variant}`}
              onClick={() => setDrawerIdx(idx)}
              aria-label={`Open ${item.title} preview`}
            >
              <div className="frame">
                <img src={item.src} alt={item.alt} />
              </div>
              <div className="gallery-caption">
                <div>
                  <span className="gallery-tag">{item.tag}</span>
                  <div>{item.title}</div>
                </div>
                <span style={{ color: "var(--purple)", fontSize: "12px" }}>{item.id}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Dribbble-style Campus Showcase Drawer */}
      <AnimatePresence>
        {drawerIdx !== null && (
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerIdx(null)}
          >
            <motion.div
              className="drawer-sheet"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={campusGallery[drawerIdx].title}
            >
              <div className="drawer-handle" />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
                <span className="label" style={{ color: "var(--teal)" }}>
                  {campusGallery[drawerIdx].tag} · {campusGallery[drawerIdx].id} / 0{campusGallery.length}
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerIdx(null)}
                  aria-label="Close drawer"
                  style={{
                    background: "var(--light-grey)",
                    border: "none",
                    width: "34px",
                    height: "34px",
                    borderRadius: "99px",
                    display: "grid",
                    placeItems: "center",
                    cursor: "pointer",
                  }}
                >
                  <X size={16} />
                </button>
              </div>

              <div className="drawer-media">
                <img src={campusGallery[drawerIdx].src} alt={campusGallery[drawerIdx].alt} />
              </div>

              <h3 className="sub-heading" style={{ fontSize: "clamp(22px, 3vw, 32px)", marginBottom: "8px" }}>
                {campusGallery[drawerIdx].title}
              </h3>
              <p className="muted" style={{ marginBottom: "22px" }}>
                {campusGallery[drawerIdx].description}
              </p>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
                <div className="actions">
                  <button
                    type="button"
                    className="btn-ed"
                    onClick={() => setDrawerIdx((drawerIdx - 1 + campusGallery.length) % campusGallery.length)}
                  >
                    <ArrowLeft size={14} /> Prev
                  </button>
                  <button
                    type="button"
                    className="btn-ed btn-dark"
                    onClick={() => setDrawerIdx((drawerIdx + 1) % campusGallery.length)}
                  >
                    Next <ArrowRight size={14} />
                  </button>
                </div>
                <Link href="/campus" className="label" style={{ color: "var(--purple)" }} onClick={() => setDrawerIdx(null)}>
                  All 12 Facilities →
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SECTION 07: FACULTY & EDUCATION (White & Black Editorial) */}
      <section className="faculty-bw">
        <span className="label" style={{ color: "var(--teal)" }}>05 · Faculty &amp; Mentorship</span>
        <h2 className="sec-heading serif-accent" style={{ color: "var(--black)", maxWidth: "16ch" }}>
          Guided by educators and clinicians.
        </h2>

        <div className="faculty-bw-grid">
          <div>
            <p className="muted" style={{ maxWidth: "44ch", marginBottom: "24px" }}>
              Across {departments.length} academic departments, classroom instruction is paired with bedside supervision and small-group skills coaching.
            </p>
            <Link href="/faculty" className="btn-ed btn-dark">
              View Faculty &amp; Departments <ArrowRight size={15} />
            </Link>
          </div>
          <div>
            <span className="label" style={{ color: "var(--purple)", marginBottom: "12px" }}>Directory Status</span>
            {faculty.length === 0 ? (
              <p className="muted">
                Verified faculty names, qualifications, and department HOD designations are being compiled with college management and will be published without placeholder fabrication.
              </p>
            ) : (
              <ul style={{ listStyle: "none", display: "grid", gap: "12px" }}>
                {faculty.slice(0, 4).map((f) => (
                  <li key={f.name} style={{ borderBottom: "1px solid var(--line-dark)", paddingBottom: "10px" }}>
                    <strong>{f.name}</strong> — <span className="muted">{f.designation}, {f.department}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 08: NOTICE BOARD */}
      <section className="notice-sec">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <span className="label" style={{ color: "var(--teal)" }}>06 · Institutional Updates</span>
            <h2 className="sub-heading" style={{ marginBottom: 0 }}>Notice Board</h2>
          </div>
          <Link href="/admissions" className="label" style={{ borderBottom: "1px solid var(--black)", paddingBottom: "4px" }}>
            View All →
          </Link>
        </div>

        <ul className="notice-list">
          {site.updates.map((u) => (
            <li key={u.title}>
              <Link href={u.href}>
                <span className="label" style={{ color: "var(--teal)" }}>{u.date}</span>
                <strong style={{ fontSize: "clamp(17px, 1.4vw, 22px)", fontWeight: 500 }}>{u.title}</strong>
                <ArrowUpRight size={18} color="var(--purple)" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* SECTION 09: FINAL CTA */}
      <section className="final-cta">
        <span className="label" style={{ color: "var(--teal)" }}>Admissions · {site.place}</span>
        <h2 className="sec-heading" style={{ color: "var(--white)", maxWidth: "15ch" }}>
          Your journey in healthcare starts here.
        </h2>
        <div className="actions mt-3">
          <Magnetic>
            <Link href="/contact#enquiry" className="btn-ed btn-teal">
              Apply Now <ArrowUpRight size={16} />
            </Link>
          </Magnetic>
          <Link href="/admissions" className="btn-ed btn-ghost-light">
            Admissions Enquiry &amp; Fees
          </Link>
        </div>
      </section>
    </div>
  );
}
