import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const callouts = [
  { at: 0.32, side: "left" as const, title: "Precision Extrusion", desc: "Raw compound is calendared into continuous rubber sheeting under controlled heat and pressure." },
  { at: 0.55, side: "right" as const, title: "Cured & Reinforced", desc: "Each sheet is cured and, where needed, reinforced for the exact grade our customers specify." },
  { at: 0.78, side: "left" as const, title: "Tested to ISO 9001:2015", desc: "Every roll is inspected in our NABL-accredited lab before it ever leaves the factory floor." },
];

function Callout({ at, side, title, desc, progress }: { at: number; side: "left" | "right"; title: string; desc: string; progress: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  const opacity = useTransform(progress, [at - 0.1, at, at + 0.16, at + 0.22], [0, 1, 1, 0]);
  const x = useTransform(progress, [at - 0.1, at], [side === "left" ? -40 : 40, 0]);

  return (
    <motion.div
      style={{ opacity, x }}
      className={`absolute top-1/2 -translate-y-1/2 max-w-xs ${side === "left" ? "left-4 md:left-16 text-left" : "right-4 md:right-16 text-right"}`}
    >
      <div className={`flex items-center gap-2 mb-2 ${side === "right" ? "justify-end" : ""}`}>
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#2A95D8" }} />
        <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#2A95D8" }}>{title}</span>
      </div>
      <p className="text-sm md:text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>{desc}</p>
    </motion.div>
  );
}

export function ScrollFactoryReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  const strandScaleY = useTransform(scrollYProgress, [0, 0.22], [0, 1]);
  const strandOpacity = useTransform(scrollYProgress, [0, 0.05, 0.42, 0.5], [0, 1, 1, 0]);

  const rollScale = useTransform(scrollYProgress, [0.18, 0.5], [0.35, 1]);
  const rollY = useTransform(scrollYProgress, [0.18, 0.5], [-140, 0]);
  const rollRotate = useTransform(scrollYProgress, [0.18, 0.5], [-6, 0]);
  const rollOpacity = useTransform(scrollYProgress, [0.16, 0.26], [0, 1]);

  const glowOpacity = useTransform(scrollYProgress, [0, 0.15], [0, 0.5]);

  const headingOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);
  const headingY = useTransform(scrollYProgress, [0, 0.12], [0, -40]);

  const outroOpacity = useTransform(scrollYProgress, [0.85, 0.95], [0, 1]);
  const outroY = useTransform(scrollYProgress, [0.85, 0.95], [30, 0]);

  const gridY = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <section ref={containerRef} className="relative w-full" style={{ height: "320vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden" style={{ background: "#07090f" }}>
        <motion.div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            y: gridY,
            backgroundImage:
              "linear-gradient(rgba(42,149,216,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(42,149,216,0.35) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full blur-[100px]"
          style={{ opacity: glowOpacity, background: "#1A7FC1" }}
        />

        <motion.div
          className="absolute top-[88px] md:top-24 left-1/2 -translate-x-1/2 text-center px-4"
          style={{ opacity: headingOpacity, y: headingY }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{ background: "rgba(26,127,193,0.12)", color: "#2A95D8", border: "1px solid rgba(26,127,193,0.25)" }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#2A95D8" }} />
            FROM COMPOUND TO FINISHED SHEET
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white max-w-2xl mx-auto">
            30+ Years of Precision Rubber Manufacturing
          </h1>
          <p className="mt-4 text-sm md:text-base" style={{ color: "rgba(255,255,255,0.45)" }}>Scroll to see how it's made</p>
        </motion.div>

        <div className="absolute inset-x-0 top-[290px] md:top-[320px] h-6 flex justify-center">
          <div className="w-40 md:w-56 h-6 rounded-full" style={{ background: "linear-gradient(180deg,#2c3542,#0d1420)", border: "1px solid rgba(255,255,255,0.08)", boxShadow: "0 10px 30px rgba(0,0,0,0.6)" }} />
        </div>

        <motion.div
          className="absolute left-1/2 -translate-x-1/2 top-[314px] md:top-[344px] w-8 md:w-10 rounded-full origin-top"
          style={{
            scaleY: strandScaleY,
            opacity: strandOpacity,
            height: "28vh",
            background: "linear-gradient(180deg,#1c1f24,#0a0a0a)",
            boxShadow: "0 0 30px rgba(0,0,0,0.6)",
          }}
        />

        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ scale: rollScale, y: rollY, rotate: rollRotate, opacity: rollOpacity }}
        >
          <div className="rounded-2xl overflow-hidden shadow-2xl" style={{ boxShadow: "0 40px 90px rgba(0,0,0,0.65)" }}>
            <img
              src="/images/rubber-sheet-roll.png"
              alt="Rubber sheet roll fresh off the production line"
              className="w-[260px] md:w-[420px] h-auto object-cover"
            />
          </div>
        </motion.div>

        {callouts.map((c) => (
          <Callout key={c.title} {...c} progress={scrollYProgress} />
        ))}

        <motion.div
          className="absolute bottom-16 left-1/2 -translate-x-1/2 text-center px-4"
          style={{ opacity: outroOpacity, y: outroY }}
        >
          <p className="text-white text-lg md:text-xl font-semibold max-w-xl">
            Since 1994, engineered for railways, defense, aerospace and nuclear shielding.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
