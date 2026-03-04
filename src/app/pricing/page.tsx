"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import FaqSection, { FAQ } from "@/components/FAQ";

const TABS = [
    { id: "tab1", label: "AI Bookkeeping" },
    { id: "tab2", label: "Fractional CFO" },
    { id: "tab3", label: "Taxes" },
    { id: "tab4", label: "Payroll" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const ANNUAL_DISCOUNT_PERCENT = 10;

const AI_BOOKKEEPING_PLANS = [
    { name: "Essential", monthly: 549, description: "Basic AI Bookkeeping for early-stage startups and small businesses with simple financial structures.", icon: "rocket" as const },
    { name: "Growth", monthly: 799, description: "More visibility, more control, and deeper financial insights for growing teams, agencies, and VC-backed startups.", icon: "growth" as const },
    { name: "Scale", custom: true, description: "Enterprise-grade finance operations for high-growth companies, finance teams, and businesses transitioning.", icon: "scale" as const },
] as const;

function formatPrice(value: number) {
    return value.toLocaleString("en-US", { maximumFractionDigits: 0 });
}

const AI_PLANS_INCLUDE = [
    { title: "AI Bookkeeping", description: "Always up-to-date books with real-time financial visibility in one dashboard." },
    { title: "AI Bill Payments", description: "Fast, seamless vendor payments—100% free." },
    { title: "AI Reimbursements", description: "Instant employee reimbursements at no cost." },
    { title: "AI Business Checking Accounts", description: "AI-powered business banking—secure, efficient, and built to scale." },
] as const;

const TAX_PLANS_INCLUDE = [
    "Dedicated tax concierge",
    "Federal income tax filing",
    "State corporate income tax filing",
] as const;

const COMPARISON_COLUMNS = [
    { id: "kandor", label: "Kandor AI", recommended: true },
    { id: "quickbooks", label: "QuickBooks", recommended: false },
    { id: "netsuite", label: "NetSuite", recommended: false },
] as const;

type ComparisonValue = "yes" | "no" | "partial" | "na";

const COMPARISON_ROWS: { feature: string; kandor: ComparisonValue; quickbooks: ComparisonValue; netsuite: ComparisonValue }[] = [
    { feature: "AI-powered bookkeeping", kandor: "yes", quickbooks: "no", netsuite: "no" },
    { feature: "Data consolidation", kandor: "yes", quickbooks: "no", netsuite: "yes" },
    { feature: "Scales with growth", kandor: "yes", quickbooks: "partial", netsuite: "yes" },
    { feature: "Affordable migration", kandor: "yes", quickbooks: "na", netsuite: "no" },
    { feature: "Transparent pricing", kandor: "yes", quickbooks: "yes", netsuite: "no" },
    { feature: "CFO-level insights", kandor: "yes", quickbooks: "no", netsuite: "yes" },
];

function ComparisonCell({ value }: { value: ComparisonValue }) {
    if (value === "yes") {
        return (
            <span className="inline-flex w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-green-500 items-center justify-center text-white flex-shrink-0 justify-self-end" aria-hidden>
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>
            </span>
        );
    }
    if (value === "no") {
        return (
            <span className="inline-flex w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-red-500 items-center justify-center text-white flex-shrink-0 justify-self-end" aria-hidden>
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
            </span>
        );
    }
    if (value === "partial") {
        return (
            <span className="inline-flex w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-amber-400 items-center justify-center text-amber-900 flex-shrink-0 justify-self-end" title="Partial" aria-hidden>
                <span className="text-xs font-bold">~</span>
            </span>
        );
    }
    return <span className="inline-flex rounded-full items-center justify-center flex-shrink-0 justify-self-end">N/A</span>;
}

const AI_BOOKKEEPING_FEATURES = [
    "A dedicated finance team",
    "AI-driven transaction processing",
    "Clean, audit-ready books",
    "Ongoing financial oversight",
    "Secure, compliant infrastructure",
    "Predictable monthly pricing",
  ];

export default function PricingPage() {
    const [activeTab, setActiveTab] = useState<TabId>("tab1");
    const [billingPeriod, setBillingPeriod] = useState<"annual" | "monthly">("annual");
    return (
        <div>
            {/* Hero: Built for the Missing Middle */}
            <section className="relative overflow-hidden flex items-center bg-red-50/80 py-16 md:py-20 lg:py-24">
                {/* Abstract blob shapes */}
                <div className="absolute -top-20 -right-20 h-140 w-140 bg-gradient-to-br from-red-400 to-orange-300 opacity-30 rounded-full"></div>
                <div className="absolute top-0 left-0 w-72 h-72 bg-red-500/20 rounded-full blur-3xl animate-pulse"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 xl:gap-16 items-center">
                        {/* Left column - Copy */}
                        <div className="relative z-10">
                            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">Pricing</h1>
                            <p className="mt-6 text-base md:text-md text-gray-600 leading-relaxed">Automate bookkeeping, reconcile accounts, and get CFO-grade insights using Kandor AI. Save time and scale confidently.</p>
                        </div>

                        {/* Right column - Image */}
                        <div className="relative w-full flex justify-end">
                            <div className="relative w-full rounded-3xl overflow-hidden shadow-lg">
                                <Image
                                src="/pricing.jpg"
                                alt="Pricing"
                                width={500}
                                height={500}
                                className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Tabs */}
            <section className="bg-gray-50 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Serving the Financial Missing Middle</h2>
                        <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mt-2">Resilience, clarity, and continuity as you scale.</h3>
                        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">Kandor AI helps companies reclaim 60+ hours a month by simplifying financial operations.</p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-2 sm:gap-4 border-b border-gray-200 my-8 sm:my-10">
                        {TABS.map((tab) => (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                                    activeTab === tab.id ? "text-red-700 border-red-700" : "text-zinc-600 border-transparent hover:text-red-700"
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Tab 1: AI Bookkeeping */}
                    <div className={activeTab === "tab1" ? "block" : "hidden"}>
                        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-10 lg:mb-12">
                            <div className="space-y-2 max-w-xl">
                                <h3 className="text-2xl font-bold text-gray-900">AI Bookkeeping</h3>
                                <p className="text-gray-600">Always up-to-date books, instant insights, and expert financial support—without managing multiple tools.</p>
                            </div>
                            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                                {billingPeriod === "annual" && (
                                    <span className="text-amber-600 text-sm font-semibold bg-amber-100 px-3 py-1 rounded-md">Save {ANNUAL_DISCOUNT_PERCENT}%</span>
                                )}
                                <div className="inline-flex p-1 bg-gray-200 rounded-full" role="group" aria-label="Billing period">
                                    <button
                                        type="button"
                                        onClick={() => setBillingPeriod("annual")}
                                        className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${billingPeriod === "annual" ? "bg-red-700 text-white" : "text-zinc-600 hover:text-zinc-900"}`}
                                    >
                                        Annually
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setBillingPeriod("monthly")}
                                        className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${billingPeriod === "monthly" ? "bg-red-700 text-white" : "text-zinc-600 hover:text-zinc-900"}`}
                                    >
                                        Monthly
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
                            {AI_BOOKKEEPING_PLANS.map((plan) => (
                                <div key={plan.name} className="bg-white rounded-2xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg transition-shadow flex flex-col">
                                    <div className="w-12 h-12 rounded-xl bg-red-800 flex items-center justify-center text-white mb-5">
                                        {plan.icon === "rocket" && <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>}
                                        {plan.icon === "growth" && <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0h.5a2.5 2.5 0 0010.5-3.935M12 12a4 4 0 01-4-4V5a2 2 0 012-2h2.945" /></svg>}
                                        {plan.icon === "scale" && <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
                                    </div>
                                    <h4 className="text-xl font-bold text-zinc-900 mb-3">{plan.name}</h4>
                                    {"custom" in plan && plan.custom ? (
                                        <div className="text-3xl font-extrabold text-zinc-900">Custom pricing</div>
                                    ) : "monthly" in plan ? (
                                        (() => {
                                            const monthlyPrice = plan.monthly;
                                            const annualPricePerMonth = Math.round(monthlyPrice * (1 - ANNUAL_DISCOUNT_PERCENT / 100));
                                            const isAnnual = billingPeriod === "annual";
                                            const displayPrice = isAnnual ? annualPricePerMonth : monthlyPrice;
                                            return (
                                                <>
                                                    <div className="mb-2">
                                                        <span className="text-zinc-400 text-sm">Starting at </span>
                                                        {isAnnual && (
                                                            <span className="text-zinc-400 line-through text-sm ml-0.5">${formatPrice(monthlyPrice)}</span>
                                                        )}
                                                    </div>
                                                    <div className="flex items-baseline gap-1 flex-wrap mb-1">
                                                        <span className="text-3xl font-extrabold text-zinc-900">${formatPrice(displayPrice)}</span>
                                                        <span className="text-zinc-600">/Monthly*</span>
                                                    </div>
                                                    <p className={`text-sm text-amber-600 mb-4 ${isAnnual ? "block" : "hidden"}`}>(Billed Annually)</p>
                                                    <p className={`text-sm text-amber-600 mb-4 ${!isAnnual ? "block" : "hidden"}`}>(Billed Monthly)</p>
                                                </>
                                            );
                                        })()
                                    ) : null}
                                    <p className="text-zinc-600 text-sm mb-6 flex-grow">{plan.description}</p>
                                    <div className="flex flex-col gap-2 mt-auto">
                                        <Link href="/" className="inline-flex justify-center items-center px-5 py-3 bg-red-800 text-white rounded-lg transition-colors hover:bg-red-900">Get a demo</Link>
                                        <Link href="/" className="inline-flex justify-center items-center px-5 py-3 bg-zinc-950 text-white rounded-lg transition-colors hover:bg-zinc-800">Get Started</Link>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-10">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">All Plans Include</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {AI_PLANS_INCLUDE.map((item) => (
                                    <div key={item.title} className="bg-white rounded-xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg hover:border-red-100 transition-all duration-300">
                                        <div className="text-xl font-bold text-zinc-900">{item.title}</div>
                                        <p className="text-zinc-600 max-w-xl mt-1">{item.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Tab 2: Fractional CFO */}
                    <div className={activeTab === "tab2" ? "block" : "hidden"}>
                        <div className="relative space-y-4 mb-10">
                            <h3 className="text-2xl font-bold text-gray-900">Fractional CFO</h3>
                            <p className="text-gray-600">Strategic financial leadership without the cost of a full-time executive.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
                            <div className="bg-white rounded-2xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg transition-shadow flex flex-col">
                                <div className="w-12 h-12 rounded-xl bg-red-800 flex items-center justify-center text-white mb-5">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                                </div>
                                <h4 className="text-xl font-bold text-zinc-900 mb-3">CFO Starter</h4>
                                <div className="mb-2">
                                    <span className="text-zinc-400 text-sm">Starting at </span>
                                    <span className="text-zinc-400 line-through text-sm">$1,500</span>
                                </div>
                                <div className="flex items-baseline gap-1 flex-wrap mb-1">
                                    <span className="text-3xl font-extrabold text-zinc-900">$1,350</span>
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
                                    <Link href="/" className="inline-flex justify-center items-center px-5 py-3 bg-red-800 text-white rounded-lg transition-colors hover:bg-red-900">Get a demo</Link>
                                    <Link href="/" className="inline-flex justify-center items-center px-5 py-3 bg-zinc-950 text-white rounded-lg transition-colors hover:bg-zinc-800">Get Started</Link>
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg transition-shadow flex flex-col">
                                <div className="w-12 h-12 rounded-xl bg-red-800 flex items-center justify-center text-white mb-5">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0h.5a2.5 2.5 0 0010.5-3.935M12 12a4 4 0 01-4-4V5a2 2 0 012-2h2.945" /></svg>
                                </div>
                                <h4 className="text-xl font-bold text-zinc-900 mb-3">CFO Growth</h4>
                                <div className="mb-2">
                                    <span className="text-zinc-400 text-sm">Starting at </span>
                                    <span className="text-zinc-400 line-through text-sm">$2,900</span>
                                </div>
                                <div className="flex items-baseline gap-1 flex-wrap mb-1">
                                    <span className="text-3xl font-extrabold text-zinc-900">$2,610</span>
                                    <span className="text-zinc-600">/Monthly*</span>
                                </div>
                                <p className="text-zinc-600 text-sm mb-2">+$6,000 setup fee</p>
                                <p className="text-sm text-amber-600 mb-4">(Annual Contract)</p>
                                <p className="text-zinc-600 text-sm mb-2">Everything in CFO Starter, plus:</p>
                                <ul className="list-disc list-inside space-y-1 text-zinc-600 text-sm mb-6">
                                    <li>Financial model with dynamic scenarios</li>
                                    <li>Monthly model updates</li>
                                    <li>Executive summary reporting</li>
                                    <li>Up to 6 hours of advisory support</li>
                                    <li>KPI tracking and performance insights</li>
                                </ul>
                                <div className="flex flex-col gap-2 mt-auto">
                                    <Link href="/" className="inline-flex justify-center items-center px-5 py-3 bg-red-800 text-white rounded-lg transition-colors hover:bg-red-900">Get a demo</Link>
                                    <Link href="/" className="inline-flex justify-center items-center px-5 py-3 bg-zinc-950 text-white rounded-lg transition-colors hover:bg-zinc-800">Get Started</Link>
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg transition-shadow flex flex-col">
                                <div className="w-12 h-12 rounded-xl bg-red-800 flex items-center justify-center text-white mb-5">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                </div>
                                <h4 className="text-xl font-bold text-zinc-900 mb-3">CFO Enterprise</h4>
                                <div className="text-3xl font-extrabold text-zinc-900">Custom pricing</div>
                                <p className="text-zinc-600 text-sm my-2">Everything in CFO Growth, plus:</p>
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
                                    <Link href="/" className="inline-flex justify-center items-center px-5 py-3 bg-red-800 text-white rounded-lg transition-colors hover:bg-red-900">Get a demo</Link>
                                    <Link href="/" className="inline-flex justify-center items-center px-5 py-3 bg-zinc-950 text-white rounded-lg transition-colors hover:bg-zinc-800">Get Started</Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tab 3: Taxes */}
                    <div className={activeTab === "tab3" ? "block" : "hidden"}>
                        <div className="relative space-y-4 mb-10">
                            <h3 className="text-2xl font-bold text-gray-900">Taxes</h3>
                            <p className="text-gray-600">End-to-end tax support, handled by experts—so you stay compliant, avoid penalties, and capture every eligible credit.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
                            <div className="bg-white rounded-2xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg transition-shadow flex flex-col">
                                <div className="w-12 h-12 rounded-xl bg-red-800 flex items-center justify-center text-white mb-5">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                                </div>
                                <h4 className="text-xl font-bold text-zinc-900 mb-3">Tax Starter</h4>
                                <div className="flex items-baseline gap-1 flex-wrap mb-1">
                                    <span className="text-3xl font-extrabold text-zinc-900">$2,499</span>
                                    <span className="text-zinc-600">/year</span>
                                </div>
                                <p className="text-zinc-600 text-sm my-6 flex-grow">For pre-revenue companies.</p>
                                <div className="flex flex-col gap-2 mt-auto">
                                    <Link href="/" className="inline-flex justify-center items-center px-5 py-3 bg-red-800 text-white rounded-lg transition-colors hover:bg-red-900">Get a demo</Link>
                                    <Link href="/" className="inline-flex justify-center items-center px-5 py-3 bg-zinc-950 text-white rounded-lg transition-colors hover:bg-zinc-800">Get Started</Link>
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg transition-shadow flex flex-col">
                                <div className="w-12 h-12 rounded-xl bg-red-800 flex items-center justify-center text-white mb-5">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0h.5a2.5 2.5 0 0010.5-3.935M12 12a4 4 0 01-4-4V5a2 2 0 012-2h2.945" /></svg>
                                </div>
                                <h4 className="text-xl font-bold text-zinc-900 mb-3">Tax Growth</h4>
                                <div className="flex items-baseline gap-1 flex-wrap mb-1">
                                    <span className="text-3xl font-extrabold text-zinc-900">$3,899</span>
                                    <span className="text-zinc-600">/year</span>
                                </div>
                                <p className="text-zinc-600 text-sm my-6 flex-grow">For companies generating up to $500K in revenue.</p>
                                <div className="flex flex-col gap-2 mt-auto">
                                    <Link href="/" className="inline-flex justify-center items-center px-5 py-3 bg-red-800 text-white rounded-lg transition-colors hover:bg-red-900">Get a demo</Link>
                                    <Link href="/" className="inline-flex justify-center items-center px-5 py-3 bg-zinc-950 text-white rounded-lg transition-colors hover:bg-zinc-800">Get Started</Link>
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg transition-shadow flex flex-col">
                                <div className="w-12 h-12 rounded-xl bg-red-800 flex items-center justify-center text-white mb-5">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                </div>
                                <h4 className="text-xl font-bold text-zinc-900 mb-3">Tax Enterprise</h4>
                                <div className="text-3xl font-extrabold text-zinc-900">Custom pricing</div>
                                <p className="text-zinc-600 text-sm my-6 flex-grow">For companies generating over $500K in revenue.</p>
                                <div className="flex flex-col gap-2 mt-auto">
                                    <Link href="/" className="inline-flex justify-center items-center px-5 py-3 bg-red-800 text-white rounded-lg transition-colors hover:bg-red-900">Get a demo</Link>
                                    <Link href="/" className="inline-flex justify-center items-center px-5 py-3 bg-zinc-950 text-white rounded-lg transition-colors hover:bg-zinc-800">Get Started</Link>
                                </div>
                            </div>
                        </div>

                        <div className="mt-10">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">All Plans Include</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {TAX_PLANS_INCLUDE.map((item) => (
                                    <div key={item} className="bg-white rounded-xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg hover:border-red-100 transition-all duration-300">
                                        <div className="text-xl font-bold text-zinc-900">{item}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Tab 4: Payroll */}
                    <div className={activeTab === "tab4" ? "block" : "hidden"}>
                        <div className="relative space-y-4 mb-10">
                            <h3 className="text-2xl font-bold text-gray-900">Payroll</h3>
                            <p className="text-gray-600">Accurate, compliant payroll—managed end to end by dedicated specialists.</p>
                        </div>

                        <div className="grid grid-cols-1 max-w-2xl">
                            <div className="bg-white rounded-2xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg transition-shadow">
                                <div className="w-12 h-12 rounded-xl bg-red-800 flex items-center justify-center text-white mb-5">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                                </div>
                                <h4 className="text-xl font-bold text-zinc-900 mb-3">Payroll Manager Service</h4>
                                <div className="mb-2">
                                    <span className="text-zinc-400 text-sm">Starting at </span>
                                </div>
                                <div className="flex items-baseline gap-1 flex-wrap mb-1">
                                    <span className="text-3xl font-extrabold text-zinc-900">$199</span>
                                    <span className="text-zinc-600">/Month</span>
                                </div>
                                <p className="text-sm text-amber-600 mb-4">(Annual contract)</p>
                                <ul className="list-disc list-inside space-y-1 text-zinc-600 text-sm mb-6">
                                    <li>Employee onboarding, terminations, and ongoing support</li>
                                    <li>Payroll system setup and management</li>
                                    <li>Multi-state and multi-jurisdiction compliance*</li>
                                </ul>
                                <div className="flex flex-col lg:flex-row gap-2">
                                    <Link href="/" className="inline-flex justify-center items-center px-5 py-3 bg-red-800 text-white rounded-lg transition-colors hover:bg-red-900">Get a demo</Link>
                                    <Link href="/" className="inline-flex justify-center items-center px-5 py-3 bg-zinc-950 text-white rounded-lg transition-colors hover:bg-zinc-800">Get Started</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* what you get with every plan */}
            <section className="relative py-16">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    {/* Heading */}
                    <div className="relative">
                        <h2 className="text-3xl md:text-4xl font-bold mb-2">What You Get With Every Plan</h2>
                        <p className="text-gray-600">Every plan includes:</p>
                    </div>

                    {/* Features Grid */}
                    <div className="mt-10">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
                            {AI_BOOKKEEPING_FEATURES.map((feature, index) => (
                            <div
                                key={index}
                                className="group flex items-center gap-4 bg-white rounded-xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg hover:border-red-100 hover:-translate-y-1 transition-all duration-300"
                            >
                                <span className="w-9 h-9 rounded-lg bg-red-100 text-red-700 font-bold text-sm flex items-center justify-center">
                                {index + 1}
                                </span>
                                <div className="text-xl font-bold text-zinc-900">
                                {feature}
                                </div>
                            </div>
                            ))}
                        </div>

                        <p className="text-gray-600 mt-4">No add-on charges for basic necessities.</p>
                    </div>
                </div>
            </section>

            {/* Kandor AI vs Traditional Accounting Tools */}
            <section className="relative py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-8 md:mb-10">
                        <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900">Kandor AI vs Traditional Accounting Tools</h2>
                        <p className="text-zinc-600 mt-2 max-w-2xl">See how Kandor AI compares to leading accounting platforms.</p>
                    </div>

                    <p className="text-sm font-medium text-zinc-500 mb-4 md:hidden">Features comparison</p>

                    {/* Mobile: card layout using data-mobile-label for each row */}
                    <div className="md:hidden space-y-4">
                        {COMPARISON_ROWS.map((row, idx) => (
                            <div key={row.feature} className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
                                <div
                                    className="px-4 py-3 font-semibold text-zinc-900 bg-gray-50 border-b border-gray-100"
                                    data-mobile-label="Feature"
                                >
                                    {row.feature}
                                </div>
                                <div className="divide-y divide-gray-100">
                                    <div className="grid grid-cols-2 px-4 py-3 bg-red-50/50" data-mobile-label="Kandor AI">
                                        <span className="text-sm font-medium text-zinc-700">
                                            Kandor AI
                                            <span className="text-[10px] font-bold text-red-700 uppercase tracking-wide bg-red-100 px-1.5 py-0.5 rounded">Recommended</span>
                                        </span>
                                        <ComparisonCell value={row.kandor} />
                                    </div>
                                    <div className="grid grid-cols-2 px-4 py-3" data-mobile-label="QuickBooks">
                                        <span className="text-sm font-medium text-zinc-700">QuickBooks</span>
                                        <ComparisonCell value={row.quickbooks} />
                                    </div>
                                    <div className="grid grid-cols-2 px-4 py-3" data-mobile-label="NetSuite">
                                        <span className="text-sm font-medium text-zinc-700">NetSuite</span>
                                        <ComparisonCell value={row.netsuite} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Desktop: table */}
                    <div className="hidden md:block overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                        <table className="w-full border-collapse" role="grid">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th scope="col" className="text-left py-4 px-4 sm:px-6 font-semibold text-zinc-900 bg-gray-50/80 min-w-[180px] sm:min-w-[200px]">
                                        Feature
                                    </th>
                                    {COMPARISON_COLUMNS.map((col) => (
                                        <th key={col.id} scope="col" className={`text-center py-4 px-4 sm:px-6 font-semibold text-zinc-900 whitespace-nowrap ${col.recommended ? "bg-red-50 border-l border-r border-gray-200" : "bg-gray-50/80"}`}>
                                            {col.recommended && (
                                                <span className="block text-xs font-bold text-red-700 uppercase tracking-wide mb-1">Recommended</span>
                                            )}
                                            <span className={col.recommended ? "text-red-800" : ""}>{col.label}</span>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {COMPARISON_ROWS.map((row, idx) => (
                                    <tr key={row.feature} className={`border-b border-gray-100 hover:bg-gray-50/50 transition-colors ${idx % 2 === 0 ? "bg-white" : "bg-gray-50/30"}`}>
                                        <td className="py-3 px-4 sm:px-6 text-zinc-700 font-medium min-w-[180px] sm:min-w-[200px]" data-label="Feature" data-mobile-label="Feature">
                                            {row.feature}
                                        </td>
                                        <td className="py-3 px-4 sm:px-6 text-center bg-red-50/30 border-l border-r border-gray-100" data-label="Kandor AI" data-mobile-label="Kandor AI">
                                            <ComparisonCell value={row.kandor} />
                                        </td>
                                        <td className="py-3 px-4 sm:px-6 text-center" data-label="QuickBooks" data-mobile-label="QuickBooks">
                                            <ComparisonCell value={row.quickbooks} />
                                        </td>
                                        <td className="py-3 px-4 sm:px-6 text-center" data-label="NetSuite" data-mobile-label="NetSuite">
                                            <ComparisonCell value={row.netsuite} />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <section className="py-12">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row gap-10">
                        <div className="relative basis-1/3">
                            <h2 className="text-2xl md:text-4xl font-bold text-gray-900">Frequently Asked Questions</h2>
                        </div>

                        <div className="basis-2/3">
                            <FAQ>
                                <FaqSection
                                    title="Is there a long-term contract?"
                                    content={`No. All plans are month-to-month.`}
                                />
                                <FaqSection
                                    title="Do you replace my accountant?"
                                    content={`No—Kandor AI complements and enhances financial operations with AI and expert support.`}
                                />
                                <FaqSection
                                    title="Can I start on QuickBooks and move to NetSuite later?"
                                    content={`Yes. Kandor AI is designed specifically to make that transition seamless and significantly less expensive.`}
                                />
                                <FaqSection
                                    title="Is pricing based on transactions or users?"
                                    content={`No. Pricing is based on your business needs—not per-seat or per-transaction fees.`}
                                />
                            </FAQ> 
                        </div>
                    </div>          
                </div>
            </section>

            {/* Get started with Kandor AI */}
            <section className="relative py-16 lg:py-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white pointer-events-none" aria-hidden />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
                    <div className="max-w-4xl mx-auto relative">
                        <div className="relative bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden transition-shadow duration-300 hover:shadow-2xl">
                            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-red-500 to-red-700 rounded-l-2xl z-10" aria-hidden />
                            <div className="absolute -top-24 -right-24 w-64 h-64 bg-red-100/50 rounded-full blur-3xl" aria-hidden />
                            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-red-50 rounded-full blur-2xl" aria-hidden />
                            <div className="relative px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 text-center">
                                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-900 mb-6 leading-tight">Get Started With Kandor AI</h2>
                                <p className="text-zinc-600 leading-relaxed">Schedule a free consultation to see how Kandor AI simplifies financial operations—without the cost, confusion, or complexity of traditional finance systems.</p>
                                <div className="flex justify-center flex-col mt-6 gap-1">
                                    <span className="text-base font-extrabold text-zinc-900 leading-tight">Finance, without friction.</span>
                                    <span className="text-base font-extrabold text-zinc-900 leading-tight">Built to scale.</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}