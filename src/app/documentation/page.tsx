import Link from "next/link";
import { Keyboard, Sparkles, FileText, FolderOpen, Users, Zap, ArrowRight } from "lucide-react";
import { LOGIN_URL, SIGNUP_URL } from "@/lib/site";

const FONT = `"Galaxie Copernicus", Georgia, "Times New Roman", serif`;

export default function DocumentationPage() {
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
                    Documentation
                </h1>
                <p className="text-lg text-[#1A1A1A]/50 max-w-xl leading-relaxed mb-20" style={{ fontFamily: FONT }}>
                    Everything you need to get started with Vectr and build better products.
                </p>

                {/* Getting Started */}
                <section className="mb-20">
                    <h2 className="text-2xl font-light tracking-tight mb-8" style={{ fontFamily: FONT }}>
                        Getting Started
                    </h2>
                    <div className="space-y-4">
                        <Step
                            number="1"
                            title="Create your workspace"
                            description="After signing in, create a workspace for your team. Each workspace is an isolated environment with its own documents, folders, and AI context."
                        />
                        <Step
                            number="2"
                            title="Write your first document"
                            description="Click the + button or press ⌘ N to create a new document. Use our PM templates to get started quickly, or begin with a blank page."
                        />
                        <Step
                            number="3"
                            title="Use the AI agent"
                            description="Press ⌘ / to open the AI agent. Ask it to help draft PRDs, analyze competitive positioning, or structure your thinking on any product problem."
                        />
                        <Step
                            number="4"
                            title="Invite your team"
                            description="Share your workspace with colleagues. Real-time sync keeps everyone on the same page, and workspace-level AI context means the agent understands your product."
                        />
                    </div>
                </section>

                {/* Features */}
                <section className="mb-20">
                    <h2 className="text-2xl font-light tracking-tight mb-8" style={{ fontFamily: FONT }}>
                        Core Features
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        <FeatureCard
                            icon={<FileText className="w-5 h-5 text-indigo-600" />}
                            iconBg="bg-indigo-50"
                            title="Rich Document Editor"
                            description="A paginated editor built for long-form product thinking. Supports headings, lists, tables, code blocks, and inline formatting."
                        />
                        <FeatureCard
                            icon={<Sparkles className="w-5 h-5 text-purple-600" />}
                            iconBg="bg-purple-50"
                            title="AI Agent"
                            description="A context-aware AI assistant trained on your workspace. It understands your product, your docs, and your team's decisions."
                        />
                        <FeatureCard
                            icon={<FolderOpen className="w-5 h-5 text-emerald-600" />}
                            iconBg="bg-emerald-50"
                            title="Folders & Organization"
                            description="Organize documents into folders. Drag and drop to rearrange. Rename inline. Nest documents within folders for project-level grouping."
                        />
                        <FeatureCard
                            icon={<Users className="w-5 h-5 text-amber-600" />}
                            iconBg="bg-amber-50"
                            title="Shared Workspaces"
                            description="Collaborate in real-time with your team. Changes sync instantly. Each workspace member has their own AI context window."
                        />
                        <FeatureCard
                            icon={<Zap className="w-5 h-5 text-rose-600" />}
                            iconBg="bg-rose-50"
                            title="Templates"
                            description="Start from pre-built PM templates: PRDs, meeting notes, sprint retros, stakeholder briefs, and feature specs."
                        />
                        <FeatureCard
                            icon={<Keyboard className="w-5 h-5 text-sky-600" />}
                            iconBg="bg-sky-50"
                            title="Keyboard-First"
                            description="Every action has a shortcut. Navigate, create, search, and toggle panels without touching the mouse."
                        />
                    </div>
                </section>

                {/* Keyboard Shortcuts */}
                <section className="mb-20">
                    <h2 className="text-2xl font-light tracking-tight mb-8" style={{ fontFamily: FONT }}>
                        Keyboard Shortcuts
                    </h2>
                    <div className="border border-[#1A1A1A]/06 rounded-2xl bg-white overflow-hidden">
                        <div className="divide-y divide-[#1A1A1A]/04">
                            <ShortcutRow keys="⌘ S" label="Save document" />
                            <ShortcutRow keys="⌘ N" label="New document" />
                            <ShortcutRow keys="⌘ K" label="Search documents" />
                            <ShortcutRow keys="⌘ U" label="Upload file" />
                            <ShortcutRow keys="⌘ /" label="Toggle AI agent" />
                            <ShortcutRow keys="⌘ \" label="Toggle sidebar" />
                        </div>
                    </div>
                    <p className="mt-4 text-[13px] text-[#1A1A1A]/40">
                        On Windows and Linux, use Ctrl instead of ⌘.
                    </p>
                </section>

                {/* Export */}
                <section className="mb-20">
                    <h2 className="text-2xl font-light tracking-tight mb-8" style={{ fontFamily: FONT }}>
                        Exporting Documents
                    </h2>
                    <div className="border border-[#1A1A1A]/06 rounded-2xl p-8 bg-white">
                        <p className="text-[15px] text-[#1A1A1A]/70 leading-relaxed mb-4">
                            Export any document or selection of documents from Settings. Supported formats:
                        </p>
                        <ul className="space-y-3 text-[14px] text-[#1A1A1A]/60">
                            <li className="flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-indigo-400" />
                                <span><strong className="text-[#1A1A1A]/80">DOCX</strong> — Microsoft Word format, preserves formatting and headings</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-indigo-400" />
                                <span><strong className="text-[#1A1A1A]/80">PDF</strong> — Print-ready, rendered server-side with full styling</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-indigo-400" />
                                <span><strong className="text-[#1A1A1A]/80">ZIP</strong> — Bulk export multiple documents in a single archive</span>
                            </li>
                        </ul>
                    </div>
                </section>

                {/* CTA */}
                <div className="border border-[#1A1A1A]/06 rounded-2xl p-10 bg-white text-center">
                    <h2 className="text-2xl font-light tracking-tight mb-3" style={{ fontFamily: FONT }}>
                        Ready to get started?
                    </h2>
                    <p className="text-[15px] text-[#1A1A1A]/50 max-w-md mx-auto mb-6">
                        Join product managers who are already building better products with Vectr.
                    </p>
                    <Link
                        href={SIGNUP_URL}
                        className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-indigo-600 text-white text-[14px] font-medium hover:bg-indigo-700 transition-colors shadow-sm"
                    >
                        Get Started Free
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </div>
    );
}

