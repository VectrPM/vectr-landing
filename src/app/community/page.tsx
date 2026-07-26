import Link from "next/link";
import { Users, MessageSquare, BookOpen, ExternalLink } from "lucide-react";
import { LOGIN_URL, SIGNUP_URL } from "@/lib/site";

const FONT = `"Galaxie Copernicus", Georgia, "Times New Roman", serif`;

export default function CommunityPage() {
    return (
        <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A]">
            <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
                <Link href="/" className="text-lg font-medium tracking-tight" style={{ fontFamily: FONT }}>
                    Vectr
                </Link>
                <div className="flex items-center gap-6">
                    <Link href="/about" className="text-sm text-[#1A1A1A]/60 hover:text-[#1A1A1A] transition-colors">About</Link>
                    <Link href={LOGIN_URL} className="text-sm text-indigo-600 font-medium hover:text-indigo-700 transition-colors">Sign In</Link>
                </div>
            </nav>

            <div className="max-w-4xl mx-auto px-8 pt-20 pb-32">
                <h1
                    className="text-5xl md:text-6xl tracking-tight mb-6 font-light"
                    style={{ fontFamily: FONT }}
                >
                    Join the community
                </h1>
                <p className="text-lg text-[#1A1A1A]/50 max-w-xl leading-relaxed mb-16" style={{ fontFamily: FONT }}>
                    Connect with product managers who are shaping how teams build software with AI.
                </p>

                <div className="grid md:grid-cols-2 gap-6 mb-20">
                    <CommunityCard
                        icon={<MessageSquare className="w-5 h-5 text-indigo-600" />}
                        iconBg="bg-indigo-50"
                        title="Discord"
                        description="Chat with other PMs, share workflows, get help from the team, and see what's coming next."
                        linkText="Join Discord"
                        href="https://discord.gg/vectr"
                    />
                    <CommunityCard
                        icon={<Users className="w-5 h-5 text-purple-600" />}
                        iconBg="bg-purple-50"
                        title="LinkedIn"
                        description="Follow us for product updates, PM frameworks, and behind-the-scenes on how Vectr is built."
                        linkText="Follow on LinkedIn"
                        href="https://linkedin.com/company/vectr"
                    />
                    <CommunityCard
                        icon={<BookOpen className="w-5 h-5 text-emerald-600" />}
                        iconBg="bg-emerald-50"
                        title="Blog"
                        description="Deep dives into product strategy, AI-assisted workflows, and lessons from the best PMs."
                        linkText="Read the blog"
                        href="/documentation"
                    />
                    <CommunityCard
                        icon={<ExternalLink className="w-5 h-5 text-amber-600" />}
                        iconBg="bg-amber-50"
                        title="Feature Requests"
                        description="Vote on what we build next. Every shipped feature was once a community request."
                        linkText="Submit an idea"
                        href="/contact"
                    />
                </div>

                <div className="border border-[#1A1A1A]/06 rounded-2xl p-10 bg-white text-center">
                    <h2 className="text-2xl font-light tracking-tight mb-3" style={{ fontFamily: FONT }}>
                        Built with PMs, for PMs
                    </h2>
                    <p className="text-[15px] text-[#1A1A1A]/50 max-w-md mx-auto mb-6">
                        Our roadmap is shaped by the people who use Vectr every day. Your feedback directly influences what we build.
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

function CommunityCard({
    icon,
    iconBg,
    title,
    description,
    linkText,
    href,
}: {
    icon: React.ReactNode;
    iconBg: string;
    title: string;
    description: string;
    linkText: string;
    href: string;
}) {
    return (
        <div className="border border-[#1A1A1A]/06 rounded-2xl p-7 bg-white flex flex-col">
            <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center mb-5`}>
                {icon}
            </div>
            <h3 className="text-[15px] font-semibold mb-2" style={{ fontFamily: FONT }}>{title}</h3>
            <p className="text-[14px] text-[#1A1A1A]/50 leading-relaxed flex-1 mb-4">{description}</p>
            <Link
                href={href}
                className="text-[13px] text-indigo-600 font-medium hover:text-indigo-700 transition-colors inline-flex items-center gap-1.5"
            >
                {linkText}
                <ExternalLink className="w-3 h-3" />
            </Link>
        </div>
    );
}
