import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const keywords = [
  { at: 0.22, label: "Calendared Sheets" },
  { at: 0.42, label: "Precision Thickness" },
  { at: 0.62, label: "Heat Cured & Reinforced" },
  { at: 0.82, label: "ISO 9001:2015 Tested" },
];

function Keyword({ at, label, progress }: { at: number; label: string; progress: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  const clamp = (n: number) => Math.min(1, Math.max(0, n));
  const opacity = useTransform(progress, [clamp(at - 0.06), clamp(at), clamp(at + 0.14), clamp(at + 0.2)], [0, 1, 1, 0]);
  const y = useTransform(progress, [clamp(at - 0.06), clamp(at)], [16, 0]);

  return (
    <motion.div
      style={{ opacity, y, top: `${14 + (at / 0.9) * 62}%` }}
      className="absolute left-1/2 -translate-x-1/2 w-full flex justify-center px-4"
    >
      <div className="flex items-center gap-2 px-4 py-1.5 rounded-full backdrop-blur-sm"
        style={{ background: "rgba(42,149,216,0.14)", border: "1px solid rgba(42,149,216,0.4)" }}>
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#2A95D8" }} />
        <span className="text-xs md:text-sm font-semibold tracking-wide text-white whitespace-nowrap">{label}</span>
      </div>
    </motion.div>
  );
}

export function ScrollFactoryReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  const glowOpacity = useTransform(scrollYProgress, [0, 0.15], [0, 0.5]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, -200]);

  const headingOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);
  const headingY = useTransform(scrollYProgress, [0, 0.12], [0, -40]);

  const rollerScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.9]);

  const sheetScaleY = useTransform(scrollYProgress, [0.06, 0.88], [0, 1]);
  const sheetScaleX = useTransform(scrollYProgress, [0.06, 0.3], [0.92, 1]);
  const sheetOpacity = useTransform(scrollYProgress, [0.03, 0.1], [0, 1]);

  const sheenY = useTransform(scrollYProgress, [0.1, 0.9], ["-20%", "120%"]);

  const outroOpacity = useTransform(scrollYProgress, [0.88, 0.97], [0, 1]);
  const outroY = useTransform(scrollYProgress, [0.88, 0.97], [24, 0]);

  return (
    <section ref={containerRef} className="relative w-full" style={{ height: "340vh" }}>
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
          className="absolute top-[88px] md:top-24 left-1/2 -translate-x-1/2 text-center px-4 z-10"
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

        {/* Calender machine: rollers + feed roll */}
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 top-[280px] md:top-[310px] flex flex-col items-center"
          style={{ scale: rollerScale }}
        >
          {/* machine housing */}
          <div className="w-52 md:w-72 h-10 rounded-t-xl" style={{ background: "linear-gradient(180deg,#2a3340,#171c24)", border: "1px solid rgba(255,255,255,0.06)" }} />
          {/* two rollers */}
          <div className="flex gap-1.5 -mt-2">
            <div className="w-24 md:w-32 h-9 rounded-full" style={{ background: "linear-gradient(180deg,#4a5568,#1a202c)", boxShadow: "inset 0 -4px 8px rgba(0,0,0,0.5), 0 6px 14px rgba(0,0,0,0.5)" }} />
            <div className="w-24 md:w-32 h-9 rounded-full" style={{ background: "linear-gradient(180deg,#4a5568,#1a202c)", boxShadow: "inset 0 -4px 8px rgba(0,0,0,0.5), 0 6px 14px rgba(0,0,0,0.5)" }} />
          </div>
        </motion.div>

        {/* Unrolling black rubber sheet */}
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 top-[330px] md:top-[360px] w-[220px] md:w-[420px] rounded-b-sm overflow-hidden origin-top"
          style={{
            scaleY: sheetScaleY,
            scaleX: sheetScaleX,
            opacity: sheetOpacity,
            height: "56vh",
            background: "linear-gradient(180deg,#15171a,#050506)",
            boxShadow: "0 30px 70px rgba(0,0,0,0.6)",
          }}
        >
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage: "repeating-linear-gradient(180deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 2px, transparent 2px, transparent 10px)",
            }}
          />
          <motion.div
            className="absolute left-0 right-0 h-24"
            style={{
              top: sheenY,
              background: "linear-gradient(180deg, transparent, rgba(255,255,255,0.08), transparent)",
            }}
          />
          <div className="absolute inset-x-0 top-0 h-4" style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.12), transparent)" }} />

          {keywords.map((k) => (
            <Keyword key={k.label} {...k} progress={scrollYProgress} />
          ))}
        </motion.div>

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
