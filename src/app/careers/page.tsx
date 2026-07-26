"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, Mail, Globe, Cpu, Linkedin } from "lucide-react";
import SlideInButton from "@/components/SlideInButton";

const FONT_SERIF = `"Galaxie Copernicus", Georgia, "Times New Roman", serif`;

export default function CareersPage() {
    return (
        <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden relative font-sans">

            {/* ═══ ATMOSPHERE GLOWS ═══ */}
            <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/[0.03] rounded-full blur-[120px] pointer-events-none z-0" />
            <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/[0.03] rounded-full blur-[120px] pointer-events-none z-0" />

            <div className="container mx-auto px-6 py-12 relative z-10 flex flex-col items-center min-h-screen">

                {/* Navigation */}
                <motion.nav
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full flex justify-between items-center mb-20"
                >
                    <Link href="/" className="group flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1A1A1A]/40 hover:text-indigo-600 transition-colors">
                        <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                        Back Home
                    </Link>
                    <div className="w-8 h-8 opacity-0">
                        {/* Logo removed from here to clean up nav as requested */}
                    </div>
                </motion.nav>

                {/* Hero Section */}
                <div className="max-w-4xl w-full text-center mt-15 mb-45">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="inline-block mb-10"
                    >

                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="text-6xl md:text-8xl leading-[1] tracking-tighter mb-10"
                        style={{ fontFamily: FONT_SERIF }}
                    >
                        Building the <br />
                        <span className="italic font-light text-indigo-600/90">Future of Thought.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="text-xl md:text-2xl text-[#1A1A1A]/50 max-w-2xl mx-auto leading-relaxed font-medium mb-12"
                    >
                        Vectr is reimagining the workspace as a living intelligence. Interested? Keep reading.
                    </motion.p>
                </div>

                {/* Hiring Status Card */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full max-w-5xl bg-white rounded-[3rem] border border-[#1A1A1A]/05 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.05)] p-12 md:p-20 text-center relative overflow-hidden mb-32"
                >
                    <div className="w-25 h-20 mx-auto mb-12 opacity-[.60]">
                        <img src="/Vector-logo.png" alt="Vector Logo" className="w-full h-full object-contain select-none pointer-events-none" draggable="false" />
                    </div>

                    <h2 className="text-3xl md:text-4xl font-serif mb-8 tracking-tight max-w-2xl mx-auto leading-tight">
                        Our core team is currently complete, but we always have space for exceptional thinkers.
                    </h2>

                    <div className="space-y-6 mb-12">

                        <p className="text-[#1A1A1A]/40 text-sm font-medium leading-relaxed max-w-md mx-auto border-t border-[#1A1A1A]/05 pt-6">
                            If you think you belong here, prove it to us. <br></br>
                            Connect directly with our founders on LinkedIn.
                        </p>
                    </div>


                    <div className="flex flex-col items-center gap-6 mt-12">
                        <div className="h-px w-12 bg-indigo-100 mb-4" />

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full">
                            <SlideInButton
                                buttonText="Connect with Rishi"
                                link="https://www.linkedin.com/in/rishi-thakkar1/"
                                newTab={true}
                                iconName="ExternalLink"
                                variant="large"
                                defaultBackgroundColor="#1A1A1A"
                                hoverBackgroundColor="#0077B5"
                                defaultTextColor="#FDFCFB"
                                hoverTextColor="#FDFCFB"
                                fontClass="font-serif italic"
                            />

                            <SlideInButton
                                buttonText="Connect with Scott"
                                link="https://www.linkedin.com/in/scott-eisenberg2/"
                                newTab={true}
                                iconName="ExternalLink"
                                variant="large"
                                defaultBackgroundColor="#1A1A1A"
                                hoverBackgroundColor="#0077B5"
                                defaultTextColor="#FDFCFB"
                                hoverTextColor="#FDFCFB"
                                borderColor="#1A1A1A"
                                fontClass="font-serif italic"
                            />
                        </div>

                    </div>
                </motion.div>


            </div>
        </div>
    );
}

function Value({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 group"
        >
            <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center mb-6 text-indigo-600 transition-colors duration-500 group-hover:bg-indigo-600 group-hover:text-white">
                {icon}
            </div>
            <h3 className="text-xl font-serif mb-3 tracking-tight">{title}</h3>
            <p className="text-sm text-[#1A1A1A]/50 leading-relaxed font-medium">
                {desc}
            </p>
        </motion.div>
    );
}
