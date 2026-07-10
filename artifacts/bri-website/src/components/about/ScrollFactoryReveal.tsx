import { useRef } from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

const tags = [
  { at: 0.32, pos: "top-[18%] left-[8%] md:left-[12%]", label: "Precision Calendared" },
  { at: 0.48, pos: "top-[30%] right-[8%] md:right-[14%]", label: "30+ Years Trusted" },
  { at: 0.64, pos: "bottom-[30%] left-[10%] md:left-[16%]", label: "NABL-Accredited Testing" },
  { at: 0.8, pos: "bottom-[16%] right-[10%] md:right-[18%]", label: "ISO 9001:2015 Certified" },
];

function Tag({ at, pos, label, progress }: { at: number; pos: string; label: string; progress: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  const clamp = (n: number) => Math.min(1, Math.max(0, n));
  const opacity = useTransform(progress, [clamp(at - 0.06), clamp(at), clamp(at + 0.13), clamp(at + 0.18)], [0, 1, 1, 0]);
  const y = useTransform(progress, [clamp(at - 0.06), clamp(at)], [18, 0]);

  return (
    <motion.div style={{ opacity, y }} className={`absolute ${pos} z-10`}>
      <div className="flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md"
        style={{ background: "rgba(7,9,15,0.55)", border: "1px solid rgba(42,149,216,0.45)" }}>
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#2A95D8" }} />
        <span className="text-xs md:text-sm font-semibold tracking-wide text-white whitespace-nowrap">{label}</span>
      </div>
    </motion.div>
  );
}

export function ScrollFactoryReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  const imgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.4]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.55, 0.7, 0.85]);

  const heroOpacity = useTransform(scrollYProgress, [0, 0.14], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.14], [0, -50]);

  const kickerOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0.4]);

  const outroOpacity = useTransform(scrollYProgress, [0.88, 0.98], [0, 1]);
  const outroY = useTransform(scrollYProgress, [0.88, 0.98], [30, 0]);

  return (
    <section ref={containerRef} className="relative w-full" style={{ height: "380vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden" style={{ background: "#07090f" }}>
        <motion.div className="absolute inset-0" style={{ scale: imgScale, y: imgY }}>
          <img
            src="/images/rubber-hero.png"
            alt="Boron Rubbers India — calendared rubber sheeting fresh off the production line"
            className="w-full h-full object-cover"
          />
        </motion.div>
        <motion.div className="absolute inset-0" style={{ opacity: overlayOpacity, background: "linear-gradient(180deg, rgba(7,9,15,0.75) 0%, rgba(7,9,15,0.35) 38%, rgba(7,9,15,0.55) 70%, rgba(7,9,15,0.92) 100%)" }} />

        {/* Kicker + wordmark accent */}
        <motion.div style={{ opacity: kickerOpacity }} className="absolute top-24 md:top-28 left-1/2 -translate-x-1/2 text-center px-4 z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold"
            style={{ background: "rgba(26,127,193,0.14)", color: "#2A95D8", border: "1px solid rgba(26,127,193,0.3)" }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#2A95D8" }} />
            NABL ACCREDITED · BARC COLLABORATION · ISO 9001:2015
          </div>
        </motion.div>

        {/* Primary hero copy, bottom-left, fades as user starts scrolling */}
        <motion.div style={{ opacity: heroOpacity, y: heroY }} className="absolute bottom-14 md:bottom-20 left-0 right-0 px-6 md:px-16 z-10">
          <p className="text-sm md:text-base font-semibold tracking-widest mb-3" style={{ color: "#2A95D8" }}>THE BORON RUBBERS DIFFERENCE</p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white max-w-3xl leading-[1.05]">
            A new era of rubber manufacturing starts here
          </h1>
          <p className="mt-5 text-base md:text-lg max-w-xl" style={{ color: "rgba(255,255,255,0.65)" }}>
            Since 1994, engineered for India's most demanding industries — from railways and aerospace to nuclear shielding.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            <Link href="/products">
              <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white cursor-pointer transition-transform hover:scale-105"
                style={{ background: "#1A7FC1" }}>
                Explore Products <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
            <Link href="/contact">
              <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white cursor-pointer transition-transform hover:scale-105"
                style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.25)" }}>
                Request Quote
              </span>
            </Link>
          </div>
        </motion.div>

        {tags.map((t) => (
          <Tag key={t.label} {...t} progress={scrollYProgress} />
        ))}

        <motion.div
          className="absolute inset-x-0 bottom-16 flex justify-center px-4 z-10"
          style={{ opacity: outroOpacity, y: outroY }}
        >
          <p className="text-white text-lg md:text-2xl font-semibold text-center max-w-2xl">
            Trusted by India's most demanding industries — for 30 years and counting.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
