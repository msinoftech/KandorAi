"use client";

import { useState } from "react";
import Link from "next/link";

const ANNUAL_DISCOUNT_PERCENT = 10;

const AI_BOOKKEEPING_PLANS = [
  {
    name: "Essential",
    monthly: 549,
    description:
      "Basic AI Bookkeeping for early-stage startups and small businesses with simple financial structures.",
    icon: "rocket" as const,
  },
  {
    name: "Growth",
    monthly: 799,
    description:
      "More visibility, more control, and deeper financial insights for growing teams, agencies, and VC-backed startups.",
    icon: "growth" as const,
  },
  {
    name: "Scale",
    custom: true,
    description:
      "Enterprise-grade finance operations for high-growth companies, finance teams, and businesses transitioning.",
    icon: "scale" as const,
  },
] as const;

function formatPrice(value: number) {
  return value.toLocaleString("en-US", { maximumFractionDigits: 0 });
}

const AI_PLANS_INCLUDE = [
  {
    title: "AI Bookkeeping",
    description:
      "Always up-to-date books with real-time financial visibility in one dashboard.",
  },
  {
    title: "AI Bill Payments",
    description: "Fast, seamless vendor payments—100% free.",
  },
  {
    title: "AI Reimbursements",
    description: "Instant employee reimbursements at no cost.",
  },
  {
    title: "AI Business Checking Accounts",
    description:
      "AI-powered business banking—secure, efficient, and built to scale.",
  },
] as const;

const TAX_PLANS_INCLUDE = [
  "Dedicated tax concierge",
  "Federal income tax filing",
  "State corporate income tax filing",
] as const;

const TABS = [
  { id: "tab1", label: "AI Bookkeeping" },
  { id: "tab2", label: "Fractional CFO" },
  { id: "tab3", label: "Taxes" },
  { id: "tab4", label: "Payroll" },
] as const;

type TabId = (typeof TABS)[number]["id"];

type PricingTabsProps = {
  heading: string;
  subheading: string;
  description: string;
  initialTabId?: TabId;
};

