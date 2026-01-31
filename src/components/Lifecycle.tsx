"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { HelpCircle, BarChart2, Check } from "lucide-react";

// Data mapping exactly from the provided HTML
const steps = [
  {
    id: "01",
    label: "Context",
    title: "Decision Trigger",
    desc: "The strategic question is posed.",
    threshold: 0.1,
    side: "left", // Text on left, Card on right
    card: {
      icon: <HelpCircle size={14} className="text-subtle" />,
      text: "Should we pivot to Enterprise?",
    },
  },
  {
    id: "02",
    label: "Input",
    title: "Core Assumptions",
    desc: "Stating beliefs explicitly.",
    threshold: 0.25,
    side: "right", // Card on left, Text on right
    card: { label: "Assumption", text: "PLG growth is plateauing" },
  },
  {
    id: "03",
    label: "Data",
    title: "Evidence",
    desc: "Validating with metrics.",
    threshold: 0.4,
    side: "left",
    card: {
      isData: true,
      label: "Q3 Churn Analysis",
      text: "Churn up 12%",
      icon: <BarChart2 size={14} className="text-subtle" />,
    },
  },
  {
    id: "04",
    label: "Logic",
    title: "Reasoning",
    desc: "Connecting the dots.",
    threshold: 0.55,
    side: "right",
    card: {
      isConfidence: true,
      text: "High confidence that Enterprise LTV offsets CAC increase.",
    },
  },
  {
    id: "05",
    label: "Result",
    title: "Outcome",
    desc: "The consensus reached.",
    threshold: 0.7,
    side: "left",
    card: { isBadge: true, text: "Pivot Approved" },
  },
  {
    id: "06",
    label: "Audit",
    title: "Immutable",
    desc: "Permanently traceable.",
    threshold: 0.85,
    side: "right",
    card: { isSHA: true, text: "SHA: 8f2a...9c1" },
  },
];

export default function Lifecycle() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth the line growth
  const lineHeight = useSpring(
    useTransform(scrollYProgress, [0, 0.95], ["0%", "100%"]),
    {
      stiffness: 100,
      damping: 30,
      restDelta: 0.001,
    },
  );

  // Header fade-in logic
  const headerOpacity = useTransform(scrollYProgress, [0, 0.02], [0, 1]);

  return (
    <section
      ref={containerRef}
      id="decision-lifecycle"
      className="relative w-full bg-canvas border-b border-border/60"
      style={{ height: "400vh" }}
    >
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex flex-col items-center justify-center">
        {/* Radial Grid Background */}
        <div className="absolute inset-0 bg-[radial-gradient(var(--color-obsidian)_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03] pointer-events-none" />

        <div className="max-w-4xl w-full px-6 md:px-12 relative z-10 flex flex-col items-center h-full py-20">
          {/* Header */}
          <motion.div
            style={{ opacity: headerOpacity }}
            className="text-center mb-12 shrink-0 transition-opacity duration-700"
          >
            <h2 className="font-sans text-2xl md:text-3xl font-semibold text-obsidian tracking-tight mb-3">
              Traceability Lifecycle
            </h2>
            <p className="text-subtle text-sm max-w-md mx-auto">
              From initial context to immutable record.
            </p>
          </motion.div>

          {/* Timeline Container */}
          <div className="relative w-full max-w-2xl flex-1 flex flex-col justify-center my-auto">
            {/* Base Line */}
            <div className="absolute left-1/2 top-4 bottom-4 w-px bg-border/60 -translate-x-1/2" />

            {/* Animated Progress Line */}
            <motion.div
              style={{ height: lineHeight }}
              className="absolute left-1/2 top-4 w-px bg-obsidian -translate-x-1/2 z-10 origin-top"
            />

            <div className="space-y-16 py-8 relative">
              {steps.map((step) => (
                <LifecycleStep
                  key={step.id}
                  step={step}
                  scrollYProgress={scrollYProgress}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LifecycleStep({
  step,
  scrollYProgress,
}: {
  step: any;
  scrollYProgress: any;
}) {
  // Logic for step state: Hidden (0.3 opacity) -> Active (1.0 opacity) -> Past (0.5 opacity)
  const opacity = useTransform(
    scrollYProgress,
    [
      step.threshold - 0.05,
      step.threshold,
      step.threshold + 0.15,
      step.threshold + 0.2,
    ],
    [0.3, 1, 0.5, 0.5],
  );

  const scale = useTransform(
    scrollYProgress,
    [step.threshold - 0.05, step.threshold, step.threshold + 0.1],
    [1, 1.05, 1],
  );

  const dotColor = useTransform(
    scrollYProgress,
    [step.threshold - 0.01, step.threshold],
    ["var(--color-canvas)", "var(--color-obsidian)"],
  );

  const dotBorder = useTransform(
    scrollYProgress,
    [step.threshold - 0.01, step.threshold],
    ["var(--color-border)", "var(--color-obsidian)"],
  );

  const isLeft = step.side === "left";

  return (
    <motion.div
      style={{ opacity, scale }}
      className="group flex items-center justify-between w-full transition-all duration-500"
    >
      {/* Left Column */}
      <div className={`w-[42%] ${isLeft ? "text-right pr-8" : "pr-8"}`}>
        {isLeft ? (
          <>
            <span className="font-mono text-[10px] text-subtle uppercase tracking-wider block mb-1">
              {step.id} {step.label}
            </span>
            <h3 className="font-sans text-base font-semibold text-obsidian">
              {step.title}
            </h3>
            <p className="text-xs text-subtle mt-1 hidden md:block">
              {step.desc}
            </p>
          </>
        ) : (
          <StepCard card={step.card} />
        )}
      </div>

      {/* Center Dot */}
      <div className="relative shrink-0 z-10">
        <motion.div
          style={{ backgroundColor: dotColor, borderColor: dotBorder }}
          className="w-3 h-3 rounded-full border transition-colors duration-300"
        />
      </div>

      {/* Right Column */}
      <div className={`w-[42%] ${!isLeft ? "pl-8" : "pl-8"}`}>
        {!isLeft ? (
          <>
            <span className="font-mono text-[10px] text-subtle uppercase tracking-wider block mb-1">
              {step.id} {step.label}
            </span>
            <h3 className="font-sans text-base font-semibold text-obsidian">
              {step.title}
            </h3>
            <p className="text-xs text-subtle mt-1 hidden md:block">
              {step.desc}
            </p>
          </>
        ) : (
          <StepCard card={step.card} />
        )}
      </div>
    </motion.div>
  );
}

function StepCard({ card }: { card: any }) {
  if (card.isBadge) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-obsidian text-white text-xs font-semibold shadow-lg shadow-obsidian/20">
        <span>{card.text}</span>
        <Check size={12} strokeWidth={3} />
      </span>
    );
  }

  if (card.isSHA) {
    return (
      <span className="font-mono text-[10px] text-subtle bg-slate-100 px-2 py-1 rounded inline-block">
        {card.text}
      </span>
    );
  }

  return (
    <div className="bg-white border border-border p-3 rounded shadow-sm inline-block text-left">
      {card.label && (
        <span className="text-[10px] text-subtle block mb-1">{card.label}</span>
      )}
      <div className="flex items-center gap-2">
        {card.icon}
        {card.isConfidence && (
          <div className="flex gap-1 mb-1 mr-1">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <div className="w-1.5 h-1.5 rounded-full bg-border" />
          </div>
        )}
        <span
          className={`text-xs font-medium text-obsidian ${card.isData ? "font-bold" : ""}`}
        >
          {card.text}
        </span>
      </div>
    </div>
  );
}
