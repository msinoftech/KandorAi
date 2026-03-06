import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { APP_NAME, BASE_URL, contactInfo } from "@/lib/config";
import CallToAction from "@/components/CallToAction";
import Script from "next/script";

export const metadata: Metadata = {
  title: `${APP_NAME} | Bookkeeping Services`,
  description: "AI-powered accounting and bookkeeping services that deliver accurate books, real-time insights, and expert support so you can focus on growing your business.",
  keywords: [ "bookkeeping services", "accounting services", "AI bookkeeping", "monthly close", "financial reporting", "Kandor AI"],
  alternates: {
    canonical: `${BASE_URL}/bookkeeping-services`,
  },
  openGraph: {
    title: `${APP_NAME} | Bookkeeping Services`,
    description: "Accurate books, real-time financial visibility, and compliance-ready records—powered by Kandor AI bookkeeping and accounting services.",
    url: `${BASE_URL}/bookkeeping-services`,
    type: "website",
    siteName: APP_NAME,
    locale: "en_CA",
    images: [
      {
        url: `${BASE_URL}/kandorai-dashboard.jpeg`,
        width: 1200,
        height: 630,
        alt: "Bookkeeping services for growing businesses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: APP_NAME,
    creator: APP_NAME,
    title: `${APP_NAME} | Bookkeeping Services`,
    description: "See how Kandor AI’s bookkeeping services keep your finances clean, compliant, and up to date with AI automation and expert accountants.",
    images: `${BASE_URL}/kandorai-dashboard.jpeg`,
  },
};

const BOOKKEEPING_WHAT_WE_DO_ITEMS = [
    { number: 1, title: "Automated Bookkeeping", description: "AI-driven categorization, reconciliation, and transaction tracking—done accurately and continuously." },
    { number: 2, title: "Monthly Accounting & Close", description: "Timely month-end close with reliable financial statements you can trust." },
    { number: 3, title: "Financial Reporting", description: "Real-time access to Profit & Loss, Balance Sheet, and Cash Flow—always current, always clear." },
    { number: 4, title: "Expense & Vendor Management", description: "Track spending, manage vendors, and control costs from one centralized platform." },
    { number: 5, title: "Compliance-Ready Books", description: "Audit-ready, GAAP-aligned records that scale with your business." },
] as const;

export default function BookkeepingServices() {
    const phone = contactInfo.phone;
    const logoUrl = `${BASE_URL}${contactInfo.logo}`;

    const schemaData = {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebSite",
            "url": BASE_URL,
            "name": APP_NAME,
            "description": "AI-first bookkeeping, fractional CFO, payroll, and tax services for growing businesses.",
            "inLanguage": "en_CA"
          },
          {
            "@type": "WebPage",
            "url": `${BASE_URL}/bookkeeping-services`,
            "name": "AI-Powered Accounting & Bookkeeping Services",
            "inLanguage": "en_CA",
            "description": "Accurate books, real-time insights, and expert support—powered by Kandor AI bookkeeping and accounting services."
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
              "availableLanguage": ["en_CA"]
            }
          },
          {
            "@type": "LocalBusiness",
            "name": APP_NAME,
            "url": `${BASE_URL}/bookkeeping-services`,
            "telephone": phone,
            "address": {
              "@type": "PostalAddress",
              "addressCountry": "Canada"
            },
            "serviceType": "Bookkeeping services, accounting services, and financial reporting",
            "areaServed": "Canada"
          }
        ]
    };

    return (
        <div>

            {/* Add Structured Data for Bookkeeping Services Page */}
            <Script id="bookkeeping-services-schema" type="application/ld+json" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData, null, 2),}}/>

            {/* Hero: AI-Powered Accounting & Bookkeeping Services */}
            <section className="relative overflow-hidden flex items-center bg-red-50/80 py-16 md:py-20 lg:py-24">
                {/* Abstract blob shapes */}
                <div className="absolute -top-20 -right-20 h-140 w-140 bg-gradient-to-br from-red-400 to-orange-300 opacity-30 rounded-full"></div>
                <div className="absolute top-0 left-0 w-72 h-72 bg-red-500/20 rounded-full blur-3xl animate-pulse"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 xl:gap-16 items-center">
                        {/* Left column - Copy */}
                        <div className="relative z-10">
                            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">AI-Powered Accounting & Bookkeeping Services</h1>
                            <p className="mt-6 text-base md:text-lg text-gray-600 leading-relaxed">Accurate books, real-time insights, and expert support—powered by Kandor AI. Kandor AI combines automated bookkeeping with experienced accounting professionals to keep your finances clean, compliant, and always up to date. We handle the day-to-day details so you can focus on growing your business.</p>
                        </div>

                        {/* Right column - Image */}
                        <div className="relative w-full flex justify-end">
                            <div className="relative w-full rounded-3xl overflow-hidden shadow-lg">
                                <Image
                                src="/kandorai-dashboard.jpeg"
                                alt="ai bookkeeping for modern businesses"
                                className="w-full h-full object-cover"
                                width={500}
                                height={500}
                                priority
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* What We Do */}
            <section className="relative overflow-hidden bg-gray-100 py-16 lg:py-24">
                <div className="absolute top-0 right-0 w-96 h-96 bg-red-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" aria-hidden />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What We Do</h2>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 list-none p-0 m-0">
                        {BOOKKEEPING_WHAT_WE_DO_ITEMS.map((item) => (
                            <li
                                key={item.number}
                                className="group flex items-center gap-6 bg-white rounded-xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg hover:border-red-100 transition-all duration-300"
                            >
                                <span className="shrink-0 w-9 h-9 rounded-lg bg-red-100 text-red-700 font-bold text-sm flex items-center justify-center">
                                    {item.number}
                                </span>
                                <div className="min-w-0">
                                    <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                                    <p className="mt-1 text-gray-600 text-sm sm:text-base">{item.description}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <CallToAction
                heading="Built for Growing Businesses"
                description="Whether you’re a startup or scaling company, Kandor AI adapts to your needs—delivering speed, accuracy, and financial clarity without the overhead of traditional firms."
                buttonText="Schedule a Consultation"
                buttonHref="/"
                imageSrc="/your-CFO-partner.png"
                imageAlt="Person at laptop"
            />

            {/* Products / Features */}
            <section id="Products" className="py-12 md:py-16 lg:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="space-y-16 lg:space-y-24">

                        {/* Feature 1: What You Get With Kandor AI */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center">
                            <div className="order-2 lg:order-1 space-y-3">
                                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">What You Get With Kandor AI</h2>
                                <ul className="space-y-3 list-none p-0 m-0">
                                    <li>
                                        <p className="font-semibold text-gray-900">Always-Accurate Financials</p>
                                        <p className="text-gray-600 text-sm sm:text-base mt-0.5">Your books are updated in real time using AI-driven automation and expert review—no more chasing errors or surprises at month-end.</p>
                                    </li>
                                    <li>
                                        <p className="font-semibold text-gray-900">Faster Month-End Close</p>
                                        <p className="text-gray-600 text-sm sm:text-base mt-0.5">Close your books quickly with automated reconciliations and structured workflows designed for speed and accuracy.</p>
                                    </li>
                                    <li>
                                        <p className="font-semibold text-gray-900">Real-Time Visibility</p>
                                        <p className="text-gray-600 text-sm sm:text-base mt-0.5">Access up-to-date financials anytime. Monitor cash flow, expenses, and performance without waiting for reports.</p>
                                    </li>
                                </ul>
                            </div>
                            <div className="order-1 lg:order-2 relative bg-red-50/80 backdrop-blur-xl rounded-2xl overflow-hidden p-6 sm:p-8 lg:p-10">
                                <div className="absolute -top-20 -right-20 h-140 w-140 bg-gradient-to-br from-red-400 to-orange-300 opacity-30 rounded-full pointer-events-none" aria-hidden />
                                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-lg transition-transform duration-300 hover:scale-[1.02] z-10">
                                    <Image src="/You-Get-With-Kandor-AI.jpg" alt="What you get with Kandor AI" width={600} height={500} className="w-full h-full object-cover" />
                                </div>
                            </div>
                        </div>

                        {/* Feature 2: AI + Human Expertise */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center">
                            <div className="relative bg-red-50/80 backdrop-blur-xl rounded-2xl overflow-hidden p-6 sm:p-8 lg:p-10">
                                <div className="absolute -top-20 -right-20 h-140 w-140 bg-gradient-to-br from-red-400 to-orange-300 opacity-30 rounded-full pointer-events-none" aria-hidden />
                                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-lg transition-transform duration-300 hover:scale-[1.02] z-10">
                                    <Image src="/AI-Human-Expertise.jpg" alt="AI and human expertise" width={600} height={500} className="w-full h-full object-cover" />
                                </div>
                            </div>
                            <div className="space-y-3">
                                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">AI+ Human Expertise</h3>
                                <p className="font-semibold text-gray-900">Automation where it matters. Experts where it counts.</p>
                                <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed">Kandor AI combines intelligent bookkeeping automation with experienced accounting professionals. AI handles repetitive work, while experts ensure accuracy, compliance, and financial clarity.</p>
                            </div>
                        </div>

                        {/* Feature 3: Compliance Without the Stress */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center">
                            <div className="space-y-3 order-2 lg:order-1">
                                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">Compliance Without the Stress</h3>
                                <p className="font-semibold text-gray-900">Stay audit-ready and GAAP-aligned.</p>
                                <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed">Kandor AI maintains clean, structured records that support compliance, audits, and investor reporting—without manual effort.</p>
                                <div className="pt-2">
                                    <Link href="/" className="inline-block px-6 py-3 sm:px-8 sm:py-4 bg-red-700 text-white font-semibold rounded-xl transition-colors hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-red-700 focus:ring-offset-2">Get started</Link>
                                </div>
                            </div>
                            <div className="order-1 lg:order-2 relative bg-red-50/80 backdrop-blur-xl rounded-2xl overflow-hidden p-6 sm:p-8 lg:p-10">
                                <div className="absolute -top-20 -right-20 h-140 w-140 bg-gradient-to-br from-red-400 to-orange-300 opacity-30 rounded-full pointer-events-none" aria-hidden />
                                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-lg transition-transform duration-300 hover:scale-[1.02] z-10">
                                    <Image src="/Compliance-Without-the-Stress.jpg" alt="Compliance without the stress" width={600} height={500} className="w-full h-full object-cover" />
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>


        </div>
    );
}