export default function PricingTabs({
  heading,
  subheading,
  description,
  initialTabId = "tab1",
}: PricingTabsProps) {
  const [activeTabId, setActiveTabId] = useState<TabId>(initialTabId);
  const [billingPeriod, setBillingPeriod] = useState<"annual" | "monthly">(
    "annual"
  );

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            {heading}
          </h2>
          <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mt-2">
            {subheading}
          </h3>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">{description}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 border-b border-gray-200 my-8 sm:my-10">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTabId(tab.id)}
              className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                activeTabId === tab.id
                  ? "text-red-700 border-red-700"
                  : "text-zinc-600 border-transparent hover:text-red-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: AI Bookkeeping */}
        <div className={activeTabId === "tab1" ? "block" : "hidden"}>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-10 lg:mb-12">
            <div className="space-y-2 max-w-xl">
              <h3 className="text-2xl font-bold text-gray-900">AI Bookkeeping</h3>
              <p className="text-gray-600">
                Always up-to-date books, instant insights, and expert financial
                support—without managing multiple tools.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              {billingPeriod === "annual" && (
                <span className="text-amber-600 text-sm font-semibold bg-amber-100 px-3 py-1 rounded-md">
                  Save {ANNUAL_DISCOUNT_PERCENT}%
                </span>
              )}
              <div
                className="inline-flex p-1 bg-gray-200 rounded-full"
                role="group"
                aria-label="Billing period"
              >
                <button
                  type="button"
                  onClick={() => setBillingPeriod("annual")}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                    billingPeriod === "annual"
                      ? "bg-red-700 text-white"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Annually
                </button>
                <button
                  type="button"
                  onClick={() => setBillingPeriod("monthly")}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                    billingPeriod === "monthly"
                      ? "bg-red-700 text-white"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Monthly
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
            {AI_BOOKKEEPING_PLANS.map((plan) => (
              <div
                key={plan.name}
                className="bg-white rounded-2xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg transition-shadow flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-red-800 flex items-center justify-center text-white mb-5">
                  {plan.icon === "rocket" && (
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                      />
                    </svg>
                  )}
                  {plan.icon === "growth" && (
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0h.5a2.5 2.5 0 0010.5-3.935M12 12a4 4 0 01-4-4V5a2 2 0 012-2h2.945"
                      />
                    </svg>
                  )}
                  {plan.icon === "scale" && (
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  )}
                </div>
                <h4 className="text-xl font-bold text-zinc-900 mb-3">
                  {plan.name}
                </h4>
                {"custom" in plan && plan.custom ? (
                  <div className="text-3xl font-extrabold text-zinc-900">
                    Custom pricing
                  </div>
                ) : "monthly" in plan ? (
                  (() => {
                    const monthlyPrice = plan.monthly;
                    const annualPricePerMonth = Math.round(
                      monthlyPrice * (1 - ANNUAL_DISCOUNT_PERCENT / 100)
                    );
                    const isAnnual = billingPeriod === "annual";
                    const displayPrice = isAnnual
                      ? annualPricePerMonth
                      : monthlyPrice;
                    return (
                      <>
                        <div className="mb-2">
                          <span className="text-zinc-400 text-sm">
                            Starting at{" "}
                          </span>
                          {isAnnual && (
                            <span className="text-zinc-400 line-through text-sm ml-0.5">
                              ${formatPrice(monthlyPrice)}
                            </span>
                          )}
                        </div>
                        <div className="flex items-baseline gap-1 flex-wrap mb-1">
                          <span className="text-3xl font-extrabold text-zinc-900">
                            ${formatPrice(displayPrice)}
                          </span>
                          <span className="text-zinc-600">/Monthly*</span>
                        </div>
                        <p
                          className={`text-sm text-amber-600 mb-4 ${
                            isAnnual ? "block" : "hidden"
                          }`}
                        >
                          (Billed Annually)
                        </p>
                        <p
                          className={`text-sm text-amber-600 mb-4 ${
                            !isAnnual ? "block" : "hidden"
                          }`}
                        >
                          (Billed Monthly)
                        </p>
                      </>
                    );
                  })()
                ) : null}
                <p className="text-zinc-600 text-sm mb-6 flex-grow">
                  {plan.description}
                </p>
                <div className="flex flex-col gap-2 mt-auto">
                  <Link
                    href="/"
                    className="inline-flex justify-center items-center px-5 py-3 bg-red-800 text-white rounded-lg transition-colors hover:bg-red-900"
                  >
                    Get a demo
                  </Link>
                  <Link
                    href="/"
                    className="inline-flex justify-center items-center px-5 py-3 bg-zinc-950 text-white rounded-lg transition-colors hover:bg-zinc-800"
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              All Plans Include
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {AI_PLANS_INCLUDE.map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg hover:border-red-100 transition-all duration-300"
                >
                  <div className="text-xl font-bold text-zinc-900">
                    {item.title}
                  </div>
                  <p className="text-zinc-600 max-w-xl mt-1">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tab 2: Fractional CFO */}
        <div className={activeTabId === "tab2" ? "block" : "hidden"}>
          <div className="relative space-y-4 mb-10">
            <h3 className="text-2xl font-bold text-gray-900">Fractional CFO</h3>
            <p className="text-gray-600">
              Strategic financial leadership without the cost of a full-time
              executive.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg transition-shadow flex flex-col">
              <div className="w-12 h-12 rounded-xl bg-red-800 flex items-center justify-center text-white mb-5">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-zinc-900 mb-3">
                CFO Starter
              </h4>
              <div className="mb-2">
                <span className="text-zinc-400 text-sm">Starting at </span>
                <span className="text-zinc-400 line-through text-sm">
                  $1,500
                </span>
              </div>
              <div className="flex items-baseline gap-1 flex-wrap mb-1">
                <span className="text-3xl font-extrabold text-zinc-900">
                  $1,350
                </span>
                <span className="text-zinc-600">/Monthly*</span>
              </div>
              <p className="text-zinc-600 text-sm mb-2">+$2,000 setup fee</p>
              <p className="text-sm text-amber-600 mb-4">(Annual Contract)</p>
              <ul className="list-disc list-inside space-y-1 text-zinc-600 text-sm mb-6">
                <li>Annual budgeting</li>
                <li>Budget vs. actual analysis</li>
                <li>12-month cash flow forecast</li>
              </ul>
              <div className="flex flex-col gap-2 mt-auto">
                <Link
                  href="/"
                  className="inline-flex justify-center items-center px-5 py-3 bg-red-800 text-white rounded-lg transition-colors hover:bg-red-900"
                >
                  Get a demo
                </Link>
                <Link
                  href="/"
                  className="inline-flex justify-center items-center px-5 py-3 bg-zinc-950 text-white rounded-lg transition-colors hover:bg-zinc-800"
                >
                  Get Started
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg transition-shadow flex flex-col">
              <div className="w-12 h-12 rounded-xl bg-red-800 flex items-center justify-center text-white mb-5">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0h.5a2.5 2.5 0 0010.5-3.935M12 12a4 4 0 01-4-4V5a2 2 0 012-2h2.945"
                  />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-zinc-900 mb-3">
                CFO Growth
              </h4>
              <div className="mb-2">
                <span className="text-zinc-400 text-sm">Starting at </span>
                <span className="text-zinc-400 line-through text-sm">
                  $2,900
                </span>
              </div>
              <div className="flex items-baseline gap-1 flex-wrap mb-1">
                <span className="text-3xl font-extrabold text-zinc-900">
                  $2,610
                </span>
                <span className="text-zinc-600">/Monthly*</span>
              </div>
              <p className="text-zinc-600 text-sm mb-2">+$6,000 setup fee</p>
              <p className="text-sm text-amber-600 mb-4">(Annual Contract)</p>
              <p className="text-zinc-600 text-sm mb-2">
                Everything in CFO Starter, plus:
              </p>
              <ul className="list-disc list-inside space-y-1 text-zinc-600 text-sm mb-6">
                <li>Financial model with dynamic scenarios</li>
                <li>Monthly model updates</li>
                <li>Executive summary reporting</li>
                <li>Up to 6 hours of advisory support</li>
                <li>KPI tracking and performance insights</li>
              </ul>
              <div className="flex flex-col gap-2 mt-auto">
                <Link
                  href="/"
                  className="inline-flex justify-center items-center px-5 py-3 bg-red-800 text-white rounded-lg transition-colors hover:bg-red-900"
                >
                  Get a demo
                </Link>
                <Link
                  href="/"
                  className="inline-flex justify-center items-center px-5 py-3 bg-zinc-950 text-white rounded-lg transition-colors hover:bg-zinc-800"
                >
                  Get Started
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg transition-shadow flex flex-col">
              <div className="w-12 h-12 rounded-xl bg-red-800 flex items-center justify-center text-white mb-5">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-zinc-900 mb-3">
                CFO Enterprise
              </h4>
              <div className="text-3xl font-extrabold text-zinc-900">
                Custom pricing
              </div>
              <p className="text-zinc-600 text-sm my-2">
                Everything in CFO Growth, plus:
              </p>
              <ul className="list-disc list-inside space-y-1 text-zinc-600 text-sm mb-6">
                <li>Advanced budgeting and financial modeling</li>
                <li>Management reporting package</li>
                <li>Detailed cash flow projections</li>
                <li>Metrics benchmarking</li>
                <li>Quarterly board meeting preparation</li>
                <li>Fundraising support</li>
                <li>Ad-hoc strategic finance projects</li>
              </ul>
              <div className="flex flex-col gap-2 mt-auto">
                <Link
                  href="/"
                  className="inline-flex justify-center items-center px-5 py-3 bg-red-800 text-white rounded-lg transition-colors hover:bg-red-900"
                >
                  Get a demo
                </Link>
                <Link
                  href="/"
                  className="inline-flex justify-center items-center px-5 py-3 bg-zinc-950 text-white rounded-lg transition-colors hover:bg-zinc-800"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Tab 3: Taxes */}
        <div className={activeTabId === "tab3" ? "block" : "hidden"}>
          <div className="relative space-y-4 mb-10">
            <h3 className="text-2xl font-bold text-gray-900">Taxes</h3>
            <p className="text-gray-600">
              End-to-end tax support, handled by experts—so you stay compliant,
              avoid penalties, and capture every eligible credit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg transition-shadow flex flex-col">
              <div className="w-12 h-12 rounded-xl bg-red-800 flex items-center justify-center text-white mb-5">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-zinc-900 mb-3">
                Tax Starter
              </h4>
              <div className="flex items-baseline gap-1 flex-wrap mb-1">
                <span className="text-3xl font-extrabold text-zinc-900">
                  $2,499
                </span>
                <span className="text-zinc-600">/year</span>
              </div>
              <p className="text-zinc-600 text-sm my-6 flex-grow">
                For pre-revenue companies.
              </p>
              <div className="flex flex-col gap-2 mt-auto">
                <Link
                  href="/"
                  className="inline-flex justify-center items-center px-5 py-3 bg-red-800 text-white rounded-lg transition-colors hover:bg-red-900"
                >
                  Get a demo
                </Link>
                <Link
                  href="/"
                  className="inline-flex justify-center items-center px-5 py-3 bg-zinc-950 text-white rounded-lg transition-colors hover:bg-zinc-800"
                >
                  Get Started
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg transition-shadow flex flex-col">
              <div className="w-12 h-12 rounded-xl bg-red-800 flex items-center justify-center text-white mb-5">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0h.5a2.5 2.5 0 0010.5-3.935M12 12a4 4 0 01-4-4V5a2 2 0 012-2h2.945"
                  />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-zinc-900 mb-3">
                Tax Growth
              </h4>
              <div className="flex items-baseline gap-1 flex-wrap mb-1">
                <span className="text-3xl font-extrabold text-zinc-900">
                  $3,899
                </span>
                <span className="text-zinc-600">/year</span>
              </div>
              <p className="text-zinc-600 text-sm my-6 flex-grow">
                For companies generating up to $500K in revenue.
              </p>
              <div className="flex flex-col gap-2 mt-auto">
                <Link
                  href="/"
                  className="inline-flex justify-center items-center px-5 py-3 bg-red-800 text-white rounded-lg transition-colors hover:bg-red-900"
                >
                  Get a demo
                </Link>
                <Link
                  href="/"
                  className="inline-flex justify-center items-center px-5 py-3 bg-zinc-950 text-white rounded-lg transition-colors hover:bg-zinc-800"
                >
                  Get Started
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg transition-shadow flex flex-col">
              <div className="w-12 h-12 rounded-xl bg-red-800 flex items-center justify-center text-white mb-5">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-zinc-900 mb-3">
                Tax Enterprise
              </h4>
              <div className="text-3xl font-extrabold text-zinc-900">
                Custom pricing
              </div>
              <p className="text-zinc-600 text-sm my-6 flex-grow">
                For companies generating over $500K in revenue.
              </p>
              <div className="flex flex-col gap-2 mt-auto">
                <Link
                  href="/"
                  className="inline-flex justify-center items-center px-5 py-3 bg-red-800 text-white rounded-lg transition-colors hover:bg-red-900"
                >
                  Get a demo
                </Link>
                <Link
                  href="/"
                  className="inline-flex justify-center items-center px-5 py-3 bg-zinc-950 text-white rounded-lg transition-colors hover:bg-zinc-800"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              All Plans Include
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {TAX_PLANS_INCLUDE.map((item) => (
                <div
                  key={item}
                  className="bg-white rounded-xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg hover:border-red-100 transition-all duration-300"
                >
                  <div className="text-xl font-bold text-zinc-900">{item}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tab 4: Payroll */}
        <div className={activeTabId === "tab4" ? "block" : "hidden"}>
          <div className="relative space-y-4 mb-10">
            <h3 className="text-2xl font-bold text-gray-900">Payroll</h3>
            <p className="text-gray-600">
              Accurate, compliant payroll—managed end to end by dedicated
              specialists.
            </p>
          </div>

          <div className="grid grid-cols-1 max-w-2xl">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-red-800 flex items-center justify-center text-white mb-5">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-zinc-900 mb-3">
                Payroll Manager Service
              </h4>
              <div className="mb-2">
                <span className="text-zinc-400 text-sm">Starting at </span>
              </div>
              <div className="flex items-baseline gap-1 flex-wrap mb-1">
                <span className="text-3xl font-extrabold text-zinc-900">
                  $199
                </span>
                <span className="text-zinc-600">/Month</span>
              </div>
              <p className="text-sm text-amber-600 mb-4">(Annual contract)</p>
              <ul className="list-disc list-inside space-y-1 text-zinc-600 text-sm mb-6">
                <li>Employee onboarding, terminations, and ongoing support</li>
                <li>Payroll system setup and management</li>
                <li>Multi-state and multi-jurisdiction compliance*</li>
              </ul>
              <div className="flex flex-col lg:flex-row gap-2">
                <Link
                  href="/"
                  className="inline-flex justify-center items-center px-5 py-3 bg-red-800 text-white rounded-lg transition-colors hover:bg-red-900"
                >
                  Get a demo
                </Link>
                <Link
                  href="/"
                  className="inline-flex justify-center items-center px-5 py-3 bg-zinc-950 text-white rounded-lg transition-colors hover:bg-zinc-800"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
