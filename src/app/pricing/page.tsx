import Link from "next/link";
import { Check } from "lucide-react";
import { LOGIN_URL, SIGNUP_URL } from "@/lib/site";

const FONT = `"Galaxie Copernicus", Georgia, "Times New Roman", serif`;

const plans = [
    {
        name: "Basic",
        price: "$0",
        period: "forever",
        description: "For individual PMs exploring AI-assisted product work.",
        features: [
            "250 AI requests / month",
            "GPT-4o model access",
            "Unlimited documents",
            "PDF & DOCX upload",
            "Document export",
            "Personal workspace",
        ],
        cta: "Get Started",
        highlight: false,
    },
    {
        name: "Team",
        price: "$29",
        period: "per user / month",
        description: "For product teams collaborating on strategy and specs.",
        features: [
            "2,500 AI requests / month",
            "GPT-5.2 model access",
            "Everything in Basic",
            "Shared teamspaces",
            "Real-time collaboration",
            "Cross-workspace search",
            "Negotiation mode",
            "Knowledge graph",
        ],
        cta: "Start Free Trial",
        highlight: true,
    },
    {
        name: "Enterprise",
        price: "Custom",
        period: "annual billing",
        description: "For organizations with advanced security and scale needs.",
        features: [
            "Unlimited AI requests",
            "GPT-5.4 model access",
            "Everything in Team",
            "SSO & SAML",
            "Dedicated support",
            "Custom integrations",
            "Data residency options",
            "Audit logs",
        ],
        cta: "Contact Sales",
        highlight: false,
    },
];

export default function PricingPage() {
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

            {/* Hero */}
            <div className="max-w-5xl mx-auto px-8 pt-16 pb-20 text-center">
                <h1
                    className="text-5xl md:text-6xl tracking-tight mb-6 font-light"
                    style={{ fontFamily: FONT }}
                >
                    Simple pricing,{" "}
                    <span className="italic opacity-80">powerful tooling</span>
                </h1>
                <p className="text-lg md:text-xl text-[#1A1A1A]/50 max-w-2xl mx-auto leading-relaxed" style={{ fontFamily: FONT }}>
                    Start free. Upgrade when your team needs collaboration and advanced AI models.
                </p>
            </div>

            {/* Pricing cards */}
            <div className="max-w-6xl mx-auto px-8 pb-32">
                <div className="grid md:grid-cols-3 gap-6">
                    {plans.map((plan) => (
                        <div
                            key={plan.name}
                            className={`relative rounded-2xl border p-8 flex flex-col ${
                                plan.highlight
                                    ? "border-indigo-200 bg-white shadow-xl shadow-indigo-500/05 ring-1 ring-indigo-100"
                                    : "border-[#1A1A1A]/08 bg-white"
                            }`}
                        >
                            {plan.highlight && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-indigo-600 text-white text-[11px] font-bold uppercase tracking-wider">
                                    Most Popular
                                </div>
                            )}
                            <div className="mb-6">
                                <h3 className="text-lg font-semibold mb-1" style={{ fontFamily: FONT }}>
                                    {plan.name}
                                </h3>
                                <p className="text-[13px] text-[#1A1A1A]/40 leading-relaxed">
                                    {plan.description}
                                </p>
                            </div>
                            <div className="mb-6">
                                <span className="text-4xl font-bold tracking-tight" style={{ fontFamily: FONT }}>
                                    {plan.price}
                                </span>
                                <span className="text-[13px] text-[#1A1A1A]/40 ml-2">{plan.period}</span>
                            </div>
                            <ul className="space-y-3 mb-8 flex-1">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex items-start gap-3">
                                        <Check className="w-4 h-4 text-indigo-500 flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                                        <span className="text-[13px] text-[#1A1A1A]/70">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                            <Link
                                href={plan.name === "Enterprise" ? "/contact" : SIGNUP_URL}
                                className={`block w-full text-center py-3 rounded-xl text-[14px] font-medium transition-all ${
                                    plan.highlight
                                        ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm"
                                        : "bg-[#1A1A1A]/05 text-[#1A1A1A]/70 hover:bg-[#1A1A1A]/10"
                                }`}
                            >
                                {plan.cta}
                            </Link>
                        </div>
                    ))}
                </div>
            </div>

            {/* FAQ section */}
            <div className="max-w-3xl mx-auto px-8 pb-32">
                <h2 className="text-3xl font-light tracking-tight mb-12 text-center" style={{ fontFamily: FONT }}>
                    Frequently asked questions
                </h2>
                <div className="space-y-8">
                    <FaqItem
                        question="Can I switch plans at any time?"
                        answer="Yes. Upgrade or downgrade at any point. Changes take effect immediately and billing is prorated."
                    />
                    <FaqItem
                        question="What happens when I hit my monthly request limit?"
                        answer="You'll receive a message in the chat letting you know. Your documents and workspace remain fully accessible — only AI requests are paused until the next billing cycle."
                    />
                    <FaqItem
                        question="What's included in a 'request'?"
                        answer="Each message you send to Vectr's AI counts as one request, whether it's a chat question, a document compose, or a negotiation analysis."
                    />
                    <FaqItem
                        question="Do you offer discounts for startups or nonprofits?"
                        answer="Yes. Contact us at hello@vectr.so and we'll work out something that fits."
                    />
                </div>
            </div>
        </div>
    );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
    return (
        <div className="border-b border-[#1A1A1A]/06 pb-6">
            <h3 className="text-[15px] font-medium text-[#1A1A1A]/80 mb-2" style={{ fontFamily: FONT }}>
                {question}
            </h3>
            <p className="text-[14px] text-[#1A1A1A]/50 leading-relaxed">
                {answer}
            </p>
        </div>
    );
}
