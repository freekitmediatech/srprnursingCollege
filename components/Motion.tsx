"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "zoom" | "done">("loading");
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) {
      setPhase("done");
      return;
    }

    let raf = 0;
    const duration = 1750;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      // Smooth easeOutCubic progression 0 -> 100
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setPhase("zoom"), 160);
        setTimeout(() => setPhase("done"), 720);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  // Wave rises from y=165 (empty) to y=-25 (full) inside viewBox 0..180
  const waveY = 165 - (progress / 100) * 190;

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          className="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <motion.div
            className="preloader-stage"
            animate={
              phase === "zoom"
                ? { scale: 2.35, opacity: 0 }
                : { scale: 1, opacity: 1 }
            }
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <svg
              viewBox="0 0 640 180"
              className="preloader-svg"
              role="img"
              aria-label="SRPR"
            >
              <defs>
                <clipPath id="srpr-wordmark-clip">
                  <text
                    x="320"
                    y="144"
                    textAnchor="middle"
                    fontFamily="Figtree, system-ui, sans-serif"
                    fontWeight="800"
                    fontSize="152"
                    letterSpacing="-4"
                  >
                    SRPR
                  </text>
                </clipPath>
                <linearGradient id="srpr-liquid-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="70%" stopColor="#f3e8ff" />
                  <stop offset="100%" stopColor="#d8b4fe" />
                </linearGradient>
              </defs>

              {/* Base muted letterform */}
              <text
                x="320"
                y="144"
                textAnchor="middle"
                fontFamily="Figtree, system-ui, sans-serif"
                fontWeight="800"
                fontSize="152"
                letterSpacing="-4"
                fill="#2a2a31"
              >
                SRPR
              </text>

              {/* Rising liquid wave clipped inside SRPR */}
              <g clipPath="url(#srpr-wordmark-clip)">
                <g transform={`translate(0, ${waveY})`}>
                  <path
                    className="preloader-wave"
                    d="M -200 18 Q -120 0 -40 18 T 120 18 T 280 18 T 440 18 T 600 18 T 760 18 T 920 18 L 920 260 L -200 260 Z"
                    fill="url(#srpr-liquid-grad)"
                  />
                </g>
              </g>
            </svg>

            <motion.div
              className="preloader-counter"
              animate={{ opacity: phase === "zoom" ? 0 : 1 }}
              transition={{ duration: 0.2 }}
            >
              loading... {progress}%
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxFrame({
  src,
  alt,
  className = "photo-frame",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !wrapRef.current || !imgRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { yPercent: -6, scale: 1.09 },
        {
          yPercent: 6,
          scale: 1.03,
          ease: "none",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, wrapRef);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <div ref={wrapRef} className={className} style={{ overflow: "hidden" }}>
      <img ref={imgRef} src={src} alt={alt} className="parallax-img" />
    </div>
  );
}

export function StaggerGrid({
  children,
  className = "grid-2",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(ref.current!.children, {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          once: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function AnimatedHero({
  eyebrow,
  title,
  text,
  cta,
  secondaryCta,
  imageSrc,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  text: string;
  cta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  imageSrc: string;
  imageAlt: string;
}) {
  const words = title.split(" ");
  const reduce = useReducedMotion();

  return (
    <section className="hero-cinema" style={{ padding: 0 }}>
      <ParallaxFrame src={imageSrc} alt={imageAlt} className="hero-cinema-bg" />
      <div className="hero-cinema-scrim" aria-hidden="true" />

      {/* Subtle animated radial purple/white ambient aura */}
      {!reduce && (
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.08, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute",
            width: "520px",
            height: "520px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(139, 92, 246, 0.28) 0%, transparent 70%)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />
      )}

      <div className="hero-cinema-content">
        <motion.span
          className="eyebrow"
          style={{ background: "rgba(255,255,255,0.16)", color: "#fff" }}
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          {eyebrow}
        </motion.span>

        <h1 style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.24em" }}>
          {words.map((word, idx) => (
            <span key={`${word}-${idx}`} style={{ overflow: "hidden", display: "inline-block" }}>
              <motion.span
                style={{ display: "inline-block" }}
                initial={reduce ? false : { y: "110%", opacity: 0, rotate: 2 }}
                animate={{ y: "0%", opacity: 1, rotate: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.25 + idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
        >
          {text}
        </motion.p>

        <motion.div
          className="actions"
          style={{ justifyContent: "center" }}
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <motion.a
            href={cta.href}
            className="btn"
            whileHover={reduce ? undefined : { scale: 1.04, y: -2 }}
            whileTap={reduce ? undefined : { scale: 0.98 }}
          >
            {cta.label} →
          </motion.a>
          <motion.a
            href={secondaryCta.href}
            className="btn btn-outline"
            style={{ background: "rgba(255,255,255,0.92)", color: "#111118", borderColor: "transparent" }}
            whileHover={reduce ? undefined : { scale: 1.04, y: -2 }}
            whileTap={reduce ? undefined : { scale: 0.98 }}
          >
            {secondaryCta.label}
          </motion.a>
        </motion.div>

        <motion.div
          className="mt-3"
          animate={reduce ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <a
            href="#welcome"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "13.5px",
              fontWeight: 600,
              color: "rgba(255,255,255,0.9)",
            }}
          >
            Explore SRPR ↓
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export function RevealBlock({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
