import Image from "next/image";
import type { Metadata } from "next";
import Script from "next/script";
import { APP_NAME, BASE_URL, contactInfo } from "@/lib/config";
import FaqSection, { FAQ } from "@/components/FAQ";
import PricingTabs from "@/components/PricingTabs";

export const metadata: Metadata = {
    title: `${APP_NAME} | Pricing`,
    description: "Transparent pricing for AI bookkeeping, fractional CFO, tax, and payroll services. Plans for every stage—from startups to scale-ups. Save time and scale confidently.",
    keywords: ["pricing", "AI bookkeeping pricing", "fractional CFO cost", "payroll services", "tax services", "Kandor AI"],
    alternates: {
        canonical: `${BASE_URL}/pricing`,
    },
    openGraph: {
        title: `${APP_NAME} | Pricing`,
        description: "Transparent pricing for AI bookkeeping, fractional CFO, tax, and payroll. Plans for every stage—save time and scale confidently.",
        url: `${BASE_URL}/pricing`,
        type: "website",
        siteName: APP_NAME,
        locale: "en_CA",
        images: [
            {
                url: `${BASE_URL}/pricing.jpg`,
                width: 1200,
                height: 630,
                alt: "Kandor AI pricing—plans for every stage",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        site: APP_NAME,
        creator: APP_NAME,
        title: `${APP_NAME} | Pricing`,
        description: "Transparent pricing for AI bookkeeping, fractional CFO, tax, and payroll. Plans for every stage.",
        images: `${BASE_URL}/pricing.jpg`,
    },
};

const COMPARISON_COLUMNS = [
    { id: "kandor", label: "Kandor AI", recommended: true },
    { id: "quickbooks", label: "QuickBooks", recommended: false },
    { id: "netsuite", label: "NetSuite", recommended: false },
] as const;

type ComparisonValue = "yes" | "no" | "partial" | "na";

const COMPARISON_ROWS: { feature: string; kandor: ComparisonValue; quickbooks: ComparisonValue; netsuite: ComparisonValue }[] = [
    { feature: "AI-powered bookkeeping", kandor: "yes", quickbooks: "no", netsuite: "no" },
    { feature: "Data consolidation", kandor: "yes", quickbooks: "no", netsuite: "yes" },
    { feature: "Scales with growth", kandor: "yes", quickbooks: "partial", netsuite: "yes" },
    { feature: "Affordable migration", kandor: "yes", quickbooks: "na", netsuite: "no" },
    { feature: "Transparent pricing", kandor: "yes", quickbooks: "yes", netsuite: "no" },
    { feature: "CFO-level insights", kandor: "yes", quickbooks: "no", netsuite: "yes" },
];

function ComparisonCell({ value }: { value: ComparisonValue }) {
    if (value === "yes") {
        return (
            <span className="inline-flex w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-green-500 items-center justify-center text-white flex-shrink-0 justify-self-end" aria-hidden>
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>
            </span>
        );
    }
    if (value === "no") {
        return (
            <span className="inline-flex w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-red-500 items-center justify-center text-white flex-shrink-0 justify-self-end" aria-hidden>
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
            </span>
        );
    }
    if (value === "partial") {
        return (
            <span className="inline-flex w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-amber-400 items-center justify-center text-amber-900 flex-shrink-0 justify-self-end" title="Partial" aria-hidden>
                <span className="text-xs font-bold">~</span>
            </span>
        );
    }
    return <span className="inline-flex rounded-full items-center justify-center flex-shrink-0 justify-self-end">N/A</span>;
}

const AI_BOOKKEEPING_FEATURES = [
    "A dedicated finance team",
    "AI-driven transaction processing",
    "Clean, audit-ready books",
    "Ongoing financial oversight",
    "Secure, compliant infrastructure",
    "Predictable monthly pricing",
  ];

export default function PricingPage() {
    const phone = contactInfo.phone;
    const logoUrl = `${BASE_URL}${contactInfo.logo}`;

    const pricingSchemaData = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebSite",
                "url": BASE_URL,
                "name": APP_NAME,
                "description": "AI-first bookkeeping, fractional CFO, payroll, and tax services for growing businesses.",
                "inLanguage": "en_CA",
            },
            {
                "@type": "WebPage",
                "url": `${BASE_URL}/pricing`,
                "name": "Pricing - Kandor AI",
                "inLanguage": "en_CA",
                "description": "Transparent pricing for AI bookkeeping, fractional CFO, tax, and payroll services. Plans for every stage.",
            },
            {
                "@type": "Organization",
                "name": APP_NAME,
                "url": BASE_URL,
                "logo": logoUrl,
                "contactPoint": {
                    "@type": "ContactPoint",
                    "telephone": phone,
                    "contactType": "customer service",
                    "areaServed": "Canada",
                    "availableLanguage": ["en_CA"],
                },
            },
            {
                "@type": "LocalBusiness",
                "name": APP_NAME,
                "url": `${BASE_URL}/pricing`,
                "telephone": phone,
                "address": {
                    "@type": "PostalAddress",
                    "addressCountry": "Canada",
                },
                "serviceType": "AI bookkeeping, fractional CFO, tax, and payroll pricing",
                "areaServed": "Canada",
            },
        ],
    };

    return (
        <div>
            <Script id="pricing-schema" type="application/ld+json" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingSchemaData) }}/>

            {/* Hero: Built for the Missing Middle */}
            <section className="relative overflow-hidden flex items-center bg-red-50/80 py-16 md:py-20 lg:py-24">
                {/* Abstract blob shapes */}
                <div className="absolute -top-20 -right-20 h-140 w-140 bg-gradient-to-br from-red-400 to-orange-300 opacity-30 rounded-full"></div>
                <div className="absolute top-0 left-0 w-72 h-72 bg-red-500/20 rounded-full blur-3xl animate-pulse"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 xl:gap-16 items-center">
                        {/* Left column - Copy */}
                        <div className="relative z-10">
                            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">Pricing</h1>
                            <p className="mt-6 text-base md:text-md text-gray-600 leading-relaxed">Automate bookkeeping, reconcile accounts, and get CFO-grade insights using Kandor AI. Save time and scale confidently.</p>
                        </div>

                        {/* Right column - Image */}
                        <div className="relative w-full flex justify-end">
                            <div className="relative w-full rounded-3xl overflow-hidden shadow-lg">
                                <Image
                                src="/pricing.jpg"
                                alt="Pricing"
                                width={500}
                                height={500}
                                className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <PricingTabs
                heading="Serving the Financial Missing Middle"
                subheading="Resilience, clarity, and continuity as you scale."
                description="Kandor AI helps companies reclaim 60+ hours a month by simplifying financial operations."
                initialTabId="tab1"
            />

            {/* what you get with every plan */}
            <section className="relative py-16">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    {/* Heading */}
                    <div className="relative">
                        <h2 className="text-3xl md:text-4xl font-bold mb-2">What You Get With Every Plan</h2>
                        <p className="text-gray-600">Every plan includes:</p>
                    </div>

                    {/* Features Grid */}
                    <div className="mt-10">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
                            {AI_BOOKKEEPING_FEATURES.map((feature, index) => (
                            <div
                                key={index}
                                className="group flex items-center gap-4 bg-white rounded-xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg hover:border-red-100 hover:-translate-y-1 transition-all duration-300"
                            >
                                <span className="w-9 h-9 rounded-lg bg-red-100 text-red-700 font-bold text-sm flex items-center justify-center">
                                {index + 1}
                                </span>
                                <div className="text-xl font-bold text-zinc-900">
                                {feature}
                                </div>
                            </div>
                            ))}
                        </div>

                        <p className="text-gray-600 mt-4">No add-on charges for basic necessities.</p>
                    </div>
                </div>
            </section>

            {/* Kandor AI vs Traditional Accounting Tools */}
            <section className="relative py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-8 md:mb-10">
                        <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900">Kandor AI vs Traditional Accounting Tools</h2>
                        <p className="text-zinc-600 mt-2 max-w-2xl">See how Kandor AI compares to leading accounting platforms.</p>
                    </div>

                    <p className="text-sm font-medium text-zinc-500 mb-4 md:hidden">Features comparison</p>

                    {/* Mobile: card layout using data-mobile-label for each row */}
                    <div className="md:hidden space-y-4">
                        {COMPARISON_ROWS.map((row, idx) => (
                            <div key={row.feature} className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
                                <div
                                    className="px-4 py-3 font-semibold text-zinc-900 bg-gray-50 border-b border-gray-100"
                                    data-mobile-label="Feature"
                                >
                                    {row.feature}
                                </div>
                                <div className="divide-y divide-gray-100">
                                    <div className="grid grid-cols-2 px-4 py-3 bg-red-50/50" data-mobile-label="Kandor AI">
                                        <span className="text-sm font-medium text-zinc-700">
                                            Kandor AI
                                            <span className="text-[10px] font-bold text-red-700 uppercase tracking-wide bg-red-100 px-1.5 py-0.5 rounded">Recommended</span>
                                        </span>
                                        <ComparisonCell value={row.kandor} />
                                    </div>
                                    <div className="grid grid-cols-2 px-4 py-3" data-mobile-label="QuickBooks">
                                        <span className="text-sm font-medium text-zinc-700">QuickBooks</span>
                                        <ComparisonCell value={row.quickbooks} />
                                    </div>
                                    <div className="grid grid-cols-2 px-4 py-3" data-mobile-label="NetSuite">
                                        <span className="text-sm font-medium text-zinc-700">NetSuite</span>
                                        <ComparisonCell value={row.netsuite} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Desktop: table */}
                    <div className="hidden md:block overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                        <table className="w-full border-collapse" role="grid">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th scope="col" className="text-left py-4 px-4 sm:px-6 font-semibold text-zinc-900 bg-gray-50/80 min-w-[180px] sm:min-w-[200px]">
                                        Feature
                                    </th>
                                    {COMPARISON_COLUMNS.map((col) => (
                                        <th key={col.id} scope="col" className={`text-center py-4 px-4 sm:px-6 font-semibold text-zinc-900 whitespace-nowrap ${col.recommended ? "bg-red-50 border-l border-r border-gray-200" : "bg-gray-50/80"}`}>
                                            {col.recommended && (
                                                <span className="block text-xs font-bold text-red-700 uppercase tracking-wide mb-1">Recommended</span>
                                            )}
                                            <span className={col.recommended ? "text-red-800" : ""}>{col.label}</span>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {COMPARISON_ROWS.map((row, idx) => (
                                    <tr key={row.feature} className={`border-b border-gray-100 hover:bg-gray-50/50 transition-colors ${idx % 2 === 0 ? "bg-white" : "bg-gray-50/30"}`}>
                                        <td className="py-3 px-4 sm:px-6 text-zinc-700 font-medium min-w-[180px] sm:min-w-[200px]" data-label="Feature" data-mobile-label="Feature">
                                            {row.feature}
                                        </td>
                                        <td className="py-3 px-4 sm:px-6 text-center bg-red-50/30 border-l border-r border-gray-100" data-label="Kandor AI" data-mobile-label="Kandor AI">
                                            <ComparisonCell value={row.kandor} />
                                        </td>
                                        <td className="py-3 px-4 sm:px-6 text-center" data-label="QuickBooks" data-mobile-label="QuickBooks">
                                            <ComparisonCell value={row.quickbooks} />
                                        </td>
                                        <td className="py-3 px-4 sm:px-6 text-center" data-label="NetSuite" data-mobile-label="NetSuite">
                                            <ComparisonCell value={row.netsuite} />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <section className="py-12">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row gap-10">
                        <div className="relative basis-1/3">
                            <h2 className="text-2xl md:text-4xl font-bold text-gray-900">Frequently Asked Questions</h2>
                        </div>

                        <div className="basis-2/3">
                            <FAQ>
                                <FaqSection
                                    title="Is there a long-term contract?"
                                    content={`No. All plans are month-to-month.`}
                                />
                                <FaqSection
                                    title="Do you replace my accountant?"
                                    content={`No—Kandor AI complements and enhances financial operations with AI and expert support.`}
                                />
                                <FaqSection
                                    title="Can I start on QuickBooks and move to NetSuite later?"
                                    content={`Yes. Kandor AI is designed specifically to make that transition seamless and significantly less expensive.`}
                                />
                                <FaqSection
                                    title="Is pricing based on transactions or users?"
                                    content={`No. Pricing is based on your business needs—not per-seat or per-transaction fees.`}
                                />
                            </FAQ> 
                        </div>
                    </div>          
                </div>
            </section>

            {/* Get started with Kandor AI */}
            <section className="relative py-16 lg:py-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white pointer-events-none" aria-hidden />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
                    <div className="max-w-4xl mx-auto relative">
                        <div className="relative bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden transition-shadow duration-300 hover:shadow-2xl">
                            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-red-500 to-red-700 rounded-l-2xl z-10" aria-hidden />
                            <div className="absolute -top-24 -right-24 w-64 h-64 bg-red-100/50 rounded-full blur-3xl" aria-hidden />
                            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-red-50 rounded-full blur-2xl" aria-hidden />
                            <div className="relative px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 text-center">
                                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-900 mb-6 leading-tight">Get Started With Kandor AI</h2>
                                <p className="text-zinc-600 leading-relaxed">Schedule a free consultation to see how Kandor AI simplifies financial operations—without the cost, confusion, or complexity of traditional finance systems.</p>
                                <div className="flex justify-center flex-col mt-6 gap-1">
                                    <span className="text-base font-extrabold text-zinc-900 leading-tight">Finance, without friction.</span>
                                    <span className="text-base font-extrabold text-zinc-900 leading-tight">Built to scale.</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}