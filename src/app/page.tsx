"use client";

import React, { useState } from "react";
import { SmoothScroll } from "@/components/canvas/SmoothScroll";
import { Header } from "@/components/layout/Header";
import { HeroWorktable } from "@/components/sections/HeroWorktable";
import { KineticMarquee } from "@/components/canvas/KineticMarquee";
import { FeaturedWorkTable } from "@/components/sections/FeaturedWorkTable";
import { BrandsWorkedWith } from "@/components/sections/BrandsWorkedWith";
import { AboutNotebook } from "@/components/sections/AboutNotebook";
import { ContactSection } from "@/components/sections/ContactSection";
import { CurrentlyThinking } from "@/components/sections/CurrentlyThinking";
import { PlaygroundSection } from "@/components/sections/PlaygroundSection";
import { ContextualCursor } from "@/components/canvas/ContextualCursor";
import { ReventGTMModal } from "@/components/sections/ReventGTMModal";
import { LucidMediaxModal } from "@/components/sections/LucidMediaxModal";
import { CreatorModal } from "@/components/sections/CreatorModal";

export default function Home() {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  React.useEffect(() => {
    if (activeModal) {
      document.body.style.overflow = "hidden";
      (window as any).lenis?.stop();
    } else {
      document.body.style.overflow = "";
      (window as any).lenis?.start();
    }
    return () => {
      document.body.style.overflow = "";
      (window as any).lenis?.start();
    };
  }, [activeModal]);

  const handleSelectProject = (id: string) => {
    setActiveModal(id);
  };

  const handleCloseModal = () => {
    setActiveModal(null);
  };

  return (
    <SmoothScroll>
      <div className="relative min-h-screen w-full bg-[#EFECE6] text-[#141414] overflow-x-clip selection:bg-[#141414] selection:text-[#FAF8F5] paper-grain">
        
        {/* Subtle Contextual Tooltip Cursor (disabled on touch/reduced motion) */}
        <ContextualCursor />

        {/* Persistent Art-Directed Navigation Bar */}
        <Header />

        {/* The Master Visual Worktable Composition */}
        <main className="w-full">
          <HeroWorktable />
          <KineticMarquee />
          <FeaturedWorkTable onSelectProject={handleSelectProject} />
          <BrandsWorkedWith />
          <AboutNotebook />
          <CurrentlyThinking />
          <PlaygroundSection />
          <ContactSection />
        </main>

        {/* Interactive Deep-Dive Modals */}
        {activeModal === "revent" && (
          <ReventGTMModal onClose={handleCloseModal} />
        )}

        {activeModal === "ashnetr" && (
          <CreatorModal onClose={handleCloseModal} />
        )}

        {activeModal && activeModal !== "revent" && activeModal !== "ashnetr" && (
          <LucidMediaxModal
            projectId={activeModal}
            onClose={handleCloseModal}
          />
        )}

      </div>
    </SmoothScroll>
  );
}


