'use client';
import Image from "next/image";
import { useState } from "react";
import CallToAction from "@/components/CallToAction";
import FaqSection, { FAQ } from "@/components/FAQ";

export default function Aibookkeeping() {
    const [activeTab, setActiveTab] = useState('tab1');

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
                            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">AI Bookkeeping for Modern Businesses</h1>
                            <p className="mt-6 text-base md:text-lg text-gray-600 leading-relaxed">
                            Automate your bookkeeping, reconcile accounts effortlessly, and gain CFO-level clarity with Kandor AI. Spend less time on spreadsheets and more time growing with confidence.
                            </p>
                        </div>

                        {/* Right column - Image */}
                        <div className="relative w-full flex justify-end">
                            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-lg">
                                <Image
                                src="/ai-bookkeeping-for-modern-businesses.jpg"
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
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    {/* Section Header */}
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Bookkeeping, made simple</h2>
                        <p className="text-lg text-gray-600 max-w-3xl mx-auto">Stay in control of your finances with real-time visibility and a dedicated team that has your back.</p>
                    </div>

                    {/* Feature Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                        {/* Card 1 */}
                        <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col h-full">
                            <img src="/real-time-insights.png" alt="Real-time insights" className="w-full h-56 object-contain mb-4"/>
                            <div className="text-left">
                                <h5 className="text-xl font-semibold text-gray-900 mb-2">Real-time insights</h5>
                                <p className="text-gray-600">Your Profit & Loss, Balance Sheet, and Cash Flow update automatically—so you always know where you stand.</p>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col h-full">
                            <img src="/dedicated-experts.png" alt="Dedicated experts" className="w-full h-56 object-contain mb-4"/>
                            <div className="text-left">
                                <h5 className="text-xl font-semibold text-gray-900 mb-2">Dedicated experts</h5>
                                <p className="text-gray-600">Get tailored financial guidance, planning, and analysis from professionals who understand your business.</p>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col h-full">
                            <img src="/scales-with-you.png" alt="Scales with you" className="w-full h-56 object-contain mb-4"/>
                            <div className="text-left">
                                <h5 className="text-xl font-semibold text-gray-900 mb-2">Scales with you</h5>
                                <p className="text-gray-600">From early growth to scale, Kandor grows alongside your business—no migrations, no headaches.</p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Financial Infrastructure Section */}
            <section className="relative bg-white pb-16 md:pb-20 lg:pb-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="relative grid lg:grid-cols-2 gap-8 items-center">
                        {/* Left Content */}
                        <div className="relative">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Bridging the Financial Infrastructure Gap for the Missing Middle</h2>
                            <p className="text-lg text-gray-600 mb-6">Power your bookkeeping with AI-driven receipt capture, automated reconciliation, transaction optimization, and vendor verification—backed by a dedicated finance team.</p>
                            <div className="mt-6">
                                <a href="/" className="inline-block px-8 py-4 bg-red-700 text-white font-semibold rounded-xl hover:bg-red-800 transition-all">Schedule a Demo</a>
                            </div>
                        </div>

                        {/* Right Image */}
                        <div className="relative z-10">
                            <img src="/One-platform.-One-team.-All-your-AI-bookkeeping.jpg" alt="Person at laptop" className="w-full h-full object-cover animate-float-slow rounded-3xl drop-shadow-xl transform hover:-translate-y-2 transition-all duration-500"/>
                        </div>

                    </div>
                </div>
            </section>

            {/* tabs */}
            <section className="bg-gray-50 py-16">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Kandor AI-Powered Technology</h2>
                        <p className="text-lg text-gray-600">AI agents act as the operating layer, supporting smarter, faster bookkeeping at scale.</p>
                    </div>

                    {/* Tab Buttons */}
                    <div className="flex flex-wrap justify-center gap-4 border-b border-gray-200 my-10">
                        <button 
                            onClick={() => setActiveTab('tab1')}
                            className={`px-4 py-2 border-b-2 transition ${activeTab === 'tab1' ? 'text-red-700 border-red-700' : 'text-zinc-600 border-transparent hover:text-red-700'}`}
                        >
                            AI-Powered Financial Insights
                        </button>
                        <button 
                            onClick={() => setActiveTab('tab2')}
                            className={`px-4 py-2 border-b-2 transition ${activeTab === 'tab2' ? 'text-red-700 border-red-700' : 'text-zinc-600 border-transparent hover:text-red-700'}`}
                        >
                            AI-Powered Receipt Management
                        </button>
                        <button 
                            onClick={() => setActiveTab('tab3')}
                            className={`px-4 py-2 border-b-2 transition ${activeTab === 'tab3' ? 'text-red-700 border-red-700' : 'text-zinc-600 border-transparent hover:text-red-700'}`}
                        >
                            AI GPT
                        </button>
                        <button 
                            onClick={() => setActiveTab('tab4')}
                            className={`px-4 py-2 border-b-2 transition ${activeTab === 'tab4' ? 'text-red-700 border-red-700' : 'text-zinc-600 border-transparent hover:text-red-700'}`}
                        >
                            AI Audit Bot
                        </button>
                    </div>

                    {/* Tab Panels */}
                    <div className={`grid lg:grid-cols-2 gap-10 items-center ${activeTab === 'tab1' ? 'block' : 'hidden'}`}>
                        <div>
                            <img src="/financial-report.jpg" alt="Person at laptop" className="animate-float-slow rounded-3xl drop-shadow-xl transform hover:-translate-y-2 transition-all duration-500"/>
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">AI-Powered Financial Insights</h3>
                            <p className="text-gray-600">Your financial outlook is now centralized. The reporting of money coming in to you, money going out, what you own and what you owe are kept correct via real-time reporting.</p>
                            <p className="text-gray-600">Key Reports You Can Access Are: AR/AP Age, Income Statement, Balance Sheet, What Are My Expense By Category. This will give you all the information you need to make decisive business decisions on where you are today.</p>
                        </div>
                    </div>

                    <div className={`grid lg:grid-cols-2 gap-10 items-center ${activeTab === 'tab2' ? 'block' : 'hidden'}`}>
                        <div>
                            <img src="/quantum-holdings_3078.jpg" alt="Person at laptop" className="animate-float-slow rounded-3xl drop-shadow-xl transform hover:-translate-y-2 transition-all duration-500"/>
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">AI-Powered Receipt Management</h3>
                            <p className="text-gray-600">Make handling receipts easier for all your businesses, by automatically capturing, organizing and reconciling receipts accurately with little manual work or mistakes.</p>
                            <p className="text-gray-600">Manage multiple companies seamlessly, keep records audit-ready, and save your team hours each week so they can continue to grow your business rather than look for papers.</p>
                        </div>
                    </div>

                    <div className={`grid lg:grid-cols-2 gap-10 items-center ${activeTab === 'tab3' ? 'block' : 'hidden'}`}>
                        <div>
                            <img src="/ai_chat_3076.jpg" alt="Person at laptop" className="animate-float-slow rounded-3xl drop-shadow-xl transform hover:-translate-y-2 transition-all duration-500"/>
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">AI GPT</h3>
                            <p className="text-gray-600">Turn your questions into simple and clear answers instantly. For example, you can inquire about your financial status using language you'd understand, and you'll receive a simple summary of key financial metrics such as Revenue, Profitability, and Performance.</p>
                            <p className="text-gray-600">AI GPT will provide you with actionable insights from complicated financial data, which will allow you to make quicker, more informed decisions.</p>
                        </div>
                    </div>

                    <div className={`grid lg:grid-cols-2 gap-10 items-center ${activeTab === 'tab4' ? 'block' : 'hidden'}`}>
                        <div>
                            <img src="/new-conversation_3079.jpg" alt="Person at laptop" className="animate-float-slow rounded-3xl drop-shadow-xl transform hover:-translate-y-2 transition-all duration-500"/>
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">AI Audit Bot</h3>
                            <p className="text-gray-600">Make sure you are always prepared for an audit with peace of mind. The AI Audit Bot checks your financial information continuously, identifies issues, and verifies important figures to avoid missing anything.</p>
                            <p className="text-gray-600">Gain rapid responses to accounting queries, straightforward explanations of complicated numbers, and chief executive-level insights that aid your decision-making as you grow and comply with government regulations.</p>
                        </div>
                    </div>
                    
                </div>
            </section>

            <CallToAction
                heading="Automated Bookkeeping Powered by AI"
                description="Smarter automation that delivers accurate books and real-time financial clarity. 
                From AI-driven accounting automation to CFO-level visibility, you stay in control without manual work."
                buttonText="Schedule a Demo"
                buttonHref="/"
                imageSrc="/action-cta-image.jpg"
                imageAlt="Person at laptop"
            />

            <section className="py-12 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row gap-10">
                        <div className="basis-1/3 relative">
                            <h2 className="text-2xl md:text-4xl font-bold text-gray-900">Frequently Asked Questions</h2>
                        </div>

                        <div className="basis-2/3">
                            <FAQ>
                                <FaqSection
                                    title="What is a flatbed dispatcher?"
                                    content={`A flatbed dispatcher is responsible for sourcing and managing loads for flatbed or open-trailer trucks. They handle freight that exceeds standard size and shape, including oversized items and heavy machinery that require open transport. They also ensure compliance with safety and load requirements, negotiate freight rates, communicate with shippers and truck owners, and plan optimised routes. Adhering to DOT regulations and properly securing loads is essential for success in flatbed dispatching.`}
                                />
                                <FaqSection
                                    title="What is a step deck in trucking?"
                                    content={`A step deck, or drop deck, trailer is a flatbed with two deck levels designed to haul loads taller than the standard 8 feet, 6 inches height limit. With a legal clearance of up to 10 feet, step decks are suitable for transporting heavy equipment, machinery, or oversized freight that cannot fit on a traditional flatbed.`}
                                />
                                <FaqSection
                                    title="Does a flatbed pay more than a dry van?"
                                    content={`With the complex challenges of safety regulations, secure loads, and handling heavy or oversized cargo, Flatbed drivers earn more than dry van drivers. Market trends, region, demand, weather, and loading conditions can impact the margins.`}
                                />
                                <FaqSection
                                    title="How much weight can a step deck carry?"
                                    content={`The weight a step deck can carry depends on federal and state regulations, axle configuration, and trailer length. Generally, a standard step deck trailer measuring 48 to 53 feet can support up to 48,000 pounds of freight. Its 10-foot height capacity exceeds the legal limit of standard flatbeds.`}
                                />
                            </FAQ>  
                        </div>         
                    </div>
                </div>
            </section>

        </div>
    );
}