import Link from "next/link";
import { Mail, MessageSquare } from "lucide-react";
import { LOGIN_URL } from "@/lib/site";

const FONT = `"Galaxie Copernicus", Georgia, "Times New Roman", serif`;

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A]">
            {/* Header */}
            <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
                <Link href="/" className="text-lg font-medium tracking-tight" style={{ fontFamily: FONT }}>
                    Vectr
                </Link>
                <div className="flex items-center gap-6">
                    <Link href="/about" className="text-sm text-[#1A1A1A]/60 hover:text-[#1A1A1A] transition-colors">About</Link>
                    <Link href={LOGIN_URL} className="text-sm text-indigo-600 font-medium hover:text-indigo-700 transition-colors">Sign In</Link>
                </div>
            </nav>

            <div className="max-w-3xl mx-auto px-8 pt-20 pb-32">
                <h1
                    className="text-5xl md:text-6xl tracking-tight mb-6 font-light"
                    style={{ fontFamily: FONT }}
                >
                    Get in touch
                </h1>
                <p className="text-lg text-[#1A1A1A]/50 max-w-xl leading-relaxed mb-16" style={{ fontFamily: FONT }}>
                    Whether you have a question about features, pricing, or anything else — we&apos;re here to help.
                </p>

                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    <div className="border border-[#1A1A1A]/06 rounded-2xl p-8 bg-white">
                        <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center mb-5">
                            <Mail className="w-5 h-5 text-indigo-600" />
                        </div>
                        <h3 className="text-[15px] font-semibold mb-2" style={{ fontFamily: FONT }}>Email us</h3>
                        <p className="text-[14px] text-[#1A1A1A]/50 mb-4">For general inquiries and support.</p>
                        <a href="mailto:hello@vectr.so" className="text-[14px] text-indigo-600 font-medium hover:text-indigo-700 transition-colors">
                            hello@vectr.so
                        </a>
                    </div>
                    <div className="border border-[#1A1A1A]/06 rounded-2xl p-8 bg-white">
                        <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center mb-5">
                            <MessageSquare className="w-5 h-5 text-emerald-600" />
                        </div>
                        <h3 className="text-[15px] font-semibold mb-2" style={{ fontFamily: FONT }}>Enterprise sales</h3>
                        <p className="text-[14px] text-[#1A1A1A]/50 mb-4">Need custom pricing or integrations?</p>
                        <a href="mailto:sales@vectr.so" className="text-[14px] text-indigo-600 font-medium hover:text-indigo-700 transition-colors">
                            sales@vectr.so
                        </a>
                    </div>
                </div>

                {/* Contact form */}
                <div className="border border-[#1A1A1A]/06 rounded-2xl p-8 bg-white">
                    <h2 className="text-xl font-medium mb-6" style={{ fontFamily: FONT }}>
                        Send us a message
                    </h2>
                    <form className="space-y-5">
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[12px] font-bold text-[#1A1A1A]/40 uppercase tracking-wider mb-2">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 rounded-xl border border-[#1A1A1A]/08 bg-[#FAF9F7]/50 text-[14px] focus:outline-none focus:border-indigo-300 transition-colors"
                                    placeholder="Your name"
                                />
                            </div>
                            <div>
                                <label className="block text-[12px] font-bold text-[#1A1A1A]/40 uppercase tracking-wider mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    className="w-full px-4 py-3 rounded-xl border border-[#1A1A1A]/08 bg-[#FAF9F7]/50 text-[14px] focus:outline-none focus:border-indigo-300 transition-colors"
                                    placeholder="you@company.com"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-[12px] font-bold text-[#1A1A1A]/40 uppercase tracking-wider mb-2">
                                Subject
                            </label>
                            <input
                                type="text"
                                className="w-full px-4 py-3 rounded-xl border border-[#1A1A1A]/08 bg-[#FAF9F7]/50 text-[14px] focus:outline-none focus:border-indigo-300 transition-colors"
                                placeholder="How can we help?"
                            />
                        </div>
                        <div>
                            <label className="block text-[12px] font-bold text-[#1A1A1A]/40 uppercase tracking-wider mb-2">
                                Message
                            </label>
                            <textarea
                                rows={5}
                                className="w-full px-4 py-3 rounded-xl border border-[#1A1A1A]/08 bg-[#FAF9F7]/50 text-[14px] focus:outline-none focus:border-indigo-300 transition-colors resize-none"
                                placeholder="Tell us more..."
                            />
                        </div>
                        <button
                            type="submit"
                            className="px-8 py-3 rounded-xl bg-indigo-600 text-white text-[14px] font-medium hover:bg-indigo-700 transition-colors shadow-sm"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
