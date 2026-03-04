import Link from "next/link";

const stageItems = [
  {
    id: 1,
    badge: "Pre-Seed & Bootstrapped",
    title: "Lay the Right Financial Foundation",
    images: [
      { src: "/Home-tab-1-2.png", alt: "Pre-Seed & Bootstrapped", z: "z-20", translate: "" },
      { src: "/Home-tab-1-3.png", alt: "Pre-Seed & Bootstrapped", z: "z-10", translate: "-translate-y-6" },
    ],
    bullets: [
      "Track expenses from day one with Kandor AI.",
      "Understand where your money goes, how quickly you spend it, and what causes burn rate.",
      "Track and organize expenses in real time from one intelligent dashboard.",
      "Track net burn and top spending categories. Keep your finances in check while fueling growth and optimizing tax deductions.",
    ],
  },
  {
    id: 2,
    badge: "Early Stage",
    title: "Grow with Confidence",
    images: [
      { src: "/Home-tab-5-3.png", alt: "Seed Stage", z: "z-10", translate: "-translate-y-6" },
      { src: "/Home-tab-4-3.png", alt: "Seed Stage", z: "z-20", translate: "" },
    ],
    bullets: [
      "During the early stage of your company, gaining visibility and control is most important.",
      "Real-time metrics tracking for all of your critical financial KPIs.",
      "Simple tracking of operational expenses.",
      "One dashboard to view consolidated accounts, as well as card balances.",
      "Have automated reporting to keep your board informed.",
    ],
  },
  {
    id: 3,
    badge: "Series A",
    title: "Accelerate Growth",
    images: [
      { src: "/Home-tab-3-2.png", alt: "Series A", z: "z-20", translate: "" },
      { src: "/Home-tab-3-3.png", alt: "Series A", z: "z-10", translate: "-translate-y-6" },
    ],
    bullets: [
      "Real-time visibility allows you to track your actual spend against your budget.",
      "Feel confident in your ability to analyze revenue and operational performance.",
      "Use one platform to manage your accounts and cash.",
      "Stay ahead of aging payables by monitoring your accounts payable on a regular basis.",
      "Maintain your compliance status and remain audit-ready as your organization grows.",
    ],
  },
  {
    id: 4,
    badge: "Series C+",
    title: "Lead Global Operations",
    images: [
      { src: "/Home-tab-5-2.png", alt: "Series C+", z: "z-20", translate: "" },
      { src: "/Home-tab-5-3.png", alt: "Series C+", z: "z-10", translate: "-translate-y-6" },
    ],
    bullets: [
      "Run global operations with Series C+–ready capabilities.",
      "Gain clear visibility into revenue and operating expenses.",
      "Enable advanced, multi-entity and global reporting.",
      "Strengthen governance and financial controls.",
      "Scale internationally with confidence and consistency.",
    ],
  },
];

export default function GrowBusiness() {
  return (
    <section id="grow-section" className="relative py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Practical AI. Measurable impact.
          </h2>
          <p className="mt-2 text-base sm:text-lg text-gray-600">
            Designed for real-world operations
          </p>
        </div>

        <div className="relative space-y-12 sm:space-y-16 lg:space-y-20">
          {stageItems.map((stage, index) => {
            // Row 1, 3, 5...: content left, image right. Row 2, 4, 6...: image left, content right.
            const isContentLeft = index % 2 === 0;
            const textOrder = isContentLeft ? "lg:order-1" : "lg:order-2";
            const imageOrder = isContentLeft ? "lg:order-2" : "lg:order-1";
            const isLast = index === stageItems.length - 1;

            return (
            <div
              key={stage.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center ${!isLast ? "border-b border-gray-200 pb-12 sm:pb-16 lg:pb-12" : ""}`}
            >
              {/* Text Content */}
              <div className={`order-2 ${textOrder} space-y-4`}>
                <span className="inline-block bg-red-100 text-red-800 text-sm font-semibold px-3 py-1 rounded-full">
                  {stage.badge}
                </span>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
                  {stage.title}
                </h3>
                <ul className="space-y-2 text-gray-600 text-sm sm:text-base leading-relaxed list-disc list-inside">
                  {stage.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
                <Link
                  href="/"
                  className="inline-flex items-center mt-4 text-red-700 hover:text-red-800 font-medium rounded-lg transition"
                >
                  Get demo
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="ml-2 w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                  >
                    <path d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>

              {/* Image */}
              <div
                className={`order-1 ${imageOrder} relative grid grid-cols-2 gap-6`}
              >
                {stage.images.map((img, i) => (
                  <img
                    key={i}
                    src={img.src}
                    alt={img.alt}
                    className={`relative ${img.z} rounded-xl transform hover:scale-105 transition duration-300 ${i === 1 ? "shadow-2xl " + img.translate : "shadow-xl"}`}
                  />
                ))}
              </div>
            </div>
          );
          })}
        </div>
      </div>
    </section>
  );
}
