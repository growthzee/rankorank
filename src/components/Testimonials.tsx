"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

const testimonials = [
  {
    quote:
      "Oravia transforms how we justify capital allocation. It’s no longer about who has the loudest voice, but who has the strongest lineage.",
    author: "Marcus Alvarez",
    role: "Lead Analyst, Stripe",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80",
    stats: [
      { val: "5x", lbl: "Faster Consensus" },
      { val: "100%", lbl: "Audit Coverage" },
      { val: "Zero", lbl: "Ambiguity" },
    ],
  },
  {
    quote:
      "The ability to audit our decision logic three quarters later is invaluable. It brings a level of rigor to product strategy that didn't exist before.",
    author: "Sarah Chen",
    role: "VP of Product, Vercel",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&h=100&q=80",
    stats: [
      { val: "12wk", lbl: "Strategy Retention" },
      { val: "85%", lbl: "Onboarding Speed" },
      { val: "Full", lbl: "Transparency" },
    ],
  },
  {
    quote:
      "We moved from opinion-based planning to evidence-backed execution. Oravia has become the absolute backbone of our strategic integrity.",
    author: "David Ross",
    role: "COO, Linear",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&h=100&q=80",
    stats: [
      { val: "40%", lbl: "Resource Efficiency" },
      { val: "92%", lbl: "Decision Alignment" },
      { val: "Core", lbl: "Infrastructure" },
    ],
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    if (currentIndex < testimonials.length - 1)
      setCurrentIndex(currentIndex + 1);
  };

  const prev = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  return (
    <section className="py-32 bg-obsidian text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#fff 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Left Column: Quotes */}
          <div>
            <div className="relative min-h-[320px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                  <h2 className="text-4xl font-semibold tracking-tighter mb-8 leading-tight">
                    "{testimonials[currentIndex].quote}"
                  </h2>
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonials[currentIndex].image}
                      alt={testimonials[currentIndex].author}
                      className="w-12 h-12 rounded-full object-cover border border-white/10 shadow-sm"
                    />
                    <div>
                      <div className="font-medium text-white">
                        {testimonials[currentIndex].author}
                      </div>
                      <div className="text-sm text-white/50">
                        {testimonials[currentIndex].role}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center gap-3 mt-10">
              <button
                onClick={prev}
                disabled={currentIndex === 0}
                className="group w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                onClick={next}
                disabled={currentIndex === testimonials.length - 1}
                className="group w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* Right Column: Statistics */}
          <div className="flex flex-row md:flex-col justify-between gap-6 md:gap-0 md:space-y-12 border-t md:border-t-0 md:border-l border-white/10 pt-8 md:pt-0 md:pl-16">
            {testimonials[currentIndex].stats.map((stat, i) => (
              <div key={i}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${currentIndex}-${i}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, delay: i * 0.1 }}
                  >
                    <div className="text-3xl font-bold mb-1">{stat.val}</div>
                    <div className="text-sm text-white/50">{stat.lbl}</div>
                  </motion.div>
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
