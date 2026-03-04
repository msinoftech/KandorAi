import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="pt-16 md:pt-20">
      {/* Subtle red gradient from top left */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-red-50/60 via-red-50/20 to-transparent pointer-events-none" />
      <div className="absolute top-0 left-0 w-72 h-72 bg-red-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse-slow"></div>
      <div className="absolute right-0 bottom-0 w-72 h-72 bg-red-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse-slow"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center">
          {/* Left Column - Text & CTAs */}
          <div className="flex flex-col order-2 lg:order-1">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-bold text-gray-900">
              AI Agents Built for{" "}
              <span className="text-red-700">the Missing Middle</span>
            </h1>

            <p className="mt-4 md:mt-6 text-base md:text-md text-gray-600 max-w-xl leading-relaxed">
              Kandor AI agents are autonomous, task-oriented digital workers designed to operate within real business workflows—under human guidance.
            </p>

            <div className="mt-6 md:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Link
                href="#demo"
                className="inline-flex justify-center items-center px-6 py-3.5 bg-red-700 text-white font-medium rounded-lg hover:bg-red-700 transition-colors text-sm md:text-base"
              >
                Schedule a free demo
              </Link>
              <Link
                href="#learn-more"
                className="inline-flex justify-center items-center px-6 py-3.5 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-colors text-sm md:text-base"
              >
                Learn More
              </Link>
            </div>

            {/* Feature Cards */}
            <div className="mt-8 md:mt-10 grid sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-gray-900 text-base md:text-lg">Save Time</h3>
                <p className="mt-1 text-sm md:text-base text-gray-600">Automated reconciliation and categorization.</p>
              </div>
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-gray-900 text-base md:text-lg">Expert Support</h3>
                <p className="mt-1 text-sm md:text-base text-gray-600">Certified accountants available on demand.</p>
              </div>
            </div>
          </div>

          {/* Right Column - Dashboard Mockup (Light mode) */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[540px] lg:max-w-[600px] xl:max-w-[640px]">
              <div className="relative rounded-2xl bg-white text-gray-900 shadow-2xl border border-gray-200 overflow-hidden">
                {/* Background accents */}
                <div className="pointer-events-none absolute -top-16 -right-10 h-40 w-40 rounded-full bg-red-100/70 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-emerald-100/70 blur-3xl" />

                {/* Mockup Header */}
                <div className="relative flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-gradient-to-r from-white via-gray-50 to-gray-100 backdrop-blur-sm">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-red-50 text-red-700 ring-1 ring-red-100 text-[11px] font-semibold">
                      KA
                    </span>
                    <div className="flex flex-col">
                      <span className="font-semibold text-xs sm:text-sm tracking-tight text-gray-900">
                        kandorAI Controller
                      </span>
                      <span className="text-[10px] text-gray-500">
                        Autonomous finance command center
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="hidden sm:flex items-center gap-1 rounded-full border border-emerald-100 bg-emerald-50 px-2 py-1 text-[10px] text-emerald-700">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Live books
                    </div>
                    <div className="flex -space-x-2">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-gray-200 bg-gray-100 text-[10px] text-gray-800">
                        JD
                      </span>
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-red-100 bg-red-600 text-[10px] text-white">
                        AI
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating KPI pill */}
                <div className="absolute -right-4 top-12 z-20 hidden sm:block">
                  <div className="rounded-xl bg-white text-gray-900 shadow-lg shadow-red-500/10 border border-gray-200 px-3 py-2 text-xs">
                    <p className="text-[10px] uppercase tracking-[0.12em] text-gray-500">
                      Time saved this quarter
                    </p>
                    <p className="mt-1 text-base font-bold text-gray-900">
                      82 hrs
                    </p>
                    <p className="text-[10px] text-emerald-600 font-medium">
                      +18% vs last quarter
                    </p>
                  </div>
                </div>

                {/* Dashboard Content */}
                <div className="relative px-4 py-3 sm:px-5 sm:py-4">
                  <div className="grid grid-cols-5 gap-3">
                    {/* Left: metrics & charts */}
                    <div className="col-span-5 md:col-span-3 flex flex-col gap-3">
                      {/* Primary metric cards */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <p className="text-[10px] uppercase tracking-[0.16em] text-gray-500">
                                Cash position
                              </p>
                              <p className="mt-1 text-xs sm:text-sm font-semibold text-gray-900">
                                $3.8M
                              </p>
                            </div>
                            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-100 bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                              +12.3%
                            </span>
                          </div>
                          {/* Sparkline */}
                          <div className="mt-2 flex items-end gap-0.5 h-8">
                            <div className="flex-1 rounded-t-full bg-emerald-100 h-2" />
                            <div className="flex-1 rounded-t-full bg-emerald-200 h-4" />
                            <div className="flex-1 rounded-t-full bg-emerald-400 h-6" />
                            <div className="flex-1 rounded-t-full bg-emerald-200 h-4" />
                            <div className="flex-1 rounded-t-full bg-emerald-500 h-7" />
                          </div>
                          <div className="mt-1 flex justify-between text-[9px] text-gray-400">
                            <span>Feb</span>
                            <span>Mar</span>
                            <span>Apr</span>
                            <span>May</span>
                            <span>Jun</span>
                          </div>
                        </div>

                        <div className="rounded-xl border border-red-200 bg-gradient-to-br from-red-600 via-red-500 to-red-400 px-3 py-2.5 text-white">
                          <p className="text-[10px] uppercase tracking-[0.16em] text-red-50">
                            Runway
                          </p>
                          <p className="mt-1 text-xs sm:text-sm font-semibold">
                            19.4 months
                          </p>
                          <div className="mt-2 h-1.5 w-full rounded-full bg-red-400/50">
                            <div className="h-full w-3/5 rounded-full bg-white" />
                          </div>
                          <div className="mt-1 flex items-center justify-between text-[9px] text-red-50/90">
                            <span>Burn: -$182k / mo</span>
                            <span className="inline-flex items-center gap-1">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                              Healthy
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Secondary metrics row */}
                      <div className="grid grid-cols-3 gap-3">
                        <div className="rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-2">
                          <p className="text-[10px] text-gray-500">Receivables</p>
                          <p className="text-xs font-semibold text-gray-900">$426k</p>
                          <p className="mt-0.5 text-[10px] text-emerald-600">
                            94% collected on time
                          </p>
                        </div>
                        <div className="rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-2">
                          <p className="text-[10px] text-gray-500">Payables</p>
                          <p className="text-xs font-semibold text-gray-900">$319k</p>
                          <p className="mt-0.5 text-[10px] text-amber-600">
                            6 invoices flagged
                          </p>
                        </div>
                        <div className="rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-2">
                          <p className="text-[10px] text-gray-500">AI accuracy</p>
                          <div className="mt-0.5 flex items-center justify-between">
                            <p className="text-xs font-semibold text-gray-900">88.4%</p>
                            <span className="inline-flex rounded-full bg-emerald-50 px-1.5 py-0.5 text-[9px] text-emerald-700 border border-emerald-100">
                              +3.1%
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right: AI assistant timeline */}
                    <div className="col-span-5 md:col-span-2 flex flex-col gap-2.5 rounded-xl border border-gray-200 bg-gray-50 px-3 py-3">
                      <div className="flex items-center justify-between">
                        <p className="text-[10px] uppercase tracking-[0.16em] text-gray-500">
                          AI Controller
                        </p>
                        <span className="rounded-full border border-emerald-100 bg-emerald-50 px-2 py-0.5 text-[9px] text-emerald-700">
                          3 tasks in progress
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        <div className="flex gap-2">
                          <div className="mt-1 h-5 w-5 flex-shrink-0 rounded-full bg-red-600 text-[10px] text-white flex items-center justify-center">
                            AI
                          </div>
                          <div className="flex-1 rounded-lg bg-red-50 px-2.5 py-1.5 text-[11px] text-gray-800">
                            I found <span className="font-semibold">$42,310</span> in duplicate
                            SaaS spend and prepared a summary for review.
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <div className="mt-1 h-5 w-5 flex-shrink-0 rounded-full bg-gray-100 text-[10px] text-gray-800 flex items-center justify-center">
                            JD
                          </div>
                          <div className="flex-1 rounded-lg border border-dashed border-gray-300 bg-white px-2.5 py-1.5 text-[11px] text-gray-800">
                            Approve the plan and reduce all non-critical renewals by 15%.
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <div className="mt-1 h-5 w-5 flex-shrink-0 rounded-full bg-emerald-500 text-[10px] text-white flex items-center justify-center">
                            AI
                          </div>
                          <div className="flex-1 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[11px] text-emerald-800">
                            Done. New burn rate improves runway by{" "}
                            <span className="font-semibold">+3.2 months</span>.
                          </div>
                        </div>
                      </div>

                      <div className="mt-1 flex items-center justify-between gap-2 rounded-full border border-gray-300 bg-white px-2 py-1.5">
                        <span className="text-[10px] text-gray-500">
                          Ask Kandor to analyze your Q3 forecast…
                        </span>
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gray-900 text-[10px] font-semibold text-white">
                          →
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
