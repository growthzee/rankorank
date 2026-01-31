"use client";

import React, { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  {
    id: "01",
    title: "Decision Context",
    desc: "The business or product question being evaluated.",
  },
  {
    id: "02",
    title: "Assumptions Captured",
    desc: "Explicit assumptions recorded intentionally, not implied.",
  },
  {
    id: "03",
    title: "Evidence Linked",
    desc: "Data, analysis, and references attached as inputs.",
  },
  {
    id: "04",
    title: "Reasoning Structured",
    desc: "Logical connections formed between assumptions, evidence, and conclusions.",
  },
  {
    id: "05",
    title: "Outcome Produced",
    desc: "A decision generated with clear justification.",
  },
  {
    id: "06",
    title: "Versioned & Preserved",
    desc: "The full reasoning chain is saved, diffable, and reviewable over time.",
  },
];

export default function DefensibleProcess() {
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = React.useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.5 });

  // Auto-play sequence logic
  useEffect(() => {
    if (isInView && activeIndex === -1) {
      let current = 0;
      setActiveIndex(0);
      const interval = setInterval(() => {
        current++;
        if (current >= steps.length) {
          clearInterval(interval);
        } else {
          setActiveIndex(current);
        }
      }, 900);
      return () => clearInterval(interval);
    }
  }, [isInView, activeIndex]);

  // Calculate line width based on active index
  const lineWidth =
    activeIndex === -1 ? "0%" : `${(activeIndex / (steps.length - 1)) * 100}%`;

  return (
    <section className="py-24 px-6 md:px-12 lg:px-20 border-b border-border/60 bg-canvas">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="font-sans text-3xl font-semibold text-obsidian tracking-tight mb-4">
              How a Decision Becomes Defensible
            </h2>
            <p className="font-sans text-subtle text-base leading-relaxed">
              Oravia preserves reasoning from first assumption to final outcome,
              ensuring every strategic choice is traceable and auditable.
            </p>
          </div>
        </div>

        <div className="relative w-full" ref={containerRef}>
          {/* Dynamic Connecting Line (Desktop) */}
          <div className="absolute top-[1.125rem] left-0 right-0 h-px bg-border/60 hidden lg:block z-0">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: lineWidth }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
              className="h-full bg-obsidian"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-x-8 gap-y-12 relative z-10">
            {steps.map((step, index) => {
              const isActive = activeIndex === index;
              const isPast = activeIndex > index;

              return (
                <div
                  key={step.id}
                  className="group flex flex-col gap-4 cursor-default"
                  onMouseEnter={() => setActiveIndex(index)}
                >
                  <div className="flex items-center gap-4">
                    {/* Step Number Container */}
                    <motion.div
                      animate={{
                        borderColor: isActive
                          ? "var(--color-obsidian)"
                          : "var(--color-border)",
                        color: isActive
                          ? "var(--color-obsidian)"
                          : "var(--color-subtle)",
                        scale: isActive ? 1.1 : 1,
                        boxShadow: isActive
                          ? "0 4px 12px rgba(0,0,0,0.08)"
                          : "none",
                      }}
                      className="w-9 h-9 bg-white border rounded flex items-center justify-center text-[10px] font-mono font-medium shadow-sm transition-all duration-500 z-10"
                    >
                      {step.id}
                    </motion.div>
                    {/* Mobile/Tablet Line */}
                    <div className="h-px flex-1 bg-border/60 lg:hidden" />
                  </div>

                  {/* Content Container */}
                  <motion.div
                    animate={{
                      opacity: isActive ? 1 : 0.4,
                      y: isActive ? 0 : 0,
                      filter: isActive ? "grayscale(0%)" : "grayscale(100%)",
                    }}
                    transition={{ duration: 0.5 }}
                    className="transition-all duration-500"
                  >
                    <h3 className="font-sans text-sm font-semibold text-obsidian mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-xs text-subtle leading-relaxed">
                      {step.desc}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
