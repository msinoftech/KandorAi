import Image from "next/image";
import { testimonials } from "@/lib/testimonial";

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-20 lg:py-24">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12 md:mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            What customers think about Kandor AI
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-base md:text-lg text-gray-600 leading-relaxed">
          Running a business isn’t easy. These customer stories show how Kandor AI removes the burden of bookkeeping, giving teams more time, clarity, and confidence to focus on what matters most—growing their business.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-xl shadow-md border border-gray-100 p-6 lg:p-8 flex flex-col"
            >
              {/* Logo - centered at top */}
              <div className="flex justify-center">
                <Image
                  src={testimonial.logo}
                  alt={testimonial.logoAlt}
                  width={120}
                  height={60}
                  className="object-cover"
                />
              </div>
              {/* Quote - left-aligned */}
              <p className="text-gray-900 text-sm md:text-base leading-relaxed text-left flex-1">
                {testimonial.quote}
              </p>
              {/* Author - centered, bold */}
              <p className="mt-6 text-center font-bold text-gray-900">
                {testimonial.author}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
