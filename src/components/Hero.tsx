"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import HeroVisual from "./HeroVisual";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col lg:flex-row items-center justify-between px-6 md:px-12 lg:px-20 pt-32 pb-20 gap-16 overflow-hidden isolate">
      {/* Background Visuals (Absolute to Hero) */}
      <div className="absolute inset-0 z-0 technical-grid pointer-events-none opacity-60" />
      <HeroVisual />

      {/* Left Content */}
      <div className="max-w-2xl space-y-10 relative z-10">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-white border border-border/60 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span className="font-sans text-[11px] font-medium text-subtle tracking-tight">
              System v2.4 Available
            </span>
          </div>
          <h1 className="font-sans text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tighter text-obsidian leading-[0.95]">
            Decision
            <br />
            <span className="text-subtle">Traceability.</span>
          </h1>
          <p className="max-w-md font-sans text-base text-subtle leading-relaxed">
            The reasoning layer for the modern enterprise. Capture assumptions,
            map logic, and ensure every strategic decision is defensible.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button className="group relative isolate overflow-hidden bg-obsidian text-white text-sm font-semibold px-8 py-3.5 rounded shadow-[0_1px_2px_rgba(0,0,0,0.08)] ring-1 ring-white/10 transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] hover:scale-[1.03] hover:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.3)] hover:ring-white/20 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-obsidian/20 focus:ring-offset-2 flex items-center gap-2 cursor-pointer">
            <div className="shimmer-layer absolute inset-0 z-0 pointer-events-none group-hover:animate-shimmer" />
            <span className="relative z-10">Request Demo</span>
            <ArrowRight
              className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
              size={16}
            />
          </button>

          <button className="px-8 py-3.5 bg-white text-obsidian border border-border text-sm font-medium rounded shadow-sm transition-all duration-300 ease-out hover:bg-gray-50 hover:border-obsidian/40 hover:text-black hover:shadow-md active:scale-[0.97] active:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-obsidian/10 focus:ring-offset-2 cursor-pointer">
            Documentation
          </button>
        </div>
      </div>

      {/* Right Visual (Logic Graph SVG) */}
      <div className="relative w-full max-w-lg aspect-square lg:aspect-[4/3] flex items-center justify-center z-10">
        <div className="absolute inset-0 bg-gradient-to-tr from-canvas via-white to-canvas opacity-50 blur-3xl"></div>
        <div className="premium-card w-full h-full p-6 relative overflow-hidden rounded-xl bg-white border border-border/50">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-obsidian to-transparent"></div>
          <div className="h-full w-full flex flex-col">
            <div className="flex justify-between items-center mb-8 border-b border-border/50 pb-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-border"></div>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-subtle">
                  Decision Logic Graph
                </span>
              </div>
            </div>

            <div className="flex-1 relative">
              <svg className="w-full h-full" viewBox="0 0 400 300">
                {/* Connections */}
                <path
                  d="M50,150 C100,150 100,80 150,80"
                  fill="none"
                  stroke="#E5E5E5"
                  strokeWidth="2"
                />
                <path
                  d="M50,150 C100,150 100,220 150,220"
                  fill="none"
                  stroke="#E5E5E5"
                  strokeWidth="2"
                />
                <path
                  d="M150,80 C200,80 200,120 250,120"
                  fill="none"
                  stroke="#E5E5E5"
                  strokeWidth="2"
                />
                <path
                  d="M150,220 C200,220 200,180 250,180"
                  fill="none"
                  stroke="#E5E5E5"
                  strokeWidth="2"
                />
                <path
                  d="M250,120 L320,150"
                  fill="none"
                  stroke="#E5E5E5"
                  strokeWidth="2"
                />
                <path
                  d="M250,180 L320,150"
                  fill="none"
                  stroke="#E5E5E5"
                  strokeWidth="2"
                />

                {/* Animated Path */}
                <path
                  d="M50,150 C100,150 100,80 150,80 C200,80 200,120 250,120 L320,150"
                  fill="none"
                  stroke="#111"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="animate-signal-flow"
                  style={{ strokeDasharray: "60 400" }}
                />

                {/* Nodes */}
                <circle
                  cx="50"
                  cy="150"
                  r="6"
                  fill="#111"
                  className="animate-pulse-context origin-[50px_150px]"
                />
                <text
                  x="50"
                  y="175"
                  textAnchor="middle"
                  className="text-[10px] font-bold fill-obsidian"
                >
                  Context
                </text>

                <rect
                  x="150"
                  y="70"
                  width="80"
                  height="20"
                  rx="4"
                  fill="white"
                  stroke="#111"
                  strokeWidth="1.5"
                  className="animate-pulse-assumptions origin-[190px_80px]"
                />
                <text
                  x="190"
                  y="83"
                  textAnchor="middle"
                  className="text-[9px] font-bold fill-obsidian"
                  dy="1"
                >
                  Assumptions
                </text>

                <rect
                  x="250"
                  y="110"
                  width="60"
                  height="20"
                  rx="4"
                  fill="white"
                  stroke="#111"
                  strokeWidth="1.5"
                  className="animate-pulse-evidence origin-[280px_120px]"
                />
                <text
                  x="280"
                  y="123"
                  textAnchor="middle"
                  className="text-[9px] font-bold fill-obsidian"
                  dy="1"
                >
                  Evidence
                </text>

                <circle
                  cx="320"
                  cy="150"
                  r="12"
                  fill="#111"
                  className="animate-pulse-outcome origin-[320px_150px]"
                />
                <path
                  d="M316 150l3 3 5-5"
                  stroke="white"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                  className="animate-check-draw"
                  style={{ strokeDasharray: 12, strokeDashoffset: 12 }}
                />
                <text
                  x="320"
                  y="178"
                  textAnchor="middle"
                  className="text-[10px] font-bold fill-obsidian"
                >
                  Outcome
                </text>
              </svg>

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-obsidian text-white text-[10px] font-medium px-3 py-1.5 rounded shadow-xl">
                Confidence: 98.4%
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
