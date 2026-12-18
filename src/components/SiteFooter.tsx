"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { usePortfolio } from "@/context/PortfolioContext";
import { ThemeToggle } from "./ThemeToggle";

export function SiteFooter() {
  const { data: portfolio, openCover } = usePortfolio();
  const personal = portfolio?.personal;
  const socialLinks = portfolio?.socialLinks;
  const router = useRouter();

  // Single-Click Trigger to open Admin Console (/admin)
  const handleSociusClick = (e: React.MouseEvent) => {
    e.preventDefault();
    router.push("/admin");
  };

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const directoryItems = [
    { id: "cover", label: "Cover", href: "#cover", dot: "bg-amber-500" },
    { id: "about", label: "About", href: "/#about", dot: "bg-orange-500" },
    { id: "projects", label: "Projects", href: "/#projects", dot: "bg-indigo-500" },
    { id: "certificates", label: "Certificates", href: "/#certificates", dot: "bg-emerald-500" },
    { id: "contact", label: "Dispatch Desk", href: "/#contact", dot: "bg-rose-500" },
  ];

  const handleDirectoryClick = (e: React.MouseEvent, item: (typeof directoryItems)[0]) => {
    if (item.id === "cover") {
      e.preventDefault();
      openCover();
      scrollToTop();
      return;
    }
    const target = document.getElementById(item.id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="w-full mt-8 sm:mt-12 pt-4 sm:pt-5 pb-6 sm:pb-5 border-t border-black/10 dark:border-white/10 bg-gradient-to-b from-stone-100/75 to-stone-200/50 dark:from-[#0c0d12]/85 dark:to-[#07080d]/95 backdrop-blur-xl text-black dark:text-white transition-colors duration-200">
      <div className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3.5">
        
        {/* ── MAIN TIER: BRAND (DESKTOP), SLIM EDITORIAL INDEX RAIL & CONNECT ── */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 lg:gap-4 pb-3.5 border-b border-black/10 dark:border-white/10">
          
          {/* Brand Lockup (Name hidden on mobile per compact phone layout) */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left gap-1">
            <h3 className="hidden sm:block font-hero-heading text-lg sm:text-xl font-black uppercase tracking-tight text-black dark:text-white leading-none">
              {personal?.footerBrandName || personal?.name || "HARSH ARYAN"}
            </h3>

            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] text-stone-500 dark:text-stone-400 leading-tight">
              <span className="text-amber-500 dark:text-amber-400" aria-hidden="true">✦</span>
              <span>{personal?.footerSubtitle || "Teaching machines to learn • Scientific software"}</span>
            </p>
          </div>

          {/* Slim Editorial Index Navigation Strip */}
          <nav
            aria-label="Site Directory"
            onMouseLeave={() => setHoveredId(null)}
            className="w-full lg:w-auto flex justify-center"
          >
            <div className="inline-flex flex-wrap items-center justify-center py-1 px-2 border-y border-black/10 dark:border-white/10 lg:border-y-0 lg:px-0">
              {directoryItems.map((item, idx) => {
                const isHovered = hoveredId === item.id;

                return (
                  <React.Fragment key={item.id}>
                    {idx > 0 && (
                      <span
                        aria-hidden="true"
                        className="px-1.5 sm:px-2 font-mono text-[10px] text-black/20 dark:text-white/20 select-none"
                      >
                        /
                      </span>
                    )}
                    <Link
                      href={item.href}
                      onClick={(e) => handleDirectoryClick(e, item)}
                      onMouseEnter={() => setHoveredId(item.id)}
                      className={`relative inline-flex items-center gap-1 py-0.5 font-mono text-[10.5px] sm:text-[11px] tracking-tight sm:tracking-normal font-semibold transition-colors duration-150 cursor-pointer select-none whitespace-nowrap ${
                        isHovered
                          ? "text-black dark:text-white"
                          : "text-stone-600 dark:text-stone-400 hover:text-black dark:hover:text-white"
                      }`}
                    >
                      {item.id === "cover" && (
                        <span className={`w-1.5 h-1.5 rounded-full ${item.dot} shrink-0`} />
                      )}
                      <span>{item.label}</span>
                      {isHovered && (
                        <motion.span
                          layoutId="footer-nav-underline"
                          transition={{ type: "spring", stiffness: 450, damping: 32 }}
                          className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full bg-black dark:bg-white"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  </React.Fragment>
                );
              })}
            </div>
          </nav>

          {/* Compact Social Icons, Theme Toggle & Back to Top */}
          <div className="flex items-center justify-center gap-2 w-full lg:w-auto">
            {/* GitHub */}
            <a
              href={socialLinks?.github || "https://github.com/harsharyann"}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 inline-flex items-center justify-center rounded-lg bg-white/90 dark:bg-stone-900 border border-black/15 dark:border-white/15 text-black dark:text-white shadow-2xs hover:-translate-y-0.5 hover:border-black dark:hover:border-white transition-all"
              title="GitHub Profile"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-3.5 h-3.5" />
            </a>

            {/* LinkedIn */}
            <a
              href={socialLinks?.linkedin || "https://linkedin.com"}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 inline-flex items-center justify-center rounded-lg bg-white/90 dark:bg-stone-900 border border-black/15 dark:border-white/15 text-[#0077b5] shadow-2xs hover:-translate-y-0.5 hover:border-black dark:hover:border-white transition-all"
              title="LinkedIn Profile"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
            </a>

            {/* Email */}
            <a
              href={`mailto:${personal?.email || "harsharyan@outlook.com"}`}
              className="w-8 h-8 inline-flex items-center justify-center rounded-lg bg-white/90 dark:bg-stone-900 border border-black/15 dark:border-white/15 text-rose-500 shadow-2xs hover:-translate-y-0.5 hover:border-black dark:hover:border-white transition-all"
              title="Email Dispatch"
              aria-label="Email Dispatch"
            >
              <Mail className="w-3.5 h-3.5" />
            </a>

            {/* Theme Toggle in Footer */}
            <div className="flex items-center">
              <ThemeToggle />
            </div>

            {/* Back to Top Pill */}
            <button
              type="button"
              onClick={scrollToTop}
              className="h-8 inline-flex items-center gap-1 px-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-black border border-black shadow-[2px_2px_0_#000] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer font-mono text-[10px] font-black uppercase"
              title="Return to Top"
              aria-label="Return to Top"
            >
              <ArrowUp className="w-3.5 h-3.5 stroke-[2.5]" />
              <span className="sm:hidden">Top</span>
            </button>
          </div>
        </div>

        {/* ── LOWER SLIM TIER: TAGLINE & SOCIUS ADMIN TRIGGER (SINGLE ROW) ── */}
        <div className="flex flex-row items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono text-stone-500 dark:text-stone-500">
          <div className="tracking-wide truncate">
            {personal?.footerTagline || "crafting with code & mathematics"}
          </div>

          {/* Single-Click Socius Admin Button */}
          <button
            type="button"
            onClick={handleSociusClick}
            className="font-mono text-[10.5px] sm:text-[11px] text-stone-500/90 dark:text-stone-500 hover:text-amber-600 dark:hover:text-amber-400 transition-colors select-none cursor-pointer tracking-wider lowercase hover:underline shrink-0"
            title="Open Socius Admin Console (Single Click)"
            aria-label="Open Socius Admin Console"
          >
            {personal?.footerEasterEggText || "socius"}
          </button>
        </div>
      </div>
    </footer>
  );
}
