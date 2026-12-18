"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  const wrapRef = useRef<HTMLElement>(null);
  const numRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGSVGElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !wrapRef.current) return;
    const isFine = window.matchMedia("(pointer: fine)").matches;

    const ctx = gsap.context(() => {
      gsap.from(".nf-stagger", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: "power3.out",
      });

      if (ringRef.current) {
        gsap.to(ringRef.current, {
          rotation: 360,
          duration: 36,
          repeat: -1,
          ease: "none",
        });
      }
    }, wrapRef);

    const onMove = (e: MouseEvent) => {
      if (!isFine || !numRef.current || !ringRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 28;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      gsap.to(numRef.current, { x, y, duration: 0.6, ease: "power2.out" });
      gsap.to(ringRef.current, { x: -x * 1.3, y: -y * 1.3, duration: 0.8, ease: "power2.out" });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      ctx.revert();
    };
  }, [reduce]);

  return (
    <section ref={wrapRef} className="notfound-wrap">
      {/* Abstract SRPR-inspired segmented circular ring */}
      <svg
        ref={ringRef}
        viewBox="0 0 200 200"
        className="notfound-ring"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="84" fill="none" stroke="#54236F" strokeWidth="14" strokeDasharray="48 18" />
        <circle cx="100" cy="100" r="56" fill="none" stroke="#108F8A" strokeWidth="10" strokeDasharray="32 14" />
      </svg>

      {/* Subtle floating geometric accent */}
      {!reduce && (
        <motion.div
          aria-hidden="true"
          animate={{ y: [-8, 8, -8] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute",
            right: "12vw",
            top: "22vh",
            width: "14px",
            height: "14px",
            borderRadius: "50%",
            background: "var(--teal)",
            opacity: 0.5,
          }}
        />
      )}

      <div style={{ position: "relative", zIndex: 2, maxWidth: "680px", textAlign: "center" }}>
        <span className="label nf-stagger" style={{ color: "var(--teal)", marginBottom: "18px" }}>
          SRPR Nursing College · Error 404
        </span>

        <div ref={numRef} className="notfound-num nf-stagger">
          404
        </div>

        <h1 className="sub-heading nf-stagger" style={{ marginTop: "18px", marginBottom: "14px" }}>
          Looks like you&apos;ve taken a wrong turn.
        </h1>

        <p className="lead nf-stagger" style={{ margin: "0 auto 32px" }}>
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>

        <div className="actions nf-stagger" style={{ justifyContent: "center" }}>
          <Link className="btn-ed btn-dark" href="/">
            <ArrowLeft size={15} /> Back to Homepage
          </Link>
          <Link
            className="btn-ed"
            style={{ color: "var(--teal)", borderColor: "var(--teal)" }}
            href="/programmes"
          >
            Explore Programmes <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
