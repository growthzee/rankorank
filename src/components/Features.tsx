"use client";

import { motion } from "framer-motion"; // Added missing import
import { GitBranch, History, FileText } from "lucide-react";

export default function Features() {
  return (
    <section className="py-32 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <h2 className="font-sans text-4xl md:text-5xl font-semibold text-obsidian tracking-tight mb-6 leading-[1.1]">
              Structured reasoning.
              <span className="text-subtle block">Not just data points.</span>
            </h2>
            <p className="text-subtle text-lg leading-relaxed">
              Bridge the gap between raw analytics and executive decisions with
              a platform designed for defensibility.
            </p>
          </div>
          <a
            href="#"
            className="pb-1 border-b border-obsidian text-sm font-medium hover:opacity-70 transition-opacity mb-2"
          >
            Explore Platform Features
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card 1: Decision Lineage */}
          <div className="md:col-span-8 group relative bg-white border border-border rounded-xl overflow-hidden hover:border-obsidian/30 transition-all duration-500">
            {/* Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:24px_24px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            <div className="relative z-10 p-10 h-full flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="max-w-md">
                  <div className="w-10 h-10 bg-canvas border border-border rounded flex items-center justify-center mb-6 text-obsidian shadow-sm">
                    <GitBranch size={20} />
                  </div>
                  <h3 className="text-2xl font-semibold text-obsidian mb-3">
                    Decision Lineage
                  </h3>
                  <p className="text-subtle leading-relaxed">
                    Traverse the reasoning graph from outcome to assumption.
                    Every node is traceable.
                  </p>
                </div>
                <div className="hidden lg:block">
                  <div className="px-3 py-1 bg-canvas border border-border rounded text-[10px] font-mono text-subtle uppercase tracking-wider group-hover:text-obsidian group-hover:border-obsidian/30 transition-colors">
                    Live Trace
                  </div>
                </div>
              </div>

              {/* SVG Visual with Motion Path */}
              <div className="mt-12 h-32 w-full relative flex items-center border-t border-border/40 pt-6 overflow-hidden">
                <svg
                  className="w-full h-full"
                  viewBox="0 0 600 100"
                  preserveAspectRatio="xMidYMid meet"
                >
                  <path
                    d="M20,50 C100,50 120,20 200,20 C280,20 300,80 380,80 C460,80 480,50 560,50"
                    fill="none"
                    stroke="#E5E5E5"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <motion.path
                    d="M20,50 C100,50 120,20 200,20 C280,20 300,80 380,80 C460,80 480,50 560,50"
                    fill="none"
                    stroke="#111"
                    strokeWidth="1.5"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                  />
                  <circle cx="20" cy="50" r="4" fill="#111" />
                  <circle
                    cx="200"
                    cy="20"
                    r="4"
                    fill="#fff"
                    stroke="#111"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="380"
                    cy="80"
                    r="4"
                    fill="#fff"
                    stroke="#111"
                    strokeWidth="1.5"
                  />
                  <circle cx="560" cy="50" r="4" fill="#111" />
                </svg>
              </div>
            </div>
          </div>

          {/* Card 2: Immutable Audit */}
          <div className="md:col-span-4 group relative bg-white border border-border rounded-xl overflow-hidden hover:border-obsidian/30 transition-all duration-500 p-10 flex flex-col">
            <div className="w-10 h-10 bg-canvas border border-border rounded flex items-center justify-center mb-6 text-obsidian shadow-sm">
              <History size={20} />
            </div>
            <h3 className="text-xl font-semibold text-obsidian mb-3">
              Immutable Audit
            </h3>
            <p className="text-sm text-subtle leading-relaxed mb-8">
              Time-travel through your strategy. Inspect past states with zero
              ambiguity.
            </p>
            <div className="mt-auto relative w-full h-32 flex flex-col justify-end items-center overflow-hidden">
              <div className="absolute w-[80%] h-12 bg-border/30 border border-border rounded-t-md translate-y-6 opacity-0 group-hover:opacity-100 group-hover:translate-y-2 transition-all duration-500" />
              <div className="absolute w-[90%] h-12 bg-canvas border border-border rounded-t-md translate-y-4 opacity-50 group-hover:translate-y-4 transition-transform" />
              <div className="relative w-full h-16 bg-white border border-border rounded shadow-sm flex items-center px-4 gap-4 z-10 transition-transform duration-300 group-hover:translate-y-[-5px]">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full shrink-0" />
                <div className="flex-1">
                  <div className="text-[10px] font-bold text-obsidian uppercase tracking-wide">
                    Current State
                  </div>
                  <div className="h-1 w-full bg-border/30 rounded mt-1 overflow-hidden">
                    <motion.div
                      className="h-full bg-obsidian/20"
                      initial={{ width: 0 }}
                      whileInView={{ width: "66%" }}
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Automated Synthesis */}
          <div className="md:col-span-12 group relative bg-white border border-border rounded-xl overflow-hidden hover:border-obsidian/30 transition-all duration-500 p-10 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 max-w-lg">
              <div className="w-10 h-10 bg-canvas border border-border rounded flex items-center justify-center mb-6 text-obsidian shadow-sm">
                <FileText size={20} />
              </div>
              <h3 className="text-xl font-semibold text-obsidian mb-2">
                Automated Synthesis
              </h3>
              <p className="text-subtle leading-relaxed">
                Turn complex graph data into plain-language briefing documents
                automatically. Maintain a single source of truth.
              </p>
            </div>

            {/* Interaction Visual */}
            <div className="flex-1 w-full flex items-center justify-center gap-6 h-32 relative">
              <div className="w-16 h-16 rounded-full border border-dashed border-border flex items-center justify-center relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border-t border-obsidian opacity-0 group-hover:opacity-100"
                />
                <FileText className="text-subtle group-hover:text-obsidian transition-colors" />
              </div>
              <div className="w-24 h-32 bg-white border border-border shadow-lg rounded-sm p-4 space-y-3 transition-transform group-hover:scale-105">
                <div className="w-6 h-6 rounded bg-obsidian/5" />
                <div className="space-y-1.5">
                  <div className="h-1.5 w-full bg-obsidian/10 rounded overflow-hidden">
                    <motion.div
                      className="h-full bg-obsidian"
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                    />
                  </div>
                  <div className="h-1.5 w-3/4 bg-obsidian/10 rounded overflow-hidden">
                    <motion.div
                      className="h-full bg-obsidian"
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      transition={{ duration: 0.8, delay: 0.5 }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
