import Image from "next/image";
import { APP_NAME, BASE_URL, contactInfo } from "@/lib/config";
import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: `${APP_NAME} | Payroll Services`,
  description: "Expert payroll outsourcing services for growing businesses. Kandor handles payroll processing, deductions, taxes, and compliance so your team can focus on scaling with confidence.",
  keywords: [ "payroll services", "payroll outsourcing", "payroll processing", "payroll compliance", "HR outsourcing", "Kandor AI"],
  alternates: {
    canonical: `${BASE_URL}/payroll-services`,
  },
  openGraph: {
    title: `${APP_NAME} | Payroll Services`,
    description: "Outsource payroll to Kandor and reduce risk, save time, and improve accuracy with end-to-end payroll solutions and dedicated support.",
    url: `${BASE_URL}/payroll-services`,
    type: "website",
    siteName: APP_NAME, 
    locale: "en_CA",
    images: [
      {
        url: `${BASE_URL}/accounting-services-hero-1.webp`,
        width: 1200,
        height: 630,
        alt: "Payroll services for growing businesses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: APP_NAME,
    creator: APP_NAME,
    title: `${APP_NAME} | Payroll Services`,
    description:
      "See how Kandor’s payroll outsourcing services simplify payroll, ensure compliance, and free your team to focus on growth.",
    images: `${BASE_URL}/accounting-services-hero-1.webp`,
  },
};

const PAYROLL_STAT_CARDS = [
    { title: "Process payroll for you", description: "Allowing your HR team to focus energy elsewhere" },
    { title: "Take care of your tax matters", description: "Bringing you peace of mind about compliance" },
    { title: "Offer you remote access to your payroll", description: "View your payroll from the cloud 24/7 real-time" },
] as const;

export default function PayrollServices() {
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
            "url": `${BASE_URL}/payroll-services`,
            "name": "Expert Payroll Outsourcing Services for Growing Businesses",
            "inLanguage": "en_CA",
            "description": "From processing salaries and deductions to managing taxes and compliance, Kandor’s payroll services reduce risk, save time, and improve accuracy so you can focus on scaling your business."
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
            "url": `${BASE_URL}/payroll-services`,
            "telephone": phone,
            "address": {
              "@type": "PostalAddress",
              "addressCountry": "Canada"
            },
            "serviceType": "Payroll outsourcing, payroll processing, and payroll compliance services",
            "areaServed": "Canada"
          }
        ]
      };


    return (
        <div>

            {/* Add Structured Data for Payroll Services Page */}
            <Script id="payroll-services-schema" type="application/ld+json" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData, null, 2),}}/>


            {/* Hero: Expert Payroll Outsourcing Services for Growing Businesses */}
            <section className="relative overflow-hidden flex items-center bg-red-50/80 py-16 md:py-20 lg:py-24">
                {/* Abstract blob shapes */}
                <div className="absolute -top-20 -right-20 h-140 w-140 bg-gradient-to-br from-red-400 to-orange-300 opacity-30 rounded-full"></div>
                <div className="absolute top-0 left-0 w-72 h-72 bg-red-500/20 rounded-full blur-3xl animate-pulse"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 xl:gap-16 items-center">
                        {/* Left column - Copy */}
                        <div className="relative z-10">
                            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">Expert Payroll Outsourcing Services for Growing Businesses</h1>
                            <p className="mt-6 text-base md:text-lg text-gray-600 leading-relaxed">From processing salaries and handling deductions to managing taxes and staying compliant with ever-changing regulation we’ve got it covered. Our end-to-end payroll solutions are designed to reduce risk, save time, and improve accuracy. With streamlined processes and dedicated support, you can focus on scaling your business while we take care of every payroll detail with precision and care.
                            </p>
                        </div>

                        {/* Right column - Image */}
                        <div className="relative w-full flex justify-end">
                            <div className="relative w-full rounded-3xl overflow-hidden shadow-lg">
                                <Image
                                src="/accounting-services-hero-1.webp"
                                alt="ai bookkeeping for modern businesses"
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

            {/* Simplify Payroll section */}
            <section className="relative overflow-hidden bg-white py-12 md:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
                    <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    
                        <div className="relative flex z-10 order-2 lg:order-1">
                            <div className="relative w-full">
                                <div className="relative bg-red-50/80 backdrop-blur-xl rounded-2xl overflow-hidden p-8 lg:p-10">
                                    <div className="absolute -top-20 -right-20 h-140 w-140 bg-gradient-to-br from-red-400 to-orange-300 opacity-30 rounded-full pointer-events-none" aria-hidden />
                                    <div className="relative w-full rounded-3xl overflow-hidden drop-shadow-xl transition-transform duration-500 hover:-translate-y-2">
                                        <Image
                                            src="/accountant-woman-at-desk-using-calculator-1.webp"
                                            alt="Accountant at desk using calculator"
                                            width={600}
                                            height={500}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="relative z-10 order-1 lg:order-2">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Simplify Payroll. Maximize Accuracy.</h2>
                            <p className="text-gray-600 leading-relaxed mb-4">Managing payroll in-house is time-consuming and prone to errors—especially as your team scales. At Kandor, we offer end-to-end payroll outsourcing services designed to save time, ensure compliance, and enhance your team’s overall satisfaction.</p>
                            <p className="text-gray-600 leading-relaxed">Whether you’re a startup, a mid-sized business, or an enterprise, we handle your payroll like it’s our own—with precision, confidentiality, and care.</p>
                        </div>

                    </div>
                </div>
            </section>

            {/* Payroll benefits / stats */}
            <section className="py-16 md:py-20 bg-red-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
                        {PAYROLL_STAT_CARDS.map((card) => (
                            <div
                                key={card.title}
                                className="bg-white rounded-2xl shadow-lg p-6 lg:p-8 flex flex-col items-center justify-center text-center transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl"
                            >
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">{card.title}</h3>
                                <p className="text-gray-600 text-sm lg:text-base">{card.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Products / Features */}
            <section id="Products" className="py-12 md:py-16 lg:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="space-y-16 lg:space-y-24">

                        {/* Feature 1: Why Outsource */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center">
                            <div className="order-2 lg:order-1 space-y-4 lg:space-y-5">
                                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">Why Outsource Payroll to Kandor?</h2>
                                <ul className="space-y-4 list-none p-0 m-0">
                                    <li>
                                        <p className="font-semibold text-gray-900">Accuracy & Compliance</p>
                                        <p className="text-gray-600 text-sm sm:text-base mt-0.5">We allow your HR team to focus energy elsewhere.</p>
                                    </li>
                                    <li>
                                        <p className="font-semibold text-gray-900">Time-Saving Automation</p>
                                        <p className="text-gray-600 text-sm sm:text-base mt-0.5">Automated payroll runs, payslips & TDS—zero manual effort.</p>
                                    </li>
                                    <li>
                                        <p className="font-semibold text-gray-900">Statutory & Tax Compliance</p>
                                        <p className="text-gray-600 text-sm sm:text-base mt-0.5">Always stay compliant with PF, ESI, PT, and TDS.</p>
                                    </li>
                                    <li>
                                        <p className="font-semibold text-gray-900">Employee Self-Service</p>
                                        <p className="text-gray-600 text-sm sm:text-base mt-0.5">24/7 access to payslips, tax forms & leave data.</p>
                                    </li>
                                </ul>
                            </div>
                            <div className="order-1 lg:order-2 relative bg-red-50/80 backdrop-blur-xl rounded-2xl overflow-hidden p-6 sm:p-8 lg:p-10">
                                <div className="absolute -top-20 -right-20 h-140 w-140 bg-gradient-to-br from-red-400 to-orange-300 opacity-30 rounded-full pointer-events-none" aria-hidden />
                                <div className="relative w-full rounded-xl overflow-hidden shadow-lg transition-transform duration-300 hover:scale-[1.02] z-10">
                                    <Image src="/payroll-to-kandor.jpg" alt="Outsource payroll to Kandor" width={600} height={500} className="w-full h-full object-cover" />
                                </div>
                            </div>
                        </div>

                        {/* Feature 2: Payroll Process */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center">
                            <div className="relative bg-red-50/80 backdrop-blur-xl rounded-2xl overflow-hidden p-6 sm:p-8 lg:p-10">
                                <div className="absolute -top-20 -right-20 h-140 w-140 bg-gradient-to-br from-red-400 to-orange-300 opacity-30 rounded-full pointer-events-none" aria-hidden />
                                <div className="relative w-full rounded-xl overflow-hidden shadow-lg transition-transform duration-300 hover:scale-[1.02] z-10">
                                    <Image src="/Payroll-Processing.png" alt="Payroll processing workflow" className="w-full h-full object-cover" width={600} height={500} />
                                </div>
                            </div>
                            <div className="space-y-4 lg:space-y-5">
                                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">Our Payroll Process</h3>
                                <ul className="space-y-2 sm:space-y-3 text-gray-600 text-sm sm:text-base list-disc list-inside">
                                    <li>Data Collection</li>
                                    <li>Payroll Calculation</li>
                                    <li>Compliance Check</li>
                                    <li>Payslip Generation</li>
                                    <li>Disbursement & Reporting</li>
                                    <li>Employee Self-Service Portal</li>
                                </ul>
                            </div>
                        </div>

                        {/* Feature 3: Is Payroll Outsourcing Right for You */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center">
                            <div className="space-y-4 lg:space-y-5 order-2 lg:order-1">
                                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">Is Payroll Outsourcing Right for You?</h3>
                                <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed">Outsourcing your payroll to a trusted partner like Kandor allows you to shift time, resources, and mental bandwidth away from routine tasks and toward strategic business priorities. It frees your team from the hassle of compliance updates, tax changes, and payroll errors—so they can focus on driving results.</p>
                            </div>
                            <div className="order-1 lg:order-2 relative bg-red-50/80 backdrop-blur-xl rounded-2xl overflow-hidden p-6 sm:p-8 lg:p-10">
                                <div className="absolute -top-20 -right-20 h-140 w-140 bg-gradient-to-br from-red-400 to-orange-300 opacity-30 rounded-full pointer-events-none" aria-hidden />
                                <div className="relative w-full rounded-xl overflow-hidden shadow-lg transition-transform duration-300 hover:scale-[1.02] z-10">
                                    <Image src="/payroll-outsourcing.jpg" alt="Payroll outsourcing benefits" width={600} height={500} className="w-full h-full object-cover" />
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
   
        </div>
    );
}