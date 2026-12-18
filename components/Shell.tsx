"use client";
import Link from "next/link";
import { useState } from "react";
import { ReactLenis } from "lenis/react";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";
import { site } from "@/data/site";
import { pages } from "@/data/pages";

export default function Shell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const body = (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">Skip to content</a>
      <header>
        <Link href="/" className="brand" onClick={() => setOpen(false)}>{site.name}</Link>
        <button className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
        <nav className={open ? "open" : ""}>
          {site.nav.map((s) => <Link key={s} href={`/${s}`} onClick={() => setOpen(false)}>{pages[s].title.split(" ")[0]}</Link>)}
        </nav>
      </header>
      <main id="main">{children}</main>
      <footer><strong>{site.name}</strong><span>{site.place}</span></footer>
    </MotionConfig>
  );
  return reduce ? body : <ReactLenis root>{body}</ReactLenis>;
}
export function Rise({ children }: { children: React.ReactNode }) {
  return <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>{children}</motion.div>;
}
