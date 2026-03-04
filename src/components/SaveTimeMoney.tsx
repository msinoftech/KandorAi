"use client";

import { useEffect, useRef, useState } from "react";

const DARK_RED = "#8C1A1D";

function useCounter(end: number, suffix: string, prefix: string, decimals = 0, inView: boolean) {
  const [value, setValue] = useState(0);
  const duration = 1800;
  const startTime = useRef<number | null>(null);

  useEffect(() => {
    if (!inView) return;
    startTime.current = null;

    const step = (timestamp: number) => {
      if (startTime.current === null) startTime.current = timestamp;
      const elapsed = timestamp - startTime.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * end);
      setValue(current);
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [end, inView]);

  if (prefix === "$") {
    const formatted = value.toLocaleString();
    return `${prefix}${formatted}`;
  }
  if (suffix === "%") return `${value}${suffix}`;
  return `${value} ${suffix}`;
}

function CounterCard({
  end,
  prefix,
  suffix,
  label,
  valueColor,
  inView,
}: {
  end: number;
  prefix: string;
  suffix: string;
  label: string;
  valueColor: string;
  inView: boolean;
}) {
  const display = useCounter(end, suffix, prefix, 0, inView);

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 text-center shadow-sm">
      <div className="text-2xl sm:text-3xl md:text-4xl font-bold" style={{ color: valueColor }}>
        {display}
      </div>
      <p className="mt-2 text-sm sm:text-base text-gray-700 leading-snug">{label}</p>
    </div>
  );
}

export default function SaveTimeMoney() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 md:py-20 lg:py-24 bg-red-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
            Your business deserves to save both time and money.
          </h2>
          <p className="mt-3 text-base md:text-lg text-white/95 max-w-2xl mx-auto">
            Let us handle your bookkeeping so you can focus on expanding your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          <CounterCard
            end={100000}
            prefix="$"
            suffix=""
            label="saved on average per year"
            valueColor={DARK_RED}
            inView={inView}
          />
          <CounterCard
            end={85}
            prefix=""
            suffix="%"
            label="of incoming transactions categorized by AI daily"
            valueColor="#28A745"
            inView={inView}
          />
          <CounterCard
            end={70}
            prefix=""
            suffix="hrs"
            label="saved on average per month"
            valueColor="#FFC107"
            inView={inView}
          />
        </div>
      </div>
    </section>
  );
}