function Step({ number, title, description }: { number: string; title: string; description: string }) {
    return (
        <div className="flex gap-5 p-6 border border-[#1A1A1A]/06 rounded-2xl bg-white">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center">
                <span className="text-[13px] font-bold text-indigo-600">{number}</span>
            </div>
            <div>
                <h3 className="text-[15px] font-semibold mb-1" style={{ fontFamily: `"Galaxie Copernicus", Georgia, "Times New Roman", serif` }}>{title}</h3>
                <p className="text-[14px] text-[#1A1A1A]/50 leading-relaxed">{description}</p>
            </div>
        </div>
    );
}

function FeatureCard({
    icon,
    iconBg,
    title,
    description,
}: {
    icon: React.ReactNode;
    iconBg: string;
    title: string;
    description: string;
}) {
    return (
        <div className="border border-[#1A1A1A]/06 rounded-2xl p-7 bg-white">
            <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center mb-5`}>
                {icon}
            </div>
            <h3 className="text-[15px] font-semibold mb-2" style={{ fontFamily: `"Galaxie Copernicus", Georgia, "Times New Roman", serif` }}>{title}</h3>
            <p className="text-[14px] text-[#1A1A1A]/50 leading-relaxed">{description}</p>
        </div>
    );
}

function ShortcutRow({ keys, label }: { keys: string; label: string }) {
    return (
        <div className="flex items-center justify-between px-6 py-4">
            <span className="text-[14px] text-[#1A1A1A]/70">{label}</span>
            <kbd className="px-3 py-1.5 rounded-lg bg-[#FAF9F7] border border-[#1A1A1A]/08 text-[13px] font-mono text-[#1A1A1A]/60">
                {keys}
            </kbd>
        </div>
    );
}
