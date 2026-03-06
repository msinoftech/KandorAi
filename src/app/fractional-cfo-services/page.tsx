import type { Metadata } from "next";
import Image from "next/image";
import { APP_NAME, BASE_URL, contactInfo } from "@/lib/config";
import CallToAction from "@/components/CallToAction";
import FaqSection, { FAQ } from "@/components/FAQ";
import Script from "next/script";

export const metadata: Metadata = {
  title: `${APP_NAME} | Fractional CFO Services`,
  description: "Strategic financial leadership without the full-time CFO cost. Kandor AI Fractional CFO services combine expert guidance with AI-powered analytics to help you plan, forecast, and scale with confidence.",
  keywords: [ "fractional CFO", "virtual CFO", "financial forecasting", "cash flow management", "strategic finance", "Kandor AI"],
  alternates: {
    canonical: `${BASE_URL}/fractional-cfo-services`,
  },
  openGraph: {
    title: `${APP_NAME} | Fractional CFO Services`,
    description: "Get senior-level financial strategy, forecasting, and cash flow management without hiring a full-time CFO. Kandor AI pairs experienced CFOs with real-time AI insights for growing companies.",
    url: `${BASE_URL}/fractional-cfo-services`,
    type: "website",
    siteName: APP_NAME,
    locale: "en_CA",
    images: [
      {
        url: `${BASE_URL}/fractional-CFO-services.jpg`,
        width: 1200,
        height: 630,
        alt: "Fractional CFO services for growing companies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: APP_NAME,
    creator: APP_NAME,
    title: `${APP_NAME} | Fractional CFO Services`,
    description: "See how Kandor AI’s Fractional CFO services help you plan, scale, and grow with expert guidance and AI-powered financial insights.",
    images: `${BASE_URL}/fractional-CFO-services.jpg`,
  },
};

const CFO_FEATURE_CARDS = [
    {
        img: "/financial-reporting.png",
        imgAlt: "Financial reporting",
        title: "Financial Analysis & Reporting",
        tagline: "Get a clear view of your financial performance.",
        bullets: ["Monitor key metrics, track KPIs", "Generate custom reports with real-time data"],
    },
    {
        img: "/forecasting.png",
        imgAlt: "Forecasting & financial planning",
        title: "Forecasting & Financial Planning",
        tagline: "Plan ahead with confidence.",
        bullets: ["Build detailed budgets", "Develop comprehensive financial forecasts.", "Identify growth opportunities with data-backed planning."],
    },
    {
        img: "/strategic-growth.png",
        imgAlt: "Strategic growth planning",
        title: "Strategic Growth Planning",
        tagline: "Turn insights into action.",
        bullets: ["Map your growth trajectory.", "Explore new markets.", "Make informed decisions around investments, expansion, and M&A."],
    },
    {
        img: "/cash-flow-management.png",
        imgAlt: "Cash flow management",
        title: "Cash Flow Management",
        tagline: "Stay in control of your cash.",
        bullets: ["Gain deep visibility into cash flow.", "Identify bottlenecks early.", "Implement strategies that improve efficiency."],
    },
] as const;

const WHY_CHOOSE_ITEMS = [
    { number: 1, title: "Built for Modern Businesses", description: "Not spreadsheets. Not outdated tools. A modern CFO experience powered by AI." },
    { number: 2, title: "Hands-On, Not Just Advisory", description: "We don't just tell you what to do—we help you execute." },
    { number: 3, title: "Flexible & Scalable", description: "Engage as you need. Scale up or down as your business evolves." },
    { number: 4, title: "One Platform, One Team", description: "Bookkeeping, reporting, and CFO strategy—fully integrated." },
] as const;

export default function FractionalCfoServices() {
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
            "url": `${BASE_URL}/fractional-cfo-services`,
            "name": "Fractional CFO Services for Growing Companies",
            "inLanguage": "en_CA",
            "description": "Strategic financial leadership—without the expense of hiring a full-time CFO. Fractional CFO services that combine human expertise with AI-enhanced financial analytics."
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
            "url": `${BASE_URL}/fractional-cfo-services`,
            "telephone": phone,
            "address": {
              "@type": "PostalAddress",
              "addressCountry": "Canada"
            },
            "serviceType": "Fractional CFO services, financial forecasting, and cash flow management",
            "areaServed": "Canada"
          }
        ]
    };

    return (
        <div>

            {/* Add Structured Data for Fractional CFO Services Page */}
            <Script id="fractional-cfo-services-schema" type="application/ld+json" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData, null, 2),}}/>

        
            {/* Hero: Fractional CFO Services for Growing Companies */}
            <section className="relative overflow-hidden flex items-center bg-red-50/80 py-16 md:py-20 lg:py-24">
                {/* Abstract blob shapes */}
                <div className="absolute -top-20 -right-20 h-140 w-140 bg-gradient-to-br from-red-400 to-orange-300 opacity-30 rounded-full"></div>
                <div className="absolute top-0 left-0 w-72 h-72 bg-red-500/20 rounded-full blur-3xl animate-pulse"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 xl:gap-16 items-center">
                        {/* Left column - Copy */}
                        <div className="relative z-10">
                            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">Fractional CFO Services for Growing Companies</h1>
                            <p className="mt-6 text-base md:text-lg text-gray-600 leading-relaxed">Strategic financial leadership—without the expense of hiring a full-time CFO. Our Fractional CFO services provide you with experienced CFOs who assist you in making strategic decisions, mastering financial forecasting and managing expansion for the future. Our combination of human expertise and AI enhanced financial analytics will provide clarity through every stage of growth.
                            </p>
                        </div>

                        {/* Right column - Image */}
                        <div className="relative w-full flex justify-end">
                            <div className="relative w-full rounded-3xl overflow-hidden shadow-lg">
                                <Image
                                src="/fractional-CFO-services.jpg"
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

            {/* Three Feature Cards Section */}
            <section id="features" className="py-16 md:py-20 lg:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Section Header */}
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Expert Financial Guidance at Every Step</h2>
                        <p className="text-lg text-gray-600 max-w-3xl mx-auto">From budgeting and forecasting to cash flow and growth strategy, Kandor delivers real-time insights and hands-on expertise where it matters most.</p>
                    </div>

                    {/* Feature Cards - flip on hover */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {CFO_FEATURE_CARDS.map((card) => (
                            <div key={card.title} className="group h-80 w-full [perspective:1000px]">
                                <div className="relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                                    {/* Front */}
                                    <div className="absolute inset-0 rounded-2xl bg-white shadow-lg flex flex-col p-6 [backface-visibility:hidden]">
                                        <div className="relative w-full mb-3">
                                            <Image
                                                src={card.img}
                                                alt={card.imgAlt}
                                                width={200}
                                                height={200}
                                                className="object-contain w-full h-full"
                                            />
                                        </div>
                                        <h5 className="text-lg font-semibold text-gray-900">{card.title}</h5>
                                        <p className="text-sm text-gray-600 mt-1">{card.tagline}</p>
                                    </div>
                                    {/* Back */}
                                    <div className="absolute inset-0 rounded-2xl bg-red-700 text-white shadow-lg p-6 flex flex-col justify-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
                                        <h5 className="text-lg font-semibold mb-3">{card.title}</h5>
                                        <ul className="list-disc list-inside space-y-1 text-sm">
                                            {card.bullets.map((bullet) => (
                                                <li key={bullet}>{bullet}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CallToAction
                heading="Strategic CFO Guidance, When You Need It"
                description="See how Kandor AI can help you plan, scale, and grow with confidence. Start with a free consultation. Get expert financial insight without the full-time cost."
                buttonText="Schedule a Consultation"
                buttonHref="/"
                imageSrc="/your-CFO-partner.png"
                imageAlt="Person at laptop"
            />

            {/* Why Choose Kandor */}
            <section className="relative overflow-hidden bg-gray-100 py-16 lg:py-24">
                <div className="absolute top-0 right-0 w-96 h-96 bg-red-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" aria-hidden />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Kandor for Fractional CFO Services?</h2>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 list-none p-0 m-0">
                        {WHY_CHOOSE_ITEMS.map((item) => (
                            <li
                                key={item.number}
                                className="group flex items-center gap-6 bg-white rounded-xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg hover:border-red-100 transition-all duration-300"
                            >
                                <span className="shrink-0 w-9 h-9 rounded-lg bg-red-100 text-red-700 font-bold text-sm flex items-center justify-center">
                                    {item.number}
                                </span>
                                <div className="min-w-0">
                                    <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                                    <p className="mt-1 text-gray-600">{item.description}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="py-12 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row gap-10">
                        <div className="basis-1/3 relative">
                            <h2 className="text-2xl md:text-4xl font-bold text-gray-900">Frequently Asked Questions</h2>
                        </div>

                        <div className="basis-2/3">
                            <FAQ>
                                <FaqSection
                                    title="What are the services offered by Fractional CFO of Kandor AI?"
                                    content={`Fractional CFO services offered from Kandor AI provide professional level CFO leadership in combination with financial insight powered through Artificial Intelligence. You will receive strategic guidance and support in forecasting, as well as decision support, all at a lower cost and without committing to having a full-time CFO.`}
                                />
                                <FaqSection
                                    title="What does the Fractional CFO from Kandor AI do?"
                                    content={`The Fractional CFO from Kandor AI will guide you through steps to evaluate financial health, cash management, growth planning, and accomplishing major milestones like fundraising or board reporting. They will also provide you with direct access to the Kandor AI platform and will use real-time data to assist in making decisions.`}
                                />
                                <FaqSection
                                    title="What makes Kandor AI different from traditional fractional CFO services?"
                                    content={`Most fractional CFOs rely on spreadsheets and reports that have lags between when the report was produced versus when it is needed to make a decision. Kandor AI has brought together Human CFO expertise and an AI operating layer so that an Insight can be in real-time, a Forecast can be more accurate, and a Decision can be made in a timely and confident manner.`}
                                />
                                <FaqSection
                                    title="When should I consider using Kandor AI fractional CFO services?"
                                    content={`Kandor AI is an ideal choice for a startup that is starting to incur more complex financial decisions (i.e., addressing burn rate, preparing for fundraising, increasing operations, and providing reports to investors). If you are seeking clarity on your financial situation and a strategic direction you should consider using Kandor AI fractional CFO services.`}
                                />
                                <FaqSection
                                    title="Can Kandor AI assist with fundraising and creating reports for investors?"
                                    content={`Definitely. Kandor AI provides you with investor-ready financial models, forecasts for your funding, and reports at the board-level. Your Fractional Chief Financial Officer will make certain that you have numbers that are clear, credible and as you expect them to be understood by investors.`}
                                />
                                <FaqSection
                                    title="What type of flexibility does Kandor AI have with their Fractional CFO services?"
                                    content={`Kandor AI will scale its services based on the needs of your business. Whether you require ongoing, strategic support or assistance with key events such as raising funds, audits or expanding, your level of engagement can be modified as your business changes.`}
                                />
                                <FaqSection
                                    title="Do I have to utilize Kandor AI bookkeeping when I use a Fractional CFO?"
                                    content={`Yes — and this is one of the benefits of using this service. Kandor AI provides Fractional CFOs that work directly on top of Kandor’s AI-driven bookkeeping and financial platform, so you will have a basis for making decisions that are formed based on clean, real-time, reliable data.`}
                                />
                                <FaqSection
                                    title="Why would someone use Kandor AI instead of hiring a full-time CFO?"
                                    content={`Because Kandor can provide you the same strategic dynamics as a Chief Financial Officer for a fraction of the cost. You will not have to commit to a long-term employee, but you will benefit from their expertise, AI-driven insights, and a scalable finance operating system.`}
                                />
                            
                            </FAQ>  
                        </div>
                    </div>         
                </div>
            </section>

        </div>
    );
}