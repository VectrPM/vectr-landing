"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any },
  },
};

function buildAsciiArrow(stemLength: number, railHeadWidth: number, centerHeadWidth: number) {
  const pad = " ".repeat(stemLength);
  const rail = "-".repeat(stemLength);
  const center = "=".repeat(stemLength);

  return [
    `${pad}###`,
    `${pad}######`,
    `${pad}#########`,
    `${pad}############`,
    `${pad}###############`,
    `${rail}${"#".repeat(railHeadWidth)}`,
    `${center}${"#".repeat(centerHeadWidth)}>`,
    `${rail}${"#".repeat(railHeadWidth)}`,
    `${pad}###############`,
    `${pad}############`,
    `${pad}#########`,
    `${pad}######`,
    `${pad}###`,
  ].join("\n");
}

const asciiArrows = {
  long: buildAsciiArrow(60, 18, 20),
  medium: buildAsciiArrow(48, 17, 19),
  short: buildAsciiArrow(36, 16, 18),
} as const;

const asciiArrowPlacements = [
  { id: "top-right-fall", top: "7%", left: "94%", rotation: 138, delay: 0.18, length: "short", fontSize: "clamp(5px,0.4vw,7px)", opacity: 0.14 },
  { id: "top-edge-drop", top: "-2%", left: "78%", rotation: 104, delay: 0.24, length: "short", fontSize: "clamp(5px,0.38vw,7px)", opacity: 0.12 },
  { id: "upper-right-inward", top: "31%", left: "101%", rotation: 158, delay: 0.3, length: "short", fontSize: "clamp(6px,0.46vw,8px)", opacity: 0.17 },
  { id: "center-right-large", top: "47%", left: "102%", rotation: 180, delay: 0.36, length: "medium", fontSize: "clamp(7px,0.64vw,10px)", opacity: 0.2 },
  { id: "lower-right-side", top: "63%", left: "101%", rotation: -162, delay: 0.42, length: "short", fontSize: "clamp(5px,0.44vw,7px)", opacity: 0.16 },
  { id: "bottom-right-steep", top: "104%", left: "87%", rotation: -112, delay: 0.58, length: "long", fontSize: "clamp(7px,0.62vw,9px)", opacity: 0.18 },
  { id: "bottom-right-small", top: "88%", left: "101%", rotation: -154, delay: 0.66, length: "short", fontSize: "clamp(5px,0.42vw,7px)", opacity: 0.16 },
  { id: "bottom-upward", top: "102%", left: "70%", rotation: -86, delay: 0.72, length: "medium", fontSize: "clamp(6px,0.55vw,8px)", opacity: 0.13 },
] as const;

export default function MarketingHero() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${
          isScrolled
            ? "bg-white/80 backdrop-blur-2xl border-[#1A1A1A]/10 h-16"
            : "bg-transparent border-[#1A1A1A]/0 h-20"
        }`}
      >
        <div className="container mx-auto px-6 h-full flex items-center">
          <div className="flex-1 flex justify-start">
            <div className="relative h-full">
              <Link href="/" className="absolute top-1/2 -translate-y-1/2 left-0 group">
                <div className="w-20 h-20 flex items-center justify-center -ml-3">
                  <img
                    src="/Vector-logo.png"
                    alt="Vector Logo"
                    className="w-full h-full object-contain select-none pointer-events-none"
                    draggable="false"
                  />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </motion.nav>

      <header className="relative min-h-screen overflow-hidden">
        <AsciiArrowBloom />
        <div className="container mx-auto px-6 relative z-10 flex min-h-screen items-center pt-24 pb-16">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="w-full max-w-[720px] text-left"
          >
            <motion.h1
              variants={itemVariants}
              className="text-6xl md:text-[5rem] lg:text-[7.5rem] font-serif leading-[0.95] tracking-tighter mb-8 max-w-[760px] opacity-0 will-change-transform"
            >
              Put your product on{" "}
              <span className="italic text-indigo-600/90 relative inline-block ml-1">
                autopilot.
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1.0, duration: 1.5, ease: "easeInOut" }}
                  className="absolute bottom-[0.1em] left-0 right-0 h-[0.1em] bg-indigo-200/50 -z-10 origin-left"
                />
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-[#1A1A1A]/60 font-medium leading-relaxed max-w-2xl opacity-0 will-change-transform"
            >
              Vectr runs self-driving agents that do the groundwork of product management, from
              synthesis to specs to prioritization, around the clock.
            </motion.p>
          </motion.div>
        </div>
      </header>
    </>
  );
}

function AsciiArrowBloom() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden lg:block"
    >
      <div className="absolute inset-0">
        {asciiArrowPlacements.map((arrow) => (
          <div
            key={arrow.id}
            className="absolute h-px w-px origin-left"
            style={{
              top: arrow.top,
              left: arrow.left,
              transform: `rotate(${arrow.rotation}deg)`,
            }}
          >
            <motion.pre
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: arrow.opacity, scaleX: 1 }}
              transition={{
                delay: arrow.delay,
                duration: 1.4,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="origin-left select-none whitespace-pre font-mono font-black leading-[0.58] tracking-[-0.02em] text-[#1A1A1A]"
              style={{ fontSize: arrow.fontSize }}
            >
              {asciiArrows[arrow.length]}
            </motion.pre>
          </div>
        ))}
      </div>
    </div>
  );
}
