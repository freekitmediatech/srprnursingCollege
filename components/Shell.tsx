"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ReactLenis } from "lenis/react";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Mail, MapPin, Menu, Phone, ShieldCheck, X } from "lucide-react";
import { site } from "@/data/site";
import { pages } from "@/data/pages";
import { PageTransition, Preloader } from "./Motion";

export default function Shell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();

  const body = (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <a className="skip" href="#main">Skip to content</a>

      {/* Clean Top Utility Bar (Reference 4 style) */}
      <div className="utility-bar">
        <div className="utility-left">
          <span><Mail size={13} /> {site.contact.email ?? "admissions@srprnursing.edu.in (pending)"}</span>
          <span><Phone size={13} /> {site.contact.phone ?? "Contact number pending"}</span>
          <span><MapPin size={13} /> {site.place}</span>
        </div>
        <div className="utility-right">
          <Link href="/recognition"><ShieldCheck size={13} /> Approvals</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
        </div>
      </div>

      <header>
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          {site.logo ? (
            <img src={site.logo.src} alt={site.logo.alt} width={36} height={36} />
          ) : (
            <span className="brand-mark" aria-hidden="true">{site.shortName}</span>
          )}
          <span>{site.name}</span>
        </Link>
        <button className="menu" aria-expanded={open} onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
        <nav className={open ? "open" : ""} aria-label="Primary navigation">
          {site.nav.map((slug) => {
            const href = `/${slug}`;
            const active = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={slug}
                href={href}
                className={active ? "active" : undefined}
                onClick={() => setOpen(false)}
              >
                {pages[slug].title.split(" ")[0]}
              </Link>
            );
          })}
          <Link href="/contact#enquiry" className="nav-cta" onClick={() => setOpen(false)}>
            Apply Now <ArrowRight size={14} />
          </Link>
        </nav>
      </header>

      <main id="main">
        <PageTransition>{children}</PageTransition>
      </main>

      <footer>
        <div className="footer-grid">
          <div>
            <Link href="/" className="brand">
              <span className="brand-mark" aria-hidden="true">{site.shortName}</span>
              <span>{site.name}</span>
            </Link>
            <p className="muted mt-1" style={{ maxWidth: "36ch", fontSize: "14.5px" }}>
              {site.hero.text}
            </p>
          </div>
          <div>
            <p className="eyebrow">Academics</p>
            <ul className="footer-links">
              {site.footerLinks.slice(0, 4).map((slug) => (
                <li key={slug}>
                  <Link href={`/${slug}`}>{pages[slug].title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Institution &amp; Legal</p>
            <ul className="footer-links">
              {site.footerLinks.slice(4).map((slug) => (
                <li key={slug}>
                  <Link href={`/${slug}`}>{pages[slug].title}</Link>
                </li>
              ))}
              <li>
                <Link href="/privacy-policy">Privacy Policy</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>{site.registeredName ?? site.name} · {site.place}</span>
          <span>{site.contact.email ?? "Official email to be announced"}</span>
        </div>
      </footer>
    </MotionConfig>
  );

  return reduce ? body : <ReactLenis root>{body}</ReactLenis>;
}

export function Rise({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
