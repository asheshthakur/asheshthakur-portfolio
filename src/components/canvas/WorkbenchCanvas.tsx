"use client";

import React, { useState, useEffect } from "react";

export function WorkbenchCanvas({ children }: { children: React.ReactNode }) {
  const [coords, setCoords] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCoords({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-[#FAF8F5] text-[#141414] overflow-x-hidden selection:bg-[#141414] selection:text-[#FAF8F5]">
      {/* Background Workbench Grid */}
      <div className="fixed inset-0 pointer-events-none workbench-grid opacity-60 z-0" />

      {/* Draftsman Corner Crop Marks */}
      <div className="fixed top-3 left-3 w-4 h-4 border-t border-l border-neutral-300 pointer-events-none z-30" />
      <div className="fixed top-3 right-3 w-4 h-4 border-t border-r border-neutral-300 pointer-events-none z-30" />
      <div className="fixed bottom-3 left-3 w-4 h-4 border-b border-l border-neutral-300 pointer-events-none z-30" />
      <div className="fixed bottom-3 right-3 w-4 h-4 border-b border-r border-neutral-300 pointer-events-none z-30" />

      {/* Floating Spatial Coordinates Bar (Desktop Bottom Left) */}
      <div className="fixed bottom-3 left-6 z-40 hidden xl:flex items-center gap-3 font-mono text-[9px] uppercase tracking-widest text-neutral-400 pointer-events-none bg-white/70 px-2.5 py-1 rounded border border-[#E8E5DF] backdrop-blur-xs">
        <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
        <span>CANVAS: ACTIVE</span>
        <span className="text-neutral-300">/</span>
        <span>
          X: {coords.x.toString().padStart(4, "0")} Y: {coords.y.toString().padStart(4, "0")}
        </span>
        <span className="text-neutral-300">/</span>
        <span>SCALE: 1:1 DRAFT</span>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 w-full">
        {children}
      </div>
    </div>
  );
}
