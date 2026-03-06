'use client';

import React, { useState } from "react";

export interface BookkeepingTabProps {
  label: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  children: React.ReactNode;
}

interface BookkeepingTabsProps {
  heading: string;
  subheading: string;
  children: React.ReactNode;
}

export function BookkeepingTab(_props: BookkeepingTabProps) {
  // This component is used only as a data container for BookkeepingTabs.
  return null;
}

export default function BookkeepingTabs({
  heading,
  subheading,
  children,
}: BookkeepingTabsProps) {
  const tabs = React.Children.toArray(children).filter(
    (child): child is React.ReactElement<BookkeepingTabProps> =>
      React.isValidElement<BookkeepingTabProps>(child)
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const activeTab = tabs[activeIndex];

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {heading}
          </h2>
          <p className="text-lg text-gray-600">{subheading}</p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap justify-center gap-4 border-b border-gray-200 my-10">
          {tabs.map((tab, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`px-4 py-2 border-b-2 transition ${
                activeIndex === index
                  ? "text-red-700 border-red-700"
                  : "text-zinc-600 border-transparent hover:text-red-700"
              }`}
            >
              {tab.props.label}
            </button>
          ))}
        </div>

        {/* Active Tab Panel */}
        {activeTab && (
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <img
                src={activeTab.props.imageSrc}
                alt={activeTab.props.imageAlt}
                className="animate-float-slow rounded-3xl drop-shadow-xl transform hover:-translate-y-2 transition-all duration-500"
              />
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                {activeTab.props.title}
              </h3>
              <div className="space-y-3 text-gray-600">
                {activeTab.props.children}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

