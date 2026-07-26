import Link from "next/link";
import { LOGIN_URL, SIGNUP_URL } from "@/lib/site";

const FONT = `"Galaxie Copernicus", Georgia, "Times New Roman", serif`;

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A]">
            {/* Header */}
            <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
                <Link href="/" className="text-lg font-medium tracking-tight" style={{ fontFamily: FONT }}>
                    Vectr
                </Link>
                <div className="flex items-center gap-6">
                    <Link href="/pricing" className="text-sm text-[#1A1A1A]/60 hover:text-[#1A1A1A] transition-colors">Pricing</Link>
                    <Link href={LOGIN_URL} className="text-sm text-indigo-600 font-medium hover:text-indigo-700 transition-colors">Sign In</Link>
                </div>
            </nav>

            {/* Hero */}
            <div className="max-w-4xl mx-auto px-8 pt-20 pb-16">
                <h1
                    className="text-5xl md:text-6xl tracking-tight mb-8 font-light leading-[1.1]"
                    style={{ fontFamily: FONT }}
                >
                    The intelligence layer{" "}
                    <span className="italic opacity-80">for product teams</span>
                </h1>
                <p className="text-xl text-[#1A1A1A]/50 max-w-2xl leading-relaxed" style={{ fontFamily: FONT }}>
                    Vectr is the first AI-native workspace designed for the intellectual complexity of product management.
                </p>
            </div>

            {/* Story */}
            <div className="max-w-3xl mx-auto px-8 pb-20">
                <div className="space-y-8 text-[16px] text-[#1A1A1A]/70 leading-[1.8]" style={{ fontFamily: FONT }}>
                    <p>
                        Product managers are the connective tissue of every organization. They synthesize
                        customer feedback, engineering constraints, business goals, and market dynamics into
                        coherent strategy — then translate that strategy into executable specs.
                    </p>
                    <p>
                        Yet the tools available to PMs haven&apos;t kept up. Documents live in one tool, customer
                        insights in another, roadmaps in a third, and none of them talk to each other
                        intelligently. PMs spend more time context-switching than thinking.
                    </p>
                    <p>
                        We built Vectr to change that. A single workspace where documents, AI, and
                        cross-document intelligence work together — where you can upload customer feedback,
                        ask questions across all your artifacts, compose specs that reference real data,
                        and simulate tradeoff decisions before committing resources.
                    </p>
                </div>
            </div>

            {/* Principles */}
            <div className="max-w-4xl mx-auto px-8 pb-32">
                <h2 className="text-3xl font-light tracking-tight mb-12" style={{ fontFamily: FONT }}>
                    What we believe
                </h2>
                <div className="grid md:grid-cols-2 gap-x-16 gap-y-10">
                    <Principle
                        title="Intelligence over automation"
                        body="AI should amplify your thinking, not replace it. Vectr retrieves, synthesizes, and proposes — you decide."
                    />
                    <Principle
                        title="Context is everything"
                        body="Every document, chat, and insight enriches a shared knowledge layer that makes Vectr smarter the more you use it."
                    />
                    <Principle
                        title="Crafted, not cluttered"
                        body="We obsess over the details — typography, interaction, layout — because PMs deserve tools as thoughtful as the products they build."
                    />
                    <Principle
                        title="Teams ship faster together"
                        body="Real-time collaboration, shared workspaces, and negotiation tools keep entire product teams aligned without another status meeting."
                    />
                </div>
            </div>

            {/* CTA */}
            <div className="max-w-4xl mx-auto px-8 pb-32 text-center">
                <div className="border border-[#1A1A1A]/06 rounded-2xl p-12 bg-white">
                    <h2 className="text-3xl font-light tracking-tight mb-4" style={{ fontFamily: FONT }}>
                        Ready to try it?
                    </h2>
                    <p className="text-[15px] text-[#1A1A1A]/50 mb-8 max-w-md mx-auto">
                        Join product teams who are shipping faster with Vectr.
                    </p>
                    <Link
                        href={SIGNUP_URL}
                        className="inline-block px-8 py-3 rounded-xl bg-indigo-600 text-white text-[14px] font-medium hover:bg-indigo-700 transition-colors shadow-sm"
                    >
                        Get Started Free
                    </Link>
                </div>
            </div>
        </div>
    );
}

function Principle({ title, body }: { title: string; body: string }) {
    return (
        <div>
            <h3 className="text-[15px] font-semibold text-[#1A1A1A]/80 mb-2" style={{ fontFamily: `"Galaxie Copernicus", Georgia, serif` }}>
                {title}
            </h3>
            <p className="text-[14px] text-[#1A1A1A]/50 leading-relaxed">
                {body}
            </p>
        </div>
    );
}
