import Image from "next/image";
import type { Metadata } from "next";
import { APP_NAME, BASE_URL, contactInfo } from "@/lib/config";
import CallToAction from "@/components/CallToAction";
import Script from "next/script";

export const metadata: Metadata = {
    title: `${APP_NAME} | Tax Preparation Services`,
    description: "Tax preparation and filing services your business can trust. From accurate bookkeeping to expert tax filing, Kandor helps you save more and stress less at tax time.",
    keywords: [ "tax preparation services", "business tax filing", "small business taxes", "corporate tax services", "tax compliance", "Kandor AI"],
    alternates: {
        canonical: `${BASE_URL}/tax-preparation-services`,
    },
    openGraph: {
        title: `${APP_NAME} | Tax Preparation Services`,
        description: "Get end-to-end tax preparation services—from clean books to accurate business tax filings—so you can focus on running your company.",
        url: `${BASE_URL}/tax-preparation-services`,
        type: "website",
        siteName: APP_NAME,
        locale: "en_CA",
        images: [
        {
            url: `${BASE_URL}/tax-preparation-services-your-business.jpg`,
            width: 1200,
            height: 630,
            alt: "Tax preparation services your business can trust",
        },
        ],
    },
    twitter: {
        card: "summary_large_image",
        site: APP_NAME,
        creator: APP_NAME,
        title: `${APP_NAME} | Tax Preparation Services`,
        description: "Let Kandor handle your business taxes—from preparation to filing—so you can save time, reduce risk, and stay compliant.",
        images: `${BASE_URL}/tax-preparation-services-your-business.jpg`,
    },
};

const TAX_BOOKKEEPING_FEATURES = [
    { title: "Complete tax preparation, backed by clean books", description: "Get your income taxes handled on top of accurate bookkeeping. We take care of federal and state tax filings, 1099 preparation, and required business tax submissions—so nothing falls through the cracks." },
    { title: "A dedicated tax expert for your business", description: "You'll work with a dedicated tax professional who brings deep experience and is available to answer your questions. When you need clarity, you'll get straightforward answers—no waiting, no runaround." },
    { title: "A smooth, fully online process", description: "Our tax and finance experts work together behind the scenes to ensure every filing is completed accurately and on time. You can relax knowing you have clear visibility into the status of your tax filings every step of the way." },
] as const;

const TAX_EXPERT_CARDS = [
    { img: "/bookkeeping.png", alt: "Review records", text: "Review your records carefully" },
    { img: "/bill.png", alt: "Identify issues", text: "Identify potential issues early" },
    { img: "/refund.png", alt: "Accurate filings", text: "Ensure your filings are accurate and complete" },
    { img: "/verified-account.png", alt: "Plain language answers", text: "Answer your questions in plain language" },
] as const;

const TAX_PREPARATION_SERVICES = [
    {
      title: "Bookkeeping Team",
      description:
        "Our bookkeeping team keeps your monthly books accurate and organized, then prepares a complete year-end financial package for a smooth handoff to your tax team during filing season.",
      image: "/bookkeeping.png",
      alt: "Bookkeeping Team",
    },
    {
      title: "Tax Advisor",
      description:
        "You will work with the U.S.-based Tax Advisor who is either an Enrolled Agent (EA) or Certified Public Accountant (CPA), with years of hands-on experience. They prepare and file your income tax returns with accuracy and care.",
      image: "/bill.png",
      alt: "Tax Advisor",
    },
    {
      title: "Tax Coordinator",
      description:
        "Your Tax Coordinator manages the entire filing process, keeping timelines on track and making sure everyone has what they need to file on time—without last-minute stress.",
      image: "/refund.png",
      alt: "Tax Coordinator",
    },
  ];

