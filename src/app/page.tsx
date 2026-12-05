import Link from "next/link";
import MarketingHero from "@/components/landing/MarketingHero";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden">
      <MarketingHero />

      <footer className="pt-16 pb-12 bg-[#FAF9F7] text-[#1A1A1A]/90 border-t border-[#1A1A1A]/05">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 lg:gap-8 mb-12">
            <div className="col-span-2">
              <div className="w-44 h-44 flex items-center justify-start mb-4">
                <img
                  src="/Vector-logo.png"
                  alt="Vector Logo"
                  className="w-full h-full object-contain select-none pointer-events-none"
                  draggable="false"
                />
              </div>
              <p className="text-[15px] text-[#1A1A1A]/60 leading-relaxed max-w-[240px] font-light">
                Self-driving product agents, powered by an intelligence-native workspace.
              </p>
            </div>

            <div>
              <h4 className="text-[12px] font-bold text-[#1A1A1A]/60 mb-6 uppercase tracking-widest">
                Company
              </h4>
              <nav className="flex flex-col gap-4 text-[14px]">
                <FooterLink href="/careers">Careers</FooterLink>
              </nav>
            </div>
          </div>

          <div className="pt-12 border-t border-[#1A1A1A]/05 flex justify-center items-center">
            <p className="text-[12px] text-[#1A1A1A]/60 font-medium">
              © 2026 Vectr. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="text-[#1A1A1A]/60 hover:text-[#1A1A1A] transition-all duration-300 hover:translate-x-1 inline-block font-medium"
    >
      {children}
    </Link>
  );
}
