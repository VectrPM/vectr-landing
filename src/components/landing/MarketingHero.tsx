"use client";

import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import SlideInButton from "@/components/SlideInButton";
import { captureClientEvent } from "@/lib/analytics-client";
import { LOGIN_URL, REQUEST_ACCESS_URL } from "@/lib/site";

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
  tiny: buildAsciiArrow(16, 14, 16),
} as const;

const asciiArrowPlacements = [
  { id: "top-right-fall", top: "7%", left: "94%", rotation: 138, delay: 0.18, length: "short", fontSize: "clamp(5px,0.4vw,7px)", opacity: 0.14 },
  { id: "top-edge-drop", top: "-2%", left: "78%", rotation: 104, delay: 0.24, length: "short", fontSize: "clamp(5px,0.38vw,7px)", opacity: 0.12 },
  { id: "upper-right-inward", top: "31%", left: "101%", rotation: 158, delay: 0.3, length: "short", fontSize: "clamp(6px,0.46vw,8px)", opacity: 0.17 },
  { id: "center-right-large", top: "47%", left: "102%", rotation: 180, delay: 0.36, length: "medium", fontSize: "clamp(7px,0.64vw,10px)", opacity: 0.2 },
  { id: "lower-right-side", top: "63%", left: "101%", rotation: -162, delay: 0.42, length: "short", fontSize: "clamp(5px,0.44vw,7px)", opacity: 0.16 },
  { id: "bottom-cta-pointer", top: "104%", left: "13%", rotation: -90, delay: 0.5, length: "tiny", fontSize: "clamp(6px,0.58vw,8px)", opacity: 0.11 },
  { id: "bottom-right-steep", top: "104%", left: "87%", rotation: -112, delay: 0.58, length: "long", fontSize: "clamp(7px,0.62vw,9px)", opacity: 0.18 },
  { id: "bottom-right-small", top: "88%", left: "101%", rotation: -154, delay: 0.66, length: "short", fontSize: "clamp(5px,0.42vw,7px)", opacity: 0.16 },
  { id: "bottom-upward", top: "102%", left: "70%", rotation: -86, delay: 0.72, length: "medium", fontSize: "clamp(6px,0.55vw,8px)", opacity: 0.13 },
] as const;

export default function MarketingHero() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // The app lives on another origin (app.vectr.so), so these are full page loads.
  const handleNavigation = (href: string) => {
    if (pendingNavigation) return;
    captureClientEvent("landing_cta_clicked", {
      destination: href,
      cta_type: href === LOGIN_URL ? "sign_in" : "navigation",
    });
    setPendingNavigation(href);
    window.location.href = href;
  };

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

          <div className="flex-1 flex justify-end items-center gap-4 lg:gap-6">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                type="button"
                size="sm"
                disabled={pendingNavigation !== null}
                onClick={() => handleNavigation(LOGIN_URL)}
                className="bg-[#1A1A1A] text-[#FDFCFB]/90 rounded px-4 lg:px-5 h-9 lg:h-10 hover:bg-black/90 transition-all shadow-sm whitespace-nowrap min-w-[92px]"
              >
                {pendingNavigation === LOGIN_URL ? <Loader2 className="animate-spin" /> : "Sign In"}
              </Button>
            </motion.div>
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
              Figure out{" "}
              <span className="italic text-indigo-600/90 relative inline-block ml-1 mr-4">
                what
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1.0, duration: 1.5, ease: "easeInOut" }}
                  className="absolute bottom-[0.1em] left-0 right-0 h-[0.1em] bg-indigo-200/50 -z-10 origin-left"
                />
              </span>{" "}
              to build.
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-[#1A1A1A]/60 font-medium leading-relaxed max-w-2xl mb-12 opacity-0 will-change-transform"
            >
              Vectr is the first intelligence-native workspace built specifically for the intellectual
              complexity of Product Management.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-start justify-start gap-6"
            >
              <SlideInButton
                variant="large"
                buttonText="Request Access"
                link={REQUEST_ACCESS_URL}
                newTab
                onClick={() => {
                  captureClientEvent("landing_cta_clicked", {
                    destination: REQUEST_ACCESS_URL,
                    cta_type: "request_access",
                  });
                }}
                width="200px"
                defaultBackgroundColor="#1A1A1A"
                hoverBackgroundColor="#111111"
                defaultTextColor="#FDFCFB"
                hoverTextColor="#FDFCFB"
                iconName="ArrowRight"
                fontClass="font-serif font-bold"
              />

              <SlideInButton
                variant="large"
                buttonText="Sign In"
                onClick={() => handleNavigation(LOGIN_URL)}
                isLoading={pendingNavigation === LOGIN_URL}
                width="200px"
                defaultBackgroundColor="transparent"
                hoverBackgroundColor="#1A1A1A"
                defaultTextColor="#1A1A1A"
                hoverTextColor="#FDFCFB"
                borderColor="#1A1A1A"
                iconName="ArrowRight"
                fontClass="font-serif font-bold"
              />
            </motion.div>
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
