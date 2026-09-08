"use client";

import React, { useState } from "react";
import { playgroundItems, PlaygroundItem } from "@/data/playground";
import { Terminal, ArrowUpRight, FlaskConical, Sparkles, Check, Clock } from "lucide-react";

export function PlaygroundSection() {
  const [selectedFilter, setSelectedFilter] = useState<string>("ALL");

  const filters = ["ALL", "TESTING", "BUILDING", "EXPERIMENT", "ARCHIVED"];

  const filteredItems = selectedFilter === "ALL"
    ? playgroundItems
    : playgroundItems.filter((item) => item.status === selectedFilter);

  const getStatusBadge = (status: PlaygroundItem["status"]) => {
    switch (status) {
      case "TESTING":
        return "bg-amber-100 text-amber-800 border-amber-200";
      case "BUILDING":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "EXPERIMENT":
        return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "ARCHIVED":
        return "bg-neutral-100 text-neutral-600 border-neutral-200";
      default:
        return "bg-neutral-100 text-neutral-700 border-neutral-200";
    }
  };

  return (
    <section id="playground" className="relative py-16 desk-surface border-t border-[#DDD8CE] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#DCD6C8]">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#141414]">
                THE PLAYGROUND
              </h2>
              <div className="h-[1px] w-12 sm:w-20 bg-neutral-400" />
              <span className="font-mono text-[11px] text-[#E0533C] font-semibold">
                SANDBOX / ACTIVE LAB
              </span>
            </div>
            <p className="font-handwriting text-2xl text-neutral-600 mt-1">
              &ldquo;Experiments that may or may not become something.&rdquo;
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setSelectedFilter(f)}
                className={`px-3 py-1 rounded-full text-xs font-mono transition-colors cursor-pointer whitespace-nowrap border ${
                  selectedFilter === f
                    ? "bg-[#111111] text-white border-[#111111]"
                    : "bg-white text-neutral-600 border-[#DDD8CE] hover:border-neutral-400"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Playground Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              data-cursor="RUN EXPERIMENT →"
              className="bg-white p-5 sm:p-6 rounded-2xl border border-[#DDD8CE] shadow-xs hover:shadow-md transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                {/* Card Top Metadata */}
                <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-neutral-100">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider border ${getStatusBadge(item.status)}`}>
                      {item.status}
                    </span>
                    <span className="font-mono text-[10px] text-neutral-400">
                      {item.date}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-wider">
                    {item.type}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="font-sans font-bold text-lg text-neutral-900 group-hover:text-[#E0533C] transition-colors mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 font-sans font-light leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              <div>
                {/* Notes Heuristic */}
                {item.notes && (
                  <div className="p-2.5 rounded-lg bg-[#FAF8F5] border border-[#E8E4DA] text-[11px] font-mono text-neutral-700 mb-4 flex items-start gap-2">
                    <span className="text-neutral-400 font-bold">&rarr;</span>
                    <span><strong>Observation:</strong> {item.notes}</span>
                  </div>
                )}

                {/* Bottom Tags & Run Trigger */}
                <div className="pt-3 border-t border-neutral-100 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-neutral-50 text-neutral-600 border border-neutral-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="inline-flex items-center gap-1 font-mono text-xs text-neutral-900 font-semibold group-hover:text-[#E0533C] transition-colors shrink-0">
                    <span className="hidden sm:inline">Inspect</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
