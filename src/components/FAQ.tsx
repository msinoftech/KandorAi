"use client";
import React, { useState } from "react";

interface FaqSectionProps {
  title: string;
  content?: string;
  open?: boolean;
  onToggle?: () => void;
}

const FaqSection: React.FC<FaqSectionProps> = ({
  title,
  content,
  open: controlledOpen,
  onToggle,
}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = controlledOpen !== undefined && onToggle !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  const handleToggle = isControlled ? onToggle : () => setInternalOpen(!internalOpen);
  return (
    <div
      className={`rounded-xl border transition-colors duration-200 ${
        open ? "border-red-600 bg-red-50" : "border-gray-200 bg-white hover:border-red-200"
      }`}
    >
      <button
        type="button"
        className={`flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-base md:text-lg font-semibold rounded-xl ${
          open ? "text-red-700" : "text-gray-900"
        }`}
        onClick={handleToggle}
      >
        <span className="flex-1">{title}</span>
        <span
          className={`flex-shrink-0 text-red-700 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>
      <div
        role="region"
        className={`overflow-hidden transition-[max-height] duration-200 ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="px-6 pb-4 pt-0 text-sm md:text-base text-gray-700 leading-relaxed">
          {content}
        </div>
      </div>
    </div>
  );
};

interface FAQProps {
  children: React.ReactNode;
}

function FAQ({ children }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <section id="faq">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-3">
          {React.Children.map(children, (child, index) => {
            if (React.isValidElement<FaqSectionProps>(child)) {
              return React.cloneElement(child, {
                open: openIndex === index,
                onToggle: () => setOpenIndex(openIndex === index ? null : index),
              });
            }
            return child;
          })}
        </div>
      </div>
    </section>
  );
}

export { FAQ };
export default FaqSection;