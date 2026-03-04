import Image from "next/image";
import HeroSection from "@/components/HeroSection";
import LogoSlider from "@/components/LogoSlider";
import ProductSuite from "@/components/ProductSuite";
import GrowBusiness from "@/components/GrowBusiness";
import SaveTimeMoney from "@/components/SaveTimeMoney";
import Testimonials from "@/components/Testimonials";
import CallToAction from "@/components/CallToAction";

const services = [
  {
    title: "Fractional CFO",
    description: "Strategic financial planning designed for modern growth.",
    icon: ( '/graph.png' ),
  },
  {
    title: "Tax Accountant",
    description: "Stay compliant and maximize your credits with ease.",
    icon: ( '/tax-compliance.png' ),
  },
  {
    title: "Payroll",
    description: "Hassle-free payroll processing, powered by experts.",
    icon: ( '/salary.png' ),
  },
];

export default function Home() {
  return (
    <div>

      <HeroSection />

      <section className="py-16 md:py-20 lg:py-24">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Heading */}
          <div className="text-center mb-12 md:mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">Services trusted by growing businesses</h2>
            <p className="text-base md:text-md text-gray-600 leading-relaxed">AI-first bookkeeping + human review so your books are accurate and audit-ready.</p>
          </div>

          {/* Service Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service) => (
              <div key={service.title} className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow p-6 lg:p-8 flex gap-4">
                <div className="flex-shrink-0"><Image src={service.icon} alt={service.title} width={50} height={50} /></div>
                <div className="min-w-0">
                  <h3 className="font-bold text-gray-900 text-lg md:text-xl">{service.title}</h3>
                  <p className="mt-2 text-gray-600 text-sm md:text-base leading-relaxed">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-br from-red-50 via-white to-red-100 py-16 md:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 xl:gap-16 items-center">
            {/* Left column - Text (first on mobile, left on desktop) */}
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">The Problem: The Missing Middle</h2>
              <p className="mt-2 text-lg md:text-md font-semibold text-gray-900">Where modern businesses get stuck</p>
              <p className="mt-4 text-base md:text-md text-gray-700 leading-relaxed">The Missing Middle is where execution breaks down.</p>
              <ul className="mt-4 space-y-1 text-base md:text-md text-gray-700 leading-relaxed list-disc pl-5">
                <li>Traditional software stops at dashboards and alerts</li>
                <li>Enterprise platforms are costly and slow to implement</li>
                <li>Teams are overloaded with manual, repetitive work</li>
                <li>AI tools generate answers but don&apos;t take action</li>
              </ul>
              <p className="mt-6 text-base md:text-md text-gray-700 leading-relaxed">This leaves fast-growing companies stuck between ambition and execution. Kandor was built specifically for this gap.</p>
            </div>

            {/* Right column - Image with peachy gradient halo */}
            <div className="relative w-full shrink-0">
              <div className="relative bg-red-50/80 backdrop-blur-xl rounded-2xl overflow-hidden p-10 w-full h-full">
                  <div className="absolute -top-20 -right-20 h-140 w-140 bg-gradient-to-br from-red-400 to-orange-300 opacity-30 rounded-full"></div>
                  <Image src="/problem-missing-middle.jpg" alt="Business professionals collaborating in an office, reviewing data on a tablet" width={500} height={500} className="w-full rounded-xl shadow-lg transform hover:scale-105 transition duration-300 relative z-10 object-cover" priority={false}/>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProductSuite />

      <LogoSlider />

      <GrowBusiness />

      <SaveTimeMoney />

      <Testimonials />

      <CallToAction
        heading="Ready to see Kandor AI in action?"
        description="Discover how AI Bookkeeping saves you time and money, so you can concentrate on growing your business."
        buttonText="Schedule a Demo"
        buttonHref="/"
        imageSrc="/action-cta-image.jpg"
        imageAlt="Person at laptop"
      />
      
    </div>
  );
}
