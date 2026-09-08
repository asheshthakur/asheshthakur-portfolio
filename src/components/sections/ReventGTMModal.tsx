"use client";

import React, { useState, useEffect } from "react";
import { X, Check, Code2, ArrowRight, Layers, Terminal, Sparkles, Building2 } from "lucide-react";
import { reventCase } from "@/data/revent-case";

export function ReventGTMModal({ onClose }: { onClose: () => void }) {
  const [activeTab, setActiveTab] = useState<"framework" | "intelligence" | "scraper">("framework");
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleCopy = () => {
    navigator.clipboard.writeText(reventCase.contentIntelSystem.codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto overscroll-contain"
      data-lenis-prevent
      style={{ touchAction: "pan-y" }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
        className="bg-[#FAF8F5] w-full max-w-4xl rounded-2xl p-6 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto overscroll-contain relative border border-[#DDD8CE] modal-scroll-container my-auto"
        style={{ touchAction: "pan-y", WebkitOverflowScrolling: "touch" }}
      >
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-neutral-200 hover:bg-neutral-300 text-neutral-800 transition-colors z-20"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="border-b border-neutral-200 pb-6 mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 text-white text-[10px] font-mono tracking-wider uppercase mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>PRIMARY STRATEGIC CASE STUDY // REVENT AI LABS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-neutral-900 tracking-tight">
            {reventCase.title}
          </h2>

          <p className="font-mono text-xs text-neutral-500 mt-1 uppercase tracking-wider">
            {reventCase.subtitle} · {reventCase.timeframe}
          </p>

          <div className="mt-4 p-4 rounded-xl bg-white border border-[#E2DDD3] shadow-xs">
            <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 block mb-1">
              CORE THESIS &amp; OPERATIONAL GAP
            </span>
            <p className="text-sm font-sans italic text-neutral-800 leading-relaxed">
              &ldquo;{reventCase.thesis}&rdquo;
            </p>
          </div>
        </div>

        {/* 4 Quantitative Market Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {reventCase.tamMetrics.map((item, idx) => (
            <div key={idx} className="bg-white p-3.5 rounded-xl border border-[#E2DDD3]">
              <div className="font-sans text-2xl font-bold text-neutral-900">
                {item.value}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-600 mt-0.5 font-semibold">
                {item.label}
              </div>
              <div className="font-mono text-[9px] text-neutral-400 mt-1 leading-tight">
                {item.subtext}
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 pb-2 mb-6 border-b border-neutral-200">
          <button
            onClick={() => setActiveTab("framework")}
            className={`px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeTab === "framework"
                ? "bg-neutral-900 text-white"
                : "bg-white border border-[#DCD6C8] text-neutral-600 hover:text-neutral-900"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>01. UAE SME GTM Framework</span>
          </button>

          <button
            onClick={() => setActiveTab("intelligence")}
            className={`px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeTab === "intelligence"
                ? "bg-neutral-900 text-white"
                : "bg-white border border-[#DCD6C8] text-neutral-600 hover:text-neutral-900"
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>02. Market &amp; Competitive Analysis</span>
          </button>

          <button
            onClick={() => setActiveTab("scraper")}
            className={`px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeTab === "scraper"
                ? "bg-neutral-900 text-white"
                : "bg-white border border-[#DCD6C8] text-neutral-600 hover:text-neutral-900"
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>03. Headless Scraper Code</span>
          </button>
        </div>

        {/* TAB 1: ORIGINAL SANITIZED UAE SME GTM FRAMEWORK */}
        {activeTab === "framework" && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-neutral-900 text-white text-xs font-mono mb-4 flex items-center justify-between">
              <span className="font-semibold text-emerald-400">
                SYSTEM ARCHITECTURE: ICP &rarr; PROBLEM &rarr; AI AGENT &rarr; CHANNEL &rarr; KPI
              </span>
              <span className="text-neutral-400 text-[10px]">
                SANITIZED PUBLIC-SAFE
              </span>
            </div>

            <div className="space-y-3">
              {reventCase.gtmFramework.map((stage) => (
                <div
                  key={stage.step}
                  className="bg-white p-4 sm:p-5 rounded-xl border border-[#E2DDD3] shadow-xs grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                >
                  <div className="md:col-span-3">
                    <span className="bg-neutral-100 text-neutral-800 font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                      STEP {stage.step} // {stage.stage}
                    </span>
                    <h4 className="font-sans font-bold text-base text-neutral-900 mt-1">
                      {stage.title}
                    </h4>
                  </div>

                  <div className="md:col-span-5 text-xs text-neutral-600 font-sans leading-relaxed">
                    {stage.description}
                  </div>

                  <div className="md:col-span-4 bg-[#FAF8F5] p-3 rounded-lg border border-[#ECE8DF]">
                    <div className="font-mono text-[9px] uppercase tracking-widest text-neutral-400 mb-1">
                      CORE LEVERS
                    </div>
                    <ul className="space-y-1 text-[11px] font-mono text-neutral-700">
                      {stage.components.map((c, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <span className="w-1 h-1 rounded-full bg-[#E0533C]" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-2 pt-2 border-t border-neutral-200 text-[10px] font-mono text-emerald-700 font-semibold">
                      Target: {stage.kpiTarget}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: MARKET & COMPETITIVE ANALYSIS */}
        {activeTab === "intelligence" && (
          <div className="space-y-4">
            <div className="max-w-xl mb-4">
              <p className="text-xs text-neutral-600 font-sans leading-relaxed">
                Strategic research evaluating the 4 quadrants of AI adoption for UAE SMEs, balancing upfront cost against custom flexibility.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {reventCase.marketIntelligence.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-xl border border-[#E2DDD3] shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-[10px] uppercase font-bold text-[#E0533C] tracking-wider block mb-1">
                      {item.quadrant}
                    </span>
                    <h4 className="font-sans font-bold text-base text-neutral-900 mb-2">
                      {item.profile}
                    </h4>
                    <p className="text-xs text-neutral-600 leading-relaxed mb-3 font-light">
                      <strong>Friction:</strong> {item.friction}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-neutral-100 font-mono text-[11px] text-neutral-800 bg-[#FAF8F5] p-2.5 rounded-lg border border-[#ECE8DF]">
                    <strong>GTM Strategy:</strong> {item.strategy}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: HEADLESS SCRAPER PIPELINE */}
        {activeTab === "scraper" && (
          <div className="space-y-4">
            <div className="bg-[#111111] text-neutral-200 rounded-xl border border-neutral-800 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 bg-neutral-900 border-b border-neutral-800 text-xs font-mono">
                <span className="text-neutral-400">scraper_pipeline.py</span>
                <button
                  onClick={handleCopy}
                  className="px-2.5 py-1 rounded bg-neutral-800 hover:bg-neutral-700 text-[11px] text-neutral-300 transition-colors flex items-center gap-1.5"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Code2 className="w-3 h-3" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-4 font-mono text-xs text-emerald-400/90 overflow-x-auto leading-relaxed">
                <pre>{reventCase.contentIntelSystem.codeSnippet}</pre>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-[#E2DDD3] text-xs font-mono text-neutral-700">
              <span className="font-bold block mb-1">Architecture Overview:</span>
              {reventCase.contentIntelSystem.summary}
            </div>
          </div>
        )}

        {/* Modal Footer Action */}
        <div className="mt-8 pt-4 border-t border-neutral-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-neutral-900 text-white font-mono text-xs hover:bg-neutral-800 transition-colors"
          >
            Close Strategic Breakdown
          </button>
        </div>

      </div>
    </div>
  );
}
