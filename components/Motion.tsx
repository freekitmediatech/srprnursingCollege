"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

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
    const duration = 1550;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setPhase("zoom"), 140);
        setTimeout(() => setPhase("done"), 660);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  const waveY = 165 - (progress / 100) * 190;

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          className="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <motion.div
            className="preloader-stage"
            animate={phase === "zoom" ? { scale: 2.3, opacity: 0 } : { scale: 1, opacity: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <svg viewBox="0 0 640 180" className="preloader-svg" role="img" aria-label="SRPR">
              <defs>
                <clipPath id="srpr-wordmark-clip">
                  <text
                    x="320"
                    y="144"
                    textAnchor="middle"
                    fontFamily="Manrope, Inter, sans-serif"
                    fontWeight="800"
                    fontSize="152"
                    letterSpacing="-6"
                  >
                    SRPR
                  </text>
                </clipPath>
                <linearGradient id="srpr-liquid-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="70%" stopColor="#F8F7F4" />
                  <stop offset="100%" stopColor="#108F8A" />
                </linearGradient>
              </defs>

              <text
                x="320"
                y="144"
                textAnchor="middle"
                fontFamily="Manrope, Inter, sans-serif"
                fontWeight="800"
                fontSize="152"
                letterSpacing="-6"
                fill="rgba(242, 241, 236, 0.14)"
              >
                SRPR
              </text>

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
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Magnetic({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (reduce || !el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * 0.22;
      const y = (e.clientY - (r.top + r.height / 2)) * 0.22;
      gsap.to(el, { x, y, duration: 0.3, ease: "power2.out" });
    };

    const onLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1, 0.5)" });
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [reduce]);

  return (
    <div ref={ref} style={{ display: "inline-block" }}>
      {children}
    </div>
  );
}
