"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

const pricingData = [
  {
    id: "pricing-hobby",
    name: "Individual",
    price: "$49",
    unit: "/mo",
    desc: "For solo analysts, product owners, or researchers exploring decision traceability.",
    features: [
      "Personal decision graph",
      "Limited to 5 active projects",
      "Standard export",
    ],
    cta: "Start Trial",
    isDark: false,
  },
  {
    id: "pricing-pro",
    name: "Team",
    price: "Contact Sales",
    unit: "",
    desc: "For teams formalizing shared decisions, reviews, and internal accountability.",
    features: [
      "Shared decision history",
      "Review & approval workflows",
      "Organizational continuity",
    ],
    cta: "Contact Sales",
    isDark: true, // The featured card
  },
  {
    id: "pricing-ent",
    name: "Enterprise",
    price: "Contact Sales",
    unit: "",
    desc: "For organizations using Oravia as a decision system of record.",
    features: [
      "Governance & audit trails",
      "Immutable versioning",
      "Long-term retention",
    ],
    cta: "Contact Sales",
    isDark: false,
  },
];

export default function Pricing() {
  const [selectedId, setSelectedId] = useState("pricing-pro");

  return (
    <section className="py-32 px-6 md:px-12 lg:px-20 border-b border-border bg-canvas">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-sans text-3xl md:text-4xl font-semibold text-obsidian tracking-tight mb-4">
            Transparent Pricing
          </h2>
          <p className="text-subtle text-base">
            Start tracing decisions today. Scale as your reasoning grows.
          </p>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          id="pricing-grid"
        >
          {pricingData.map((tier) => {
            const isSelected = selectedId === tier.id;

            return (
              <div
                key={tier.id}
                onClick={() => setSelectedId(tier.id)}
                onKeyDown={(e) =>
                  (e.key === "Enter" || e.key === " ") && setSelectedId(tier.id)
                }
                role="button"
                tabIndex={0}
                className={`pricing-card group relative p-8 rounded-xl border flex flex-col cursor-pointer transition-all duration-300 pricing-transition
                  ${
                    isSelected
                      ? "scale-[1.02] shadow-2xl z-10 ring-1 ring-obsidian/5 opacity-100"
                      : "scale-[0.98] opacity-60 border-border hover:opacity-90 hover:shadow-xl"
                  }
                  ${
                    tier.isDark
                      ? "bg-obsidian text-white border-transparent"
                      : `bg-white ${isSelected ? "border-obsidian" : "border-border"}`
                  }
                `}
              >
                {/* Gradient Reveal for light cards */}
                {!tier.isDark && (
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-obsidian/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                )}

                <div className="mb-4 relative z-10">
                  <span
                    className={`font-semibold ${tier.isDark ? "text-white" : "text-obsidian"}`}
                  >
                    {tier.name}
                  </span>
                </div>

                <div className="mb-4 flex items-baseline gap-1 relative z-10">
                  <span className="text-3xl font-semibold">{tier.price}</span>
                  {tier.unit && (
                    <span
                      className={`text-sm ${tier.isDark ? "text-white/60" : "text-subtle"}`}
                    >
                      {tier.unit}
                    </span>
                  )}
                </div>

                <p
                  className={`text-sm mb-8 leading-relaxed relative z-10 ${tier.isDark ? "text-white/60" : "text-subtle"}`}
                >
                  {tier.desc}
                </p>

                <ul className="space-y-4 mb-8 flex-1 relative z-10">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex gap-3 text-sm ${tier.isDark ? "text-white/80" : "text-subtle"}`}
                    >
                      <Check
                        size={16}
                        className={tier.isDark ? "text-white" : "text-obsidian"}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 rounded-lg text-xs font-semibold transition-all duration-300 ease-out hover:scale-[1.03] active:scale-[0.97] relative z-10
                    ${
                      tier.isDark
                        ? "bg-white text-obsidian hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                        : "bg-white border border-border text-obsidian hover:border-obsidian hover:shadow-[0_0_15px_rgba(0,0,0,0.05)]"
                    }
                  `}
                >
                  {tier.cta}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
