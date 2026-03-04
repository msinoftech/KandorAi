import Link from "next/link";
import Image from "next/image";

export default function ProductSuite() {
  return (
    <section id="Products" className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">AI Bookkeeping is just the beginning</h2>
          <p className="mt-2 text-base md:text-md text-gray-600">Discover Kandor AI&apos;s product suite</p>
        </div>

        <div className="space-y-20">
          {/* Feature 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Image */}
            <div className="order-1 lg:order-2 relative group">
              <div className="relative bg-gradient-to-br from-red-50 via-orange-50/90 to-red-100/80 backdrop-blur-2xl rounded-3xl overflow-hidden p-6 lg:p-12 shadow-2xl border-2 border-red-200/50 group-hover:border-red-300/70 transition-all duration-500">
                <div className="absolute -top-24 -right-24 h-64 w-64 bg-gradient-to-br from-red-400 to-orange-400 opacity-30 rounded-full blur-3xl animate-float" />
                <div className="absolute -bottom-20 -left-20 h-56 w-56 bg-gradient-to-br from-orange-400 to-red-500 opacity-25 rounded-full blur-3xl animate-float-slow" />
                <div
                  className="absolute top-1/3 -right-12 h-32 w-32 bg-gradient-to-br from-red-300 to-pink-400 opacity-20 rounded-full blur-2xl animate-float"
                  style={{ animationDelay: "1.5s" }}
                />
                <div
                  className="absolute bottom-1/4 -left-8 h-28 w-28 bg-gradient-to-br from-orange-300 to-yellow-300 opacity-15 rounded-full blur-xl animate-float-slow"
                  style={{ animationDelay: "0.5s" }}
                />
                <div className="absolute inset-0 opacity-5">
                  <div
                    className="absolute top-0 left-0 w-full h-full"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(239, 68, 68, 0.1) 10px, rgba(239, 68, 68, 0.1) 20px)",
                    }}
                  />
                </div>
                <div className="absolute top-0 left-0 w-24 h-24 border-t-4 border-l-4 border-red-400/40 rounded-tl-3xl" />
                <div className="absolute bottom-0 right-0 w-24 h-24 border-b-4 border-r-4 border-orange-400/40 rounded-br-3xl" />
                <div className="absolute top-6 right-6 w-16 h-16 border-2 border-red-300/50 rounded-lg rotate-45 opacity-30 group-hover:rotate-90 group-hover:opacity-50 transition-all duration-700" />
                <div className="absolute bottom-8 left-6 w-12 h-12 border-2 border-orange-300/50 rounded-full opacity-25 group-hover:scale-125 group-hover:opacity-40 transition-all duration-700" />
                <div className="absolute top-1/2 left-4 w-8 h-8 bg-gradient-to-br from-red-400/30 to-orange-400/30 rounded-full blur-sm opacity-20 animate-float" />
                <div className="relative z-10 transform group-hover:scale-[1.03] transition-all duration-700">
                  <div className="absolute -inset-2 bg-gradient-to-r from-red-400/30 via-orange-400/30 to-red-400/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl border-4 border-white/80 group-hover:border-white transition-all duration-500">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-20 pointer-events-none" />
                    <Image
                      src="/financial-report.jpg"
                      alt="Kandor AI CFO"
                      width={600}
                      height={400}
                      className="w-full h-auto rounded-xl transform group-hover:scale-110 transition-transform duration-700 relative z-0 object-cover"
                    />
                  </div>
                  <div className="absolute -top-4 -right-4 bg-gradient-to-br from-red-500 to-orange-500 text-white rounded-full p-3 shadow-xl border-4 border-white transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 z-20">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-6 h-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            {/* Text */}
            <div className="space-y-4 order-2 lg:order-1">
              <span className="inline-block bg-red-100 text-red-800 text-sm font-semibold px-3 py-1 rounded-full">
                Approach
              </span>
              <h2 className="text-2xl font-bold text-gray-900">
                The Kandor Approach
              </h2>
              <h3 className="text-xl font-semibold text-gray-800">
                AI agents as an operating layer—not another tool
              </h3>
              <p className="text-gray-600">
                Kandor introduces AI agents that operate inside your workflows,
                handling repeatable processes while keeping humans in control.
              </p>
              <p className="text-gray-600">Our agents don&apos;t replace your team.</p>
              <p className="text-gray-600">They extend it.</p>
              <ul className="list-disc list-inside space-y-1 text-gray-600">
                <li>Execute tasks across systems</li>
                <li>Follow defined business rules</li>
                <li>Escalate decisions to humans when needed</li>
                <li>Learn from outcomes and feedback</li>
              </ul>
              <p className="text-gray-600">
                This is human-in-the-loop automation, designed for trust,
                control, and real results.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="order-1 relative bg-red-50/80 backdrop-blur-xl rounded-2xl overflow-hidden p-10">
              <div className="absolute -top-20 -right-20 h-140 w-140 bg-gradient-to-br from-red-400 to-orange-300 opacity-30 rounded-full" />
              <Image
                src="/ai_chat_3075.jpg"
                alt="Kandor AI bookkeeping"
                width={600}
                height={400}
                className="w-full rounded-xl shadow-lg transform hover:scale-105 transition duration-300 relative z-10 object-cover"
              />
            </div>
            <div className="space-y-4 order-2">
              <span className="inline-block bg-red-100 text-red-800 text-sm font-semibold px-3 py-1 rounded-full">
                Kandor AI bookkeeping
              </span>
              <h3 className="text-xl font-semibold text-gray-900">
                Simplify your bookkeeping
              </h3>
              <p className="text-gray-600">
                Give your business all the financial insight you need to succeed
                with one dashboard.
              </p>
              <ul className="list-disc list-inside space-y-1 text-gray-600">
                <li>Connect Your Accounts</li>
                <li>
                  Why not let Kandor AI do all the work with its auto-category
                </li>
                <li>Receive experts&apos; financial input to guarantee accuracy</li>
                <li>
                  Have access to your dashboards, reports, and key metrics in
                  real time
                </li>
              </ul>
              <Link
                href="/"
                className="inline-flex items-center mt-4 text-red-700 font-medium hover:underline"
              >
                See More
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="ml-2 w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="order-1 lg:order-2 relative group">
              <div className="relative bg-gradient-to-br from-red-50 via-orange-50/90 to-red-100/80 backdrop-blur-2xl rounded-3xl overflow-hidden p-6 lg:p-12 shadow-2xl border-2 border-red-200/50 group-hover:border-red-300/70 transition-all duration-500">
                <div className="absolute -top-24 -right-24 h-64 w-64 bg-gradient-to-br from-red-400 to-orange-400 opacity-30 rounded-full blur-3xl animate-float" />
                <div className="absolute -bottom-20 -left-20 h-56 w-56 bg-gradient-to-br from-orange-400 to-red-500 opacity-25 rounded-full blur-3xl animate-float-slow" />
                <div
                  className="absolute top-1/3 -right-12 h-32 w-32 bg-gradient-to-br from-red-300 to-pink-400 opacity-20 rounded-full blur-2xl animate-float"
                  style={{ animationDelay: "1.5s" }}
                />
                <div
                  className="absolute bottom-1/4 -left-8 h-28 w-28 bg-gradient-to-br from-orange-300 to-yellow-300 opacity-15 rounded-full blur-xl animate-float-slow"
                  style={{ animationDelay: "0.5s" }}
                />
                <div className="absolute inset-0 opacity-5">
                  <div
                    className="absolute top-0 left-0 w-full h-full"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(239, 68, 68, 0.1) 10px, rgba(239, 68, 68, 0.1) 20px)",
                    }}
                  />
                </div>
                <div className="absolute top-0 left-0 w-24 h-24 border-t-4 border-l-4 border-red-400/40 rounded-tl-3xl" />
                <div className="absolute bottom-0 right-0 w-24 h-24 border-b-4 border-r-4 border-orange-400/40 rounded-br-3xl" />
                <div className="absolute top-6 right-6 w-16 h-16 border-2 border-red-300/50 rounded-lg rotate-45 opacity-30 group-hover:rotate-90 group-hover:opacity-50 transition-all duration-700" />
                <div className="absolute bottom-8 left-6 w-12 h-12 border-2 border-orange-300/50 rounded-full opacity-25 group-hover:scale-125 group-hover:opacity-40 transition-all duration-700" />
                <div className="absolute top-1/2 left-4 w-8 h-8 bg-gradient-to-br from-red-400/30 to-orange-400/30 rounded-full blur-sm opacity-20 animate-float" />
                <div className="relative z-10 transform group-hover:scale-[1.03] transition-all duration-700">
                  <div className="absolute -inset-2 bg-gradient-to-r from-red-400/30 via-orange-400/30 to-red-400/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl border-4 border-white/80 group-hover:border-white transition-all duration-500">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-20 pointer-events-none" />
                    <Image
                      src="/ai_chat_3076.jpg"
                      alt="Pay your bills in seconds"
                      width={600}
                      height={400}
                      className="w-full h-auto rounded-xl transform group-hover:scale-110 transition-transform duration-700 relative z-0 object-cover"
                    />
                  </div>
                  <div className="absolute -top-4 -right-4 bg-gradient-to-br from-red-500 to-orange-500 text-white rounded-full p-3 shadow-xl border-4 border-white transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 z-20">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-6 h-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-4 order-2 lg:order-1">
              <span className="inline-block bg-red-100 text-red-800 text-sm font-semibold px-3 py-1 rounded-full">
                Kandor AI bill Payments
              </span>
              <h3 className="text-xl font-semibold text-gray-900">
                Pay your bills in seconds
              </h3>
              <p className="text-gray-600">
                Accelerate both local and global vendor payments using AI-driven
                invoice processing—at no extra cost.
              </p>
              <ul className="list-disc list-inside space-y-1 text-gray-600">
                <li>Upload your bills</li>
                <li>Let Kandor AI auto-capture bill details</li>
                <li>Set up multi-level approvals</li>
                <li>Your bills are paid promptly with same-day ACH transfers.</li>
              </ul>
              <Link
                href="/"
                className="inline-flex items-center mt-4 text-red-700 font-medium hover:underline"
              >
                See More
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="ml-2 w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </div>
          </div>

          {/* Feature 4 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="order-1 relative bg-red-50/80 backdrop-blur-xl rounded-2xl overflow-hidden p-10">
              <div className="absolute -top-20 -right-20 h-140 w-140 bg-gradient-to-br from-red-400 to-orange-300 opacity-30 rounded-full" />
              <Image
                src="/quantum-holdings_3078.jpg"
                alt="Pay your employees back faster"
                width={600}
                height={400}
                className="w-full rounded-xl shadow-lg transform hover:scale-105 transition duration-300 relative z-10 object-cover"
              />
            </div>
            <div className="space-y-4 order-2">
              <span className="inline-block bg-red-100 text-red-800 text-sm font-semibold px-3 py-1 rounded-full">
                Kandor AI Reimbursements
              </span>
              <h3 className="text-xl font-semibold text-gray-900">
                Pay your employees back faster
              </h3>
              <p className="text-gray-600">
                Reimburse your employees at lightning speed with AI-powered
                expense processing at no additional cost.
              </p>
              <ul className="list-disc list-inside space-y-1 text-gray-600">
                <li>Upload your receipt</li>
                <li>Let Kandor AI auto-capture receipt details</li>
                <li>Set up multi-level approvals</li>
                <li>Reimburse with same-day ACH</li>
              </ul>
              <Link
                href="/"
                className="inline-flex items-center mt-4 text-red-700 font-medium hover:underline"
              >
                See More
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="ml-2 w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
