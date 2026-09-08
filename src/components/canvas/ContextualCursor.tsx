"use client";

import React, { useEffect, useState, useRef } from "react";

export function ContextualCursor() {
  const [cursorText, setCursorText] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [isTouch, setIsTouch] = useState<boolean>(true);
  const cursorRef = useRef<HTMLDivElement>(null);
  const posRef = useRef<{ x: number; y: number }>({ x: -100, y: -100 });

  useEffect(() => {
    // Disable on touch devices or reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (prefersReducedMotion || isTouchDevice) {
      setIsTouch(true);
      return;
    }
    setIsTouch(false);

    let animationFrame: number;

    const handleMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);

      // Check if hovering over element with data-cursor
      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest("[data-cursor]") as HTMLElement | null;
      if (cursorTarget) {
        const text = cursorTarget.getAttribute("data-cursor");
        setCursorText(text);
      } else {
        setCursorText(null);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      setCursorText(null);
    };

    const updatePosition = () => {
      if (cursorRef.current && isVisible) {
        cursorRef.current.style.transform = `translate3d(${posRef.current.x + 14}px, ${posRef.current.y + 14}px, 0)`;
      }
      animationFrame = requestAnimationFrame(updatePosition);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    animationFrame = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrame);
    };
  }, [isVisible]);

  if (isTouch || !cursorText) return null;

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 pointer-events-none z-60 transition-opacity duration-150 ease-out will-change-transform"
      style={{
        opacity: isVisible ? 1 : 0,
      }}
    >
      <div className="px-2.5 py-1 rounded-full bg-[#111111]/90 backdrop-blur-xs text-white text-[10px] font-mono font-medium tracking-wider uppercase shadow-lg border border-white/20 whitespace-nowrap animate-fadeIn">
        {cursorText}
      </div>
    </div>
  );
}
