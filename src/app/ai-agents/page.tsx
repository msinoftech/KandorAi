import type { Metadata } from "next";
import Script from "next/script";
import { APP_NAME, BASE_URL, contactInfo } from "@/lib/config";
import Image from "next/image";
import CallToAction from "@/components/CallToAction";

export const metadata: Metadata = {
  title: `${APP_NAME} | AI Agents`,
  description:
    "Kandor AI Agents are built to solve the Missing Middle — where automation breaks, talent is scarce, and risk quietly compounds.",
  keywords: ["AI Agents", "Missing Middle", "Automation", "Kandor AI"],
  alternates: {
    canonical: `${BASE_URL}/ai-agents`,
  },
  openGraph: {
    title: `${APP_NAME} | AI Agents`,
    description:
      "Kandor AI Agents are built to solve the Missing Middle — where automation breaks, talent is scarce, and risk quietly compounds.",
    url: `${BASE_URL}/ai-agents`,
    type: "website",
    siteName: `${APP_NAME}`,
    locale: "en_CA",
    images: [
      {
        url: `${BASE_URL}/ai-agents.jpg`,
        width: 1200,
        height: 630,
        alt: "Professional with humanoid robot in an office, collaborating",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: `${APP_NAME}`,
    creator: `${APP_NAME}`,
    title: `${APP_NAME} | AI Agents`,
    description:
      "Kandor AI Agents are built to solve the Missing Middle — where automation breaks, talent is scarce, and risk quietly compounds.",
    images: `${BASE_URL}/ai-agents.jpg`,
  },
};

export default function AIAgentPage() {
  const phone = contactInfo.phone;
  const logoUrl = `${BASE_URL}${contactInfo.logo}`;

  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "url": `${BASE_URL}`,
        "name": `${APP_NAME}`,
        "description":
          "AI-first bookkeeping, fractional CFO, payroll, and tax services for growing businesses.",
        "inLanguage": "en-CA"
      },
      {
        "@type": "WebPage",
        "url": `${BASE_URL}/ai-agents`,
        "name": "AI Agents for the Missing Middle",
        "inLanguage": "en-CA",
        "description":
          "Kandor AI Agents are built to solve the Missing Middle — where automation breaks, talent is scarce, and risk quietly compounds."
      },
      {
        "@type": "Organization",
        "name": `${APP_NAME}`,
        "url": `${BASE_URL}`,
        "logo": logoUrl,
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": phone,
          "contactType": "customer service",
          "areaServed": "Canada",
          "availableLanguage": ["en-CA"]
        }
      },
      {
        "@type": "LocalBusiness",
        "name": `${APP_NAME}`,
        "url": `${BASE_URL}/ai-agents`,
        "telephone": phone,
        "address": {
          "@type": "PostalAddress",
          "addressCountry": "Canada"
        },
        "serviceType": "AI agents for bookkeeping, financial operations, and risk mitigation",
        "areaServed": "Canada"
      }
    ]
  };

  return (
    <div>

      {/* Add Structured Data for AI Agents Page */}
      <Script id="ai-agents-schema" type="application/ld+json" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData, null, 2),}}/>
      
      {/* Hero: Built for the Missing Middle */}
      <section className="relative overflow-hidden flex items-center bg-red-50/80 py-16 md:py-20 lg:py-24">
        {/* Abstract blob shapes */}
        <div className="absolute -top-20 -right-20 h-140 w-140 bg-gradient-to-br from-red-400 to-orange-300 opacity-30 rounded-full"></div>
        <div className="absolute top-0 left-0 w-72 h-72 bg-red-500/20 rounded-full blur-3xl animate-pulse"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 xl:gap-16 items-center">
            {/* Left column - Copy */}
            <div className="relative">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">Built for the Missing Middle— Not Just Enterprises</h1>
              <p className="mt-6 text-base md:text-lg text-gray-600 leading-relaxed">
                Kandor AI Agents are built to solve the Missing Middle — where automation breaks, talent is scarce, and risk quietly compounds.
              </p>
            </div>

            {/* Right column - Image */}
            <div className="relative w-full flex justify-end">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-lg">
                <Image
                  src="/ai-agents.jpg"
                  alt="Professional with humanoid robot in an office, collaborating"
                  width={500}
                  height={500}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {/* Block 1: Image left, Text right */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="order-1 relative bg-red-50/80 backdrop-blur-xl rounded-2xl overflow-hidden p-10">
                <div className="absolute -top-20 -right-20 h-140 w-140 bg-gradient-to-br from-red-400 to-orange-300 opacity-30 rounded-full" aria-hidden />
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-lg transition duration-300 hover:scale-105 z-10">
                  <Image
                    src="/leveraging-ai-technology.jpg"
                    alt="Simplify your bookkeeping"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
              {/* Text */}
              <div className="space-y-4 order-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">You didn’t outgrow your business.</h2>
            <p className="text-lg font-semibold text-gray-900">You outgrew your financial infrastructure!</p>
            <p className="text-gray-700 leading-relaxed">Between $1M and $10M in revenue, financial complexity grows faster than headcount, software, or automation can handle.</p>
            <ul className="list-disc pl-5 space-y-1 text-gray-700 leading-relaxed">
              <li>Cash-basis accounting breaks</li>
              <li>GAAP becomes mandatory</li>
              <li>Software loses nuance</li>
              <li>Controllers are expensive and scarce</li>
            </ul>
            <p className="font-bold text-gray-900">This is not a bookkeeping problem.</p>
            <p className="text-gray-700 leading-relaxed">It’s an infrastructure gap. The “Missing Middle” is an infrastructure gap, not just a service gap.</p>
              </div>
            </div>

            {/* Block 2: Text left, Image right */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="order-1 lg:order-2 relative bg-red-50/80 backdrop-blur-xl rounded-2xl overflow-hidden p-10">
                <div className="absolute -top-20 -right-20 h-140 w-140 bg-gradient-to-br from-red-400 to-orange-300 opacity-30 rounded-full" aria-hidden />
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-lg transition duration-300 hover:scale-105 z-10">
                  <Image
                    src="/businessman-futuristic-office-with-ai-hologram-interface-robot-assistant.jpg"
                    alt="Expert financial support"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
              {/* Text */}
              <div className="space-y-4 order-2 lg:order-1">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">What Makes Kandor AI Agents Different?</h2>
                <h3 className="text-xl font-semibold text-gray-900">Financial Continuity, Not Bookkeeping</h3>
                <p className="text-gray-700 leading-relaxed">Kandor delivers the <strong>SYSTEM of a firm</strong> with the <strong>NUANCE of a controller.</strong></p>
                <p className="text-gray-700 leading-relaxed"><strong>What makes Kandor different:</strong></p>
                <ul className="list-disc pl-5 space-y-1 text-gray-700 leading-relaxed">
                  <li>Team-based redundancy (no SPOF)</li>
                  <li>Sector-specific accrual logic</li>
                  <li>Active communication</li>
                  <li>Controller-level oversight powered by AI Agents</li>
                </ul>
                <p className="text-gray-700 leading-relaxed">This is <strong>Financial Continuity</strong> — insurance against operational paralysis.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CallToAction
        heading="An Execution Layer for Modern Operations"
        description="We are not selling a cost. We are selling the removal of anxiety. Think of Kandor as an AI-powered operating layer that sits across your workflows."
        buttonText="Talk to KandorAi"
        buttonHref="/"
        imageSrc="/your-CFO-partner.png"
        imageAlt="AI Agent Dashboard"
      />
    </div>
  );
}
