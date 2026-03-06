import Image from "next/image";
import type { Metadata } from "next";
import Script from "next/script";
import { APP_NAME, BASE_URL, contactInfo } from "@/lib/config";
import LogoSlider from "@/components/LogoSlider";

export const metadata: Metadata = {
  title: `${APP_NAME} | About Us`,
  description: "Kandor AI is a finance partner built for the businesses in the middle—growing startups and scale-ups that need clean books, real-time reporting, and expert support without enterprise complexity.",
  keywords: ["about Kandor AI", "finance partner", "scaling companies", "AI bookkeeping", "Kandor AI"],
  alternates: {
    canonical: `${BASE_URL}/about-us`,
  },
  openGraph: {
    title: `${APP_NAME} | About Us`,
    description: "Learn how Kandor AI combines intelligent automation with experienced financial experts to give scaling companies clean books and financial clarity.",
    url: `${BASE_URL}/about-us`,
    type: "website",
    siteName: APP_NAME,
    locale: "en_CA",
    images: [
      {
        url: `${BASE_URL}/about-company-grow.jpg`,
        width: 1200,
        height: 630,
        alt: "Built for the businesses in the middle",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: APP_NAME,
    creator: APP_NAME,
    title: `${APP_NAME} | About Us`,
    description: "Kandor AI is designed for growing companies that need a better way to manage finance—intelligent automation plus expert support.",
    images: `${BASE_URL}/about-company-grow.jpg`,
  },
};

export default function AboutUsPage() {
  const phone = contactInfo.phone;
  const logoUrl = `${BASE_URL}${contactInfo.logo}`;

    const aboutusschemaData = {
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
            "url": `${BASE_URL}/about-us`,
            "name": "About Us - Built for the businesses in the middle",
            "inLanguage": "en_CA",
            "description": "Kandor AI is a finance partner designed for scaling companies. We combine intelligent automation with experienced financial experts to deliver clean books, real-time reporting, and financial clarity."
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
            "url": `${BASE_URL}/about-us`,
            "telephone": phone,
            "address": {
            "@type": "PostalAddress",
            "addressCountry": "Canada"
            },
            "serviceType": "Finance partner for scaling companies: bookkeeping, fractional CFO, payroll, and tax services",
            "areaServed": "Canada"
        }
        ]
    };

    return (
        <div>
            {/* Add Structured Data for About Us Page */}
            <Script id="about-us-schema" type="application/ld+json" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutusschemaData, null, 2),}}/>

            {/* Hero: Built for the businesses in the middle */}
            <section className="relative overflow-hidden flex items-center bg-red-50/80 py-16 md:py-20 lg:py-24">
                {/* Abstract blob shapes */}
                <div className="absolute -top-20 -right-20 h-140 w-140 bg-gradient-to-br from-red-400 to-orange-300 opacity-30 rounded-full"></div>
                <div className="absolute top-0 left-0 w-72 h-72 bg-red-500/20 rounded-full blur-3xl animate-pulse"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 xl:gap-16 items-center">
                        {/* Left column - Copy */}
                        <div className="relative z-10">
                            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">Built for the businesses in the middle</h1>
                            <p className="mt-6 text-base md:text-md text-gray-600 leading-relaxed">
                            While growing, companies usually outgrow spreadsheets and simple finance solutions, but traditional finance companies and enterprise software solutions are either slow, rigid, or too complex for the current growth stage. The middle ground, which includes growing startups, scale-ups, and finance teams, requires a better solution to manage finance. Kandor.AI is designed for this growth stage.
                            </p>
                        </div>

                        {/* Right column - Image */}
                        <div className="relative w-full flex justify-end">
                            <div className="relative w-full rounded-3xl overflow-hidden shadow-lg">
                                <Image
                                src="/about-company-grow.jpg"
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

            <section className="relative overflow-hidden bg-white py-12 md:py-16 lg:py-20">
                <div className="max-w-7xl mx-auto px-6 lg:px-12">
                    <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Left: Image */}
                        <div className="relative flex z-10 order-1 lg:order-1">
                            <div className="relative w-full">
                                <div className="relative bg-red-50/80 backdrop-blur-xl rounded-2xl overflow-hidden p-10">
                                <div className="absolute -top-20 -right-20 h-140 w-140 bg-gradient-to-br from-red-400 to-orange-300 opacity-30 rounded-full"></div>
                                    <div className="relative w-full rounded-3xl overflow-hidden">
                                        <Image
                                            src="/who-we-are.jpg"
                                            alt="Person at laptop"
                                            width={500}
                                            height={500}
                                            className="w-full h-full object-cover animate-float-slow drop-shadow-xl hover:-translate-y-2 transition-all duration-500"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right: Content */}
                        <div className="relative z-10 order-2 lg:order-2">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">Who we are</h2>
                            <p className="mt-6 text-base md:text-md text-gray-700 leading-relaxed"><strong>Kandor.AI is a new type of finance partner designed for scaling companies.</strong></p>
                            <p className="mt-4 text-base md:text-md text-gray-700 leading-relaxed">We assist companies in overcoming the limitations of disorganized spreadsheets and inefficient finance processes by leveraging intelligent automation alongside experienced financial experts. The platform handles the day-to-day finance work, while specialists provide accuracy, context, and insight at every step.</p>
                            <p className="mt-4 text-base md:text-md text-gray-700 leading-relaxed">The result is clean books, up-to-date reporting, and financial clarity you can trust—without the manual effort or operational friction. Kandor.AI is built for fast-growing teams that want finance to accelerate growth, not hold it back.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative overflow-hidden pb-12 md:pb-16 lg:pb-20 bg-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-12">
                    <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                        <div className="order-2 lg:order-1 relative z-10">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">Our Mission</h2>
                            <p className="mt-4 text-base md:text-md text-gray-700 leading-relaxed"><strong>Finance should give founders clarity, not anxiety.</strong></p>
                            <p className="mt-2 text-base md:text-md text-gray-700 leading-relaxed"><strong>Too many companies are stuck between:</strong></p>
                            <ul className="mt-2 list-disc pl-6 space-y-1 text-base md:text-md text-gray-700 leading-relaxed">
                            <li>Basic tools that weren't built to scale</li>
                            <li>And enterprise systems that are slow, rigid, and expensive</li>
                            </ul>
                            <p className="mt-4 text-base md:text-md text-gray-700 leading-relaxed">We bring bookkeeping, compliance, reporting, and financial oversight into a single, intelligent system designed for financial continuity and revenue resilience. We help ensure your financial operations remain consistent, accurate, and dependable as your business grows, evolves, and faces change.</p>
                        </div>

                        <div className="order-1 lg:order-2 relative z-10">
                            <div className="relative w-full rounded-3xl overflow-hidden">
                                <Image
                                    src="/our-mission.jpg"
                                    alt="Person at laptop"
                                    width={500}
                                    height={500}
                                    className="w-full h-full object-cover animate-float-slow drop-shadow-xl hover:-translate-y-2 transition-all duration-500"
                                />
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <section className="relative overflow-hidden bg-gray-100 py-16 lg:py-24">
                {/* Subtle decoration */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-red-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-4">How We Work</h2>
                        <p className="text-base md:text-md text-gray-700 leading-relaxed">At the heart of what we do is a blend of <strong className="text-zinc-900">smart AI automation + human judgment</strong> that handles:</p>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 list-none p-0 m-0">
                        <li className="group flex items-center relative bg-white rounded-xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg hover:border-red-100 transition-all duration-300">
                            <span className="w-9 h-9 rounded-lg bg-red-100 text-red-700 font-bold text-sm flex items-center justify-center">1</span>
                            <p className="pl-4 text-zinc-800 font-medium text-base md:text-md">AI-assisted bookkeeping &amp; reconciliations</p>
                        </li>
                        <li className="group flex items-center relative bg-white rounded-xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg hover:border-red-100 transition-all duration-300">
                            <span className="w-9 h-9 rounded-lg bg-red-100 text-red-700 font-bold text-sm flex items-center justify-center">2</span>
                            <p className="pl-4 text-zinc-800 font-medium text-base md:text-md">Accurate compliance &amp; tax readiness</p>
                        </li>
                        <li className="group flex items-center relative bg-white rounded-xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg hover:border-red-100 transition-all duration-300">
                            <span className="w-9 h-9 rounded-lg bg-red-100 text-red-700 font-bold text-sm flex items-center justify-center">3</span>
                            <p className="pl-4 text-zinc-800 font-medium text-base md:text-md">Real-time financial reporting</p>
                        </li>
                        <li className="group flex items-center relative bg-white rounded-xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg hover:border-red-100 transition-all duration-300">
                            <span className="w-9 h-9 rounded-lg bg-red-100 text-red-700 font-bold text-sm flex items-center justify-center">4</span>
                            <p className="pl-4 text-zinc-800 font-medium text-base md:text-md">Actionable insights &amp; advisory support</p>
                        </li>
                    </ul>
                </div>
            </section>

            <section className="relative overflow-hidden bg-white pt-12 md:pt-16">
                <div className="max-w-7xl mx-auto px-6 lg:px-12">
                    <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    
                    <div className="relative z-10">
                            <div className="relative w-full">
                                <div className="relative bg-red-50/80 backdrop-blur-xl rounded-2xl overflow-hidden p-10">
                                <div className="absolute -top-20 -right-20 h-140 w-140 bg-gradient-to-br from-red-400 to-orange-300 opacity-30 rounded-full"></div>
                                    <div className="relative w-full rounded-3xl overflow-hidden">
                                        <Image
                                            src="/why-it-matters.jpg"
                                            alt="Person at laptop"
                                            width={500}
                                            height={500}
                                            className="w-full h-full object-cover animate-float-slow drop-shadow-xl hover:-translate-y-2 transition-all duration-500"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="relative z-10">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">Why It Matters</h2>
                        <p className="mt-4 text-base md:text-md text-gray-700 leading-relaxed"><strong>Today's businesses are more complex than ever:</strong></p>
                        <ul className="mt-2 list-disc pl-6 space-y-1 text-base md:text-md text-gray-700 leading-relaxed">
                                <li>Global teams</li>
                                <li>Recurring revenue</li>
                                <li>Fast growth</li>
                                <li>Fundraising cycles</li>
                                <li>Regulatory demands</li>
                            </ul>
                        <p className="mt-2 text-base md:text-md text-gray-700 leading-relaxed">You shouldn't have to have a degree in finance, or juggle multiple tools, to stay on top of your finances. Kandor.AI simplifies financial operations, highlights the signals that matter most, and gives businesses a partner who understands the business itself—not just the books.</p>
                    </div>
                    </div>
                </div>
            </section>

            <section className="relative overflow-hidden bg-white py-12 md:py-16 lg:py-20">
                <div className="max-w-7xl mx-auto px-6 lg:px-12">
                    <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    
                        <div className="order-2 lg:order-1 relative z-10">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">Built for Growth</h2>
                            <p className="mt-4 text-base md:text-md text-gray-700 leading-relaxed"><strong>We work with:</strong></p>
                            <ul className="mt-2 list-disc pl-6 space-y-1 text-base md:text-md text-gray-700 leading-relaxed">
                                <li>Startups scaling beyond spreadsheets</li>
                                <li>Finance teams looking for operational clarity</li>
                                <li>Founders who want insight, not guesswork</li>
                            </ul>
                            <p className="mt-4 text-base md:text-md text-gray-700 leading-relaxed">Whether you're closing your Series A or scaling revenue across markets, Kandor.AI equips you with the foundation you need to grow confidently and sustainably.</p>
                        </div>

                        <div className="order-1 lg:order-2 relative z-10">
                            <div className="relative w-full rounded-3xl overflow-hidden">
                                <Image
                                    src="/built-for-growth.jpg"
                                    alt="Person at laptop"
                                    width={500}
                                    height={500}
                                    className="w-full h-full object-cover animate-float-slow drop-shadow-xl hover:-translate-y-2 transition-all duration-500"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative py-16 lg:py-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white pointer-events-none"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
                    <div className="max-w-4xl mx-auto relative">
                        {/* Card */}
                        <div className="relative bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden transition-shadow duration-300 hover:shadow-2xl">
                            {/* Accent bar */}
                            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-red-500 to-red-700 rounded-l-2xl z-10"></div>
                            {/* Soft background blob */}
                            <div className="absolute -top-24 -right-24 w-64 h-64 bg-red-100/50 rounded-full blur-3xl"></div>
                            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-red-50 rounded-full blur-2xl"></div>
                            {/* Content */}
                            <div className="relative px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 text-center">
                                <span className="inline-block text-red-600 text-sm font-semibold uppercase tracking-wider mb-4">Our Promise</span>
                                <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 mb-6 leading-tight">The missing middle doesn't need more tools. It needs better infrastructure. Kandor.AI is the bridge!</h2>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <LogoSlider />

        </div>
    );
}