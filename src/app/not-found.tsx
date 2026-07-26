import Link from "next/link";
import { DASHBOARD_URL } from "@/lib/site";

const FONT = `"Galaxie Copernicus", Georgia, "Times New Roman", serif`;

export default function NotFound() {
    return (
        <div className="min-h-screen bg-[#FDFCFB] flex flex-col items-center justify-center px-8">
            <div className="text-center max-w-md">
                <p className="text-[120px] font-light text-[#1A1A1A]/08 leading-none select-none" style={{ fontFamily: FONT }}>
                    404
                </p>
                <h1 className="text-2xl font-medium text-[#1A1A1A]/80 -mt-6 mb-3" style={{ fontFamily: FONT }}>
                    Page not found
                </h1>
                <p className="text-[15px] text-[#1A1A1A]/40 mb-8 leading-relaxed">
                    The page you&apos;re looking for doesn&apos;t exist or has been moved.
                </p>
                <div className="flex items-center justify-center gap-4">
                    <Link
                        href="/"
                        className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-[13px] font-medium hover:bg-indigo-700 transition-colors"
                    >
                        Back to Home
                    </Link>
                    <Link
                        href={DASHBOARD_URL}
                        className="px-6 py-2.5 rounded-xl border border-[#1A1A1A]/10 text-[#1A1A1A]/60 text-[13px] font-medium hover:bg-[#1A1A1A]/05 transition-colors"
                    >
                        Go to Dashboard
                    </Link>
                </div>
            </div>
        </div>
    );
}