export default function TaxPreparationServices() {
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
        "url": `${BASE_URL}/tax-preparation-services`,
        "name": "Tax Preparation Services Your Business Can Trust",
        "inLanguage": "en_CA",
        "description": "From accurate bookkeeping to expert tax filing, Kandor handles it all so you can save more and stress less at tax time."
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
        "url": `${BASE_URL}/tax-preparation-services`,
        "telephone": phone,
        "address": {
          "@type": "PostalAddress",
          "addressCountry": "Canada"
        },
        "serviceType": "Tax preparation services, business tax filing, and tax compliance",
        "areaServed": "Canada"
      }
    ]
  };
    
    return (
        <div>

            {/* Add Structured Data for Tax Preparation Services Page */}
            <Script id="tax-preparation-services-schema" type="application/ld+json" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData, null, 2),}}/>

            {/* Hero: Tax Preparation Services Your Business Can Trust */}
            <section className="relative overflow-hidden flex items-center bg-red-50/80 py-16 md:py-20 lg:py-24">
                {/* Abstract blob shapes */}
                <div className="absolute -top-20 -right-20 h-140 w-140 bg-gradient-to-br from-red-400 to-orange-300 opacity-30 rounded-full"></div>
                <div className="absolute top-0 left-0 w-72 h-72 bg-red-500/20 rounded-full blur-3xl animate-pulse"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 xl:gap-16 items-center">
                        {/* Left column - Copy */}
                        <div className="relative z-10">
                            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">Tax Preparation Services Your Business Can Trust</h1>
                            <p className="mt-6 text-base md:text-lg text-gray-600 leading-relaxed">From accurate bookkeeping to expert tax filing, we handle it all so you can save more and stress less at tax time.</p>
                        </div>

                        {/* Right column - Image */}
                        <div className="relative w-full flex justify-end">
                            <div className="relative w-full rounded-3xl overflow-hidden shadow-lg">
                                <Image
                                    src="/tax-preparation-services-your-business.jpg"
                                    alt="Tax preparation services your business can trust"
                                    width={600}
                                    height={500}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Tax Filing section */}
            <section className="relative py-16 md:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                        <div className="relative group">
                            <div className="relative bg-gradient-to-br from-red-50 via-orange-50/90 to-red-100/80 backdrop-blur-2xl rounded-3xl overflow-hidden p-6 lg:p-12 shadow-2xl border-2 border-red-200/50 group-hover:border-red-300/70 transition-all duration-500">
                            
                            {/* Animated background orbs */}
                                <div className="absolute -top-24 -right-24 h-64 w-64 bg-gradient-to-br from-red-400 to-orange-400 opacity-30 rounded-full blur-3xl animate-float pointer-events-none" aria-hidden />
                                <div className="absolute -bottom-20 -left-20 h-56 w-56 bg-gradient-to-br from-orange-400 to-red-500 opacity-25 rounded-full blur-3xl animate-float-slow pointer-events-none" aria-hidden />
                                <div className="absolute top-1/3 -right-12 h-32 w-32 bg-gradient-to-br from-red-300 to-pink-400 opacity-20 rounded-full blur-2xl animate-float pointer-events-none" style={{ animationDelay: "1.5s" }} aria-hidden />
                                <div className="absolute bottom-1/4 -left-8 h-28 w-28 bg-gradient-to-br from-orange-300 to-yellow-300 opacity-15 rounded-full blur-xl animate-float-slow pointer-events-none" style={{ animationDelay: "0.5s" }} aria-hidden />
                            
                                <div className="absolute inset-0 opacity-5 pointer-events-none" aria-hidden>
                                    <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(239, 68, 68, 0.1) 10px, rgba(239, 68, 68, 0.1) 20px)" }} />
                                </div>
                                <div className="absolute top-0 left-0 w-24 h-24 border-t-4 border-l-4 border-red-400/40 rounded-tl-3xl pointer-events-none" aria-hidden />
                                <div className="absolute bottom-0 right-0 w-24 h-24 border-b-4 border-r-4 border-orange-400/40 rounded-br-3xl pointer-events-none" aria-hidden />
                                <div className="absolute top-6 right-6 w-16 h-16 border-2 border-red-300/50 rounded-lg rotate-45 opacity-30 group-hover:rotate-90 group-hover:opacity-50 transition-all duration-700 pointer-events-none" aria-hidden />
                                <div className="absolute bottom-8 left-6 w-12 h-12 border-2 border-orange-300/50 rounded-full opacity-25 group-hover:scale-125 group-hover:opacity-40 transition-all duration-700 pointer-events-none" aria-hidden />
                                <div className="absolute top-1/2 left-4 w-8 h-8 bg-gradient-to-br from-red-400/30 to-orange-400/30 rounded-full blur-sm opacity-20 animate-float pointer-events-none" aria-hidden />
                            
                            {/* Image wrapper */}
                            <div className="relative z-10 transform group-hover:scale-[1.03] transition-all duration-700">
                                <div className="absolute -inset-2 bg-gradient-to-r from-red-400/30 via-orange-400/30 to-red-400/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" aria-hidden />
                                
                                <div className="relative overflow-hidden rounded-2xl shadow-2xl border-4 border-white/80 group-hover:border-white transition-all duration-500">
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-20 pointer-events-none"></div>
                                
                                    <div className="relative w-full rounded-xl overflow-hidden">
                                        <Image src="/financial-report.jpg" alt="Expert financial support" width={600} height={500} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                    </div>
                                </div>
                                
                                <div className="absolute -top-4 -right-4 bg-gradient-to-br from-red-500 to-orange-500 text-white rounded-full p-3 shadow-xl border-4 border-white transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 z-20" aria-hidden>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                            </div>
                            
                        </div>
                        </div>  
                        <div className="space-y-3">
                            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">Tax Filing Built for Modern Businesses</h3>
                            <p className="text-gray-600 leading-relaxed">Business taxes are complex, and they change often. Kandor Services stays on top of the details so you don’t have to.</p>
                            <p className="font-semibold text-gray-900">We handle:</p>
                                <ul className="list-disc list-inside space-y-2 text-gray-600">
                                <li>Federal, state, and local business tax returns</li>
                                <li>LLC, S-Corp, and C-Corp filings</li>
                                <li>Partnership and multi-state tax filings</li>
                                <li>Year-end tax preparation and compliance</li>
                                <li>Support for tax notices and follow-ups</li>
                            </ul>
                            <p className="text-gray-600 leading-relaxed">Whether you’re filing your first return or managing ongoing compliance, we’ve got you covered.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Let experts handle your taxes */}
            <section className="relative py-16 md:py-20 bg-gray-50 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="relative text-center mb-10 lg:mb-12">
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 max-w-4xl mx-auto">Let experts handle your business taxes so you can save time, money, and stress.</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
                        {TAX_EXPERT_CARDS.map((card) => (
                            <div key={card.text} className="relative rounded-xl bg-white group p-6 transition-all duration-500 cursor-pointer shadow-sm hover:shadow-md">
                                <div className="relative inline-block rounded-xl mb-4 z-10">
                                    <Image src={card.img} alt={card.alt} width={64} height={64} className="w-16 h-16 object-cover" />
                                </div>
                                <div className="relative z-10">
                                    <p className="font-semibold text-gray-900">{card.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Bookkeeping and tax preparation */}
            <section className="relative py-16 md:py-20 bg-gradient-to-br from-red-50 via-white to-red-100 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
                    <div className="relative z-10">
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-8">Bookkeeping and tax preparation customized for your needs.</h2>
                        <div className="space-y-3">
                            {TAX_BOOKKEEPING_FEATURES.map((feature) => (
                                <div key={feature.title} className="relative group px-4 py-5 bg-white rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md">
                                    <div className="relative z-10">
                                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                                        <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{feature.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative flex justify-center lg:justify-end">
                        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-md w-full lg:w-[80%]">
                            <svg className="w-12 h-12 sm:w-14 sm:h-14 text-gray-400 mb-4" fill="currentColor" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                                <path fillRule="nonzero" d="M27.194,12l0,8.025c-2.537,0.14 -4.458,0.603 -5.761,1.39c-1.304,0.787 -2.22,2.063 -2.749,3.829c-0.528,1.766 -0.793,4.292 -0.793,7.579l9.303,0l0,19.145l-19.081,0l0,-18.201c0,-7.518 1.612,-13.025 4.836,-16.522c3.225,-3.497 7.973,-5.245 14.245,-5.245Zm28.806,0l0,8.025c-2.537,0.14 -4.457,0.586 -5.761,1.338c-1.304,0.751 -2.247,2.028 -2.828,3.829c-0.581,1.8 -0.872,4.344 -0.872,7.631l9.461,0l0,19.145l-19.186,0l0,-18.201c0,-7.518 1.603,-13.025 4.809,-16.522c3.207,-3.497 7.999,-5.245 14.377,-5.245Z" />
                            </svg>
                            <p className="text-base text-gray-700 leading-relaxed">
                                <strong className="text-gray-900">Pilot took care of our 1099 filings, Delaware Franchise Tax filings, income tax filings, all of it.</strong>
                                <br />
                                Everything was handled seamlessly by their team, which enabled us to spend our time running the business rather than stressing over tax preparation.
                            </p>
                            <div className="flex gap-4 mt-6 items-center">
                                <img
                                    src="/grant-clearbrain.webp"
                                    loading="lazy"
                                    alt="Grant, COO of ClearBrain"
                                    className="w-12 h-12 rounded-full object-cover"
                                />
                                <div>
                                    <div className="font-semibold text-gray-900">Grant</div>
                                    <div className="text-sm text-gray-600">COO, ClearBrain</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    
                    {/* Heading */}
                    <div className="text-center pb-10">
                    <h2 className="text-3xl md:text-4xl font-bold">
                        Accurate, Compliant, and On Time
                    </h2>
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {TAX_PREPARATION_SERVICES.map((service, index) => (
                        <div
                        key={index}
                        className="bg-red-50/80 backdrop-blur-xl rounded-2xl p-10 group transition-all duration-500 cursor-pointer hover:-translate-y-2 hover:shadow-xl"
                        >
                        <div className="mb-6">
                            <Image
                            src={service.image}
                            alt={service.alt}
                            width={64}
                            height={64}
                            className="object-cover"
                            />
                        </div>

                        <h4 className="text-xl font-semibold mb-4">
                            {service.title}
                        </h4>

                        <p className="text-gray-600 leading-relaxed">
                            {service.description}
                        </p>
                        </div>
                    ))}
                    </div>
                </div>
            </section>

            <CallToAction
                heading="Focus on Your Business—We’ll Handle the Taxes"
                description=""
                buttonText="Talk to an Expert"
                buttonHref="/"
                imageSrc="/action-cta-image.jpg"
                imageAlt="Person at laptop"
            />

        </div>
    );
}