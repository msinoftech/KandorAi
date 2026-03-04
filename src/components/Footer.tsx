import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-16">
        {/* Top section - multi-column */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          {/* Column 1: Logo & contact */}
          <div className="lg:col-span-1 flex flex-col space-y-5">
            <Link href="/" className="inline-block">
              <Image src="/kasai-logo-white.png" alt="KAS Logo" width={120} height={32} className="h-12 w-auto object-contain"/>
            </Link>
            <address className="not-italic text-sm text-white/90 leading-relaxed">
              123 demo St, Suite 300,<br />
              Palo Alto, CA 94301
            </address>
            <div className="flex flex-col space-y-3 text-sm text-white/90">
              <a href="tel:+15108586558" className="flex items-center gap-2 hover:text-white transition-colors">
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +1 (510) 858-6558
              </a>
              <a href="mailto:hello@kandor.ai" className="flex items-center gap-2 hover:text-white transition-colors">
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                hello@kandor.ai
              </a>
            </div>
          </div>

          {/* Column 2: Products */}
          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-wide mb-4">Products</h3>
            <ul className="space-y-2 text-sm text-white/90">
              <li>
                <Link href="/ai-bookkeeping" className="flex items-start gap-2 hover:text-white transition-colors">
                  <span className="text-white/70 mt-0.5">•</span>
                  Al Bookkeeping
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-wide mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-white/90">
              <li>
                <Link href="/fractional-cfo-services" className="flex items-start gap-2 hover:text-white transition-colors">
                  <span className="text-white/70 mt-0.5">•</span>
                  Fractional CFO
                </Link>
              </li>
              <li>
                <Link href="/payroll-services" className="flex items-start gap-2 hover:text-white transition-colors">
                  <span className="text-white/70 mt-0.5">•</span>
                  Payroll Services
                </Link>
              </li>
              <li>
                <Link href="/bookkeeping-services" className="flex items-start gap-2 hover:text-white transition-colors">
                  <span className="text-white/70 mt-0.5">•</span>
                  Bookkeeping Services
                </Link>
              </li>
              <li>
                <Link href="/tax-preparation-services" className="flex items-start gap-2 hover:text-white transition-colors">
                  <span className="text-white/70 mt-0.5">•</span>
                  Tax Preparation Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Company */}
          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-wide mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-white/90">
              <li>
                <Link href="/pricing" className="flex items-start gap-2 hover:text-white transition-colors">
                  <span className="text-white/70 mt-0.5">•</span>
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="flex items-start gap-2 hover:text-white transition-colors">
                  <span className="text-white/70 mt-0.5">•</span>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/ai-agents" className="flex items-start gap-2 hover:text-white transition-colors">
                  <span className="text-white/70 mt-0.5">•</span>
                  Ai Agents
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Legal */}
          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-wide mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-white/90">
              <li>
                <Link href="/privacy-policy" className="flex items-start gap-2 hover:text-white transition-colors">
                  <span className="text-white/70 mt-0.5">•</span>
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom section: divider + copyright */}
        <div className="mt-10 md:mt-14 py-4 border-t border-gray-600/60">
          <p className="text-sm text-white/80">
            © KandorAI Inc. All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
