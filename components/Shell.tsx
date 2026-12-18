"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { site } from "@/data/site";
import { pages } from "@/data/pages";
import { programs } from "@/data/programs";
import { PageTransition, Preloader } from "./Motion";

gsap.registerPlugin(ScrollTrigger);

type NavConfig = {
  slug: string;
  label: string;
  dropdown?: { label: string; href: string }[];
};

const navItems: NavConfig[] = [
  { slug: "about", label: "About" },
  {
    slug: "programmes",
    label: "Programmes",
    dropdown: [
      ...programs.map((p) => ({ label: p.name, href: `/programmes/${p.slug}` })),
      { label: "All Programmes", href: "/programmes" },
    ],
  },
  { slug: "admissions", label: "Admissions" },
  {
    slug: "campus",
    label: "Campus",
    dropdown: [
      { label: "Campus & Clinical Labs", href: "/campus" },
      { label: "Student Development", href: "/student-life" },
      { label: "Approvals & Documents", href: "/recognition" },
      { label: "Faculty & Departments", href: "/faculty" },
    ],
  },
  { slug: "contact", label: "Contact" },
];

export default function Shell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const reduce = useReducedMotion();

  // Check if route is a known purple-top page; on 404 (light warm-white bg), keep scrolled dark glass
  const isKnownRoute =
    pathname === "/" ||
    Object.keys(pages).some((s) => pathname === `/${s}`) ||
    programs.some((p) => pathname === `/programmes/${p.slug}`);

  // Track scroll state for glass navbar transition
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // GSAP Navbar Entrance Animation
  useEffect(() => {
    if (reduce || !headerRef.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 });
      tl.fromTo(
        headerRef.current,
        { opacity: 0, y: -14 },
        { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }
      )
        .from(
          ".nav-brand-anim",
          { x: -16, opacity: 0, duration: 0.45, ease: "power3.out" },
          "-=0.35"
        )
        .from(
          ".nav-item-anim",
          { y: -10, opacity: 0, duration: 0.4, stagger: 0.06, ease: "power3.out" },
          "-=0.3"
        )
        .from(
          ".nav-apply-anim",
          { scale: 0.9, opacity: 0, duration: 0.4, ease: "back.out(1.4)" },
          "-=0.2"
        );
    }, headerRef);
    return () => ctx.revert();
  }, [reduce]);

  // Single shared Lenis instance synced with GSAP ScrollTrigger
  useEffect(() => {
    if (reduce) return;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const lenis = new Lenis({
      duration: isTouch ? 0.8 : 1.15,
      smoothWheel: true,
      syncTouch: false,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, [reduce]);

  const headerScrolled = scrolled || !isKnownRoute;

  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <a className="skip" href="#main">Skip to content</a>

      <header
        ref={headerRef}
        className={headerScrolled ? "site-header scrolled" : "site-header"}
      >
        <Link href="/" className="brand nav-brand-anim" onClick={() => setOpen(false)}>
          {site.logo ? (
            <img src={site.logo.src} alt={site.logo.alt} width={34} height={34} />
          ) : (
            <span className="brand-mark" aria-hidden="true">{site.shortName}</span>
          )}
          <span>{site.name}</span>
        </Link>

        <nav
          className="header-nav"
          aria-label="Primary navigation"
          onMouseLeave={() => {
            setHoveredNav(null);
            setOpenDropdown(null);
          }}
        >
          {navItems.map((item) => {
            const href = `/${item.slug}`;
            const active = pathname === href || pathname.startsWith(`${href}/`);
            const showUnderline = hoveredNav ? hoveredNav === item.slug : active;

            return (
              <div
                key={item.slug}
                className="nav-item nav-item-anim"
                onMouseEnter={() => {
                  setHoveredNav(item.slug);
                  setOpenDropdown(item.dropdown ? item.slug : null);
                }}
              >
                <Link href={href} className={active ? "nav-link active" : "nav-link"}>
                  <span>{item.label}</span>
                  {item.dropdown && (
                    <ChevronDown
                      size={13}
                      style={{
                        transform: openDropdown === item.slug ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.2s ease",
                      }}
                    />
                  )}
                  {showUnderline && (
                    <motion.span
                      layoutId="nav-underline"
                      className="nav-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>

                <AnimatePresence>
                  {item.dropdown && openDropdown === item.slug && (
                    <motion.div
                      className="nav-dropdown"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setOpenDropdown(null)}
                        >
                          <span>{sub.label}</span>
                          <ArrowRight size={12} />
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          <Link href="/admissions" className="nav-apply nav-apply-anim">
            <span>Apply Now</span>
            <ArrowRight size={14} />
          </Link>
        </nav>

        <button
          className="menu-btn"
          aria-expanded={open}
          aria-label="Open navigation menu"
          onClick={() => setOpen(true)}
        >
          <Menu size={18} />
          <span className="label">Menu</span>
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-overlay"
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="brand">
                <span className="brand-mark">{site.shortName}</span>
                <span>{site.name}</span>
              </span>
              <button
                className="menu-btn"
                style={{ display: "inline-flex" }}
                onClick={() => setOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={18} />
                <span className="label">Close</span>
              </button>
            </div>

            <div className="mobile-overlay-links">
              {navItems.map((item, idx) => (
                <motion.div
                  key={item.slug}
                  initial={reduce ? false : { opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.08 + idx * 0.05 }}
                >
                  <Link href={`/${item.slug}`} onClick={() => setOpen(false)}>
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.36 }}
                style={{ marginTop: "12px" }}
              >
                <Link href="/admissions" className="nav-apply" onClick={() => setOpen(false)}>
                  <span>Apply Now</span>
                  <ArrowRight size={15} />
                </Link>
              </motion.div>
            </div>

            <div style={{ fontSize: "13px", color: "rgba(248, 247, 244, 0.65)" }}>
              {site.place} · {site.contact.email ?? "Official email pending"}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="main">
        <PageTransition>{children}</PageTransition>
      </main>

      <footer className="site-footer">
        <div className="footer-grid">
          <div>
            <Link href="/" className="brand">
              <span className="brand-mark" aria-hidden="true">{site.shortName}</span>
              <span>{site.name}</span>
            </Link>
            <p style={{ maxWidth: "36ch", fontSize: "14px", color: "rgba(248, 247, 244, 0.7)", marginTop: "14px" }}>
              {site.hero.text}
            </p>
          </div>
          <div>
            <p className="label" style={{ color: "var(--teal)", marginBottom: "12px" }}>Academics</p>
            <ul className="footer-links">
              {site.footerLinks.slice(0, 4).map((slug) => (
                <li key={slug}>
                  <Link href={`/${slug}`}>{pages[slug].title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label" style={{ color: "var(--teal)", marginBottom: "12px" }}>Institution &amp; Legal</p>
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
