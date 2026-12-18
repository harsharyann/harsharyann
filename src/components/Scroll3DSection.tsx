"use client";

import React from "react";
import { motion } from "framer-motion";

interface Scroll3DSectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  chapterNumber?: string;
  chapterName?: string;
  accentColor?: string;
}

export function Scroll3DSection({
  children,
  id,
  className = "",
  chapterNumber,
  chapterName,
  accentColor = "#f59e0b",
}: Scroll3DSectionProps) {
  return (
    <div
      id={id}
      className={`relative w-full scroll-mt-14 sm:scroll-mt-20 ${className}`}
    >
      {/* ── CHAPTER AMBIENT TRANSITION SEAM (Glowing threshold line) ── */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-4/5 max-w-4xl h-[1.5px] opacity-40 blur-[0.5px]"
        style={{
          background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
        }}
        aria-hidden="true"
      />

      {/* ── CHAPTER BOOKMARK RIBBON (One-shot reveal, zero scroll-edge bounce) ── */}
      {(chapterNumber || chapterName) && (
        <div className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-3 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="group relative inline-flex items-center gap-3 px-4 sm:px-5 py-2 rounded-full bg-white/85 dark:bg-stone-900/85 backdrop-blur-md border-2 border-black dark:border-white select-none transition-transform duration-200 hover:-translate-y-0.5"
            style={{
              boxShadow: `4px 4px 0 ${accentColor}, inset 0 1px 1.5px 0 rgba(255, 255, 255, 0.7)`,
            }}
          >
            {chapterNumber && (
              <span
                className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase text-white tracking-widest shadow-xs"
                style={{ backgroundColor: accentColor }}
              >
                #{chapterNumber}
              </span>
            )}
            {chapterName && (
              <span className="font-hero-heading text-sm sm:text-base uppercase tracking-wider text-black dark:text-white">
                {chapterName}
              </span>
            )}
            <span
              className="font-bold group-hover:rotate-45 transition-transform"
              style={{ color: accentColor }}
            >
              ✦
            </span>
          </motion.div>
        </div>
      )}

      {/* ── JITTER-FREE ONE-SHOT SECTION REVEAL ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.04 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="w-full"
      >
        {children}
      </motion.div>

      {/* ── BOTTOM CHAPTER EXIT SEAM (Soft subtle fade) ── */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 max-w-3xl h-[1px] opacity-25"
        style={{
          background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
        }}
        aria-hidden="true"
      />
    </div>
  );
}
