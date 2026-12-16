"use client";

import React, { useState } from "react";
import { Mail, Copy, Check, ArrowRight, ArrowUpRight, MapPin, Send } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/canvas/Reveal";

export function ContactSection() {
  const [copied, setCopied] = useState<boolean>(false);
  const [userEmail, setUserEmail] = useState<string>("");
  const [userNote, setUserNote] = useState<string>("");

  const handleCopy = () => {
    navigator.clipboard.writeText("work.asheshthakur@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userEmail || !userNote) return;
    const mailto = `mailto:work.asheshthakur@gmail.com?subject=Inquiry from Portfolio&body=${encodeURIComponent(userNote)}%0A%0AFrom: ${encodeURIComponent(userEmail)}`;
    window.location.href = mailto;
  };

  return (
    <section id="contact" className="relative py-20 desk-surface border-t border-[#DDD8CE] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Top Header */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-8 border-b border-[#DCD6C8]">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-500 font-semibold mb-2">
                DISPATCH // DIRECT LINE
              </div>
              <h2 className="text-4xl sm:text-6xl font-sans font-black tracking-tight text-[#111111] uppercase leading-none">
                LET&rsquo;S MAKE<br />
                SOMETHING MOVE.
              </h2>
            </div>

            <div className="flex flex-col items-start md:items-end gap-1 font-mono text-xs text-neutral-600">
              <span className="text-emerald-700 font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                AVAILABLE FOR HIGH-IMPACT ROLES &amp; SPRINT ENGAGEMENTS
              </span>
              <span>Dubai, UAE / India · Global Remote</span>
            </div>
          </div>
        </Reveal>

        {/* Contact Desk Grid: Direct Email on Left + Fast Note on Right */}
        <Reveal delay={80}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start my-6">
          
          {/* Left Column: Direct Access & Channels (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#DDD8CE] shadow-md relative">
              <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 font-semibold mb-2">
                DIRECT CHANNELS
              </div>
              
              <h3 className="text-2xl font-sans font-bold text-neutral-900 mb-3">
                Reach Out Directly
              </h3>
              
              <p className="text-sm text-neutral-600 font-sans leading-relaxed mb-6 font-light">
                Whether you need to architect a B2B GTM model, scale brand distribution, or build automated market intelligence pipelines, send a direct email.
              </p>

              {/* Single-Click Email Copy Card */}
              <div 
                data-cursor="LET'S TALK →"
                className="flex items-center justify-between p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E0DDD5] mb-4"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <Mail className="w-4 h-4 text-neutral-500 shrink-0" />
                  <span className="font-mono text-xs sm:text-sm font-semibold text-neutral-900 truncate select-all">
                    work.asheshthakur@gmail.com
                  </span>
                </div>
                <button
                  onClick={handleCopy}
                  className="px-3 py-1.5 rounded-lg bg-[#111111] text-white font-mono text-xs hover:bg-neutral-800 transition-colors flex items-center gap-1.5 shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn Direct Link */}
              <a
                href="https://www.linkedin.com/in/asheshthakur/"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="LET'S TALK →"
                className="flex items-center justify-between p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E0DDD5] hover:border-neutral-900 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <svg className="w-4 h-4 text-blue-600 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28" />
                  </svg>
                  <span className="font-mono text-xs sm:text-sm text-neutral-800 font-medium">
                    linkedin.com/in/asheshthakur/
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              {/* Location indicator */}
              <div className="mt-4 pt-4 border-t border-neutral-100 flex items-center justify-between font-mono text-xs text-neutral-500">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                  <span>Dubai, UAE / India</span>
                </span>
                <span>GST / IST</span>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Note Dispatch (6 cols) */}
          <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-2xl border border-[#DDD8CE] shadow-md">
            <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 font-semibold mb-2">
              QUICK NOTE
            </div>

            <h3 className="text-2xl font-sans font-bold text-neutral-900 mb-4">
              Send a Message
            </h3>

            <form onSubmit={handleSend} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-neutral-600 mb-1 uppercase">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E0DDD5] text-neutral-900 font-mono text-xs focus:outline-none focus:border-neutral-900 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-600 mb-1 uppercase">
                  Problem / Brief
                </label>
                <textarea
                  required
                  rows={4}
                  value={userNote}
                  onChange={(e) => setUserNote(e.target.value)}
                  placeholder="Describe your GTM challenge, launch mandate, or role..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E0DDD5] text-neutral-900 font-mono text-xs focus:outline-none focus:border-neutral-900 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#111111] text-white font-mono text-xs font-semibold hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <span>SEND DIRECTLY TO INBOX</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>
        </Reveal>

      </div>
    </section>
  );
}
