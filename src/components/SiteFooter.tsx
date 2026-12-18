"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUp, Mail, Home, User, FolderCode, Award, Send } from "lucide-react";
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
    { id: "cover", label: "Cover", href: "#cover", icon: Home, dot: "bg-amber-500" },
    { id: "about", label: "About", href: "/#about", icon: User, dot: "bg-orange-500" },
    { id: "projects", label: "Projects", href: "/#projects", icon: FolderCode, dot: "bg-indigo-500" },
    { id: "certificates", label: "Certificates", href: "/#certificates", icon: Award, dot: "bg-emerald-500" },
    { id: "contact", label: "Dispatch Desk", href: "/#contact", icon: Send, dot: "bg-rose-500" },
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
    <footer className="w-full mt-12 sm:mt-16 pt-7 pb-8 border-t border-black/10 dark:border-white/10 bg-stone-100/70 dark:bg-[#0c0d12]/80 backdrop-blur-xl text-black dark:text-white transition-colors duration-200">
      <div className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* ── MAIN TIER: BRAND, MODERN NAVIGATION DOCK & CONNECT ── */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-5 border-b border-black/10 dark:border-white/10">
          
          {/* Brand & Mini Moniker */}
          <div className="space-y-1">
            <h3 className="font-['Space_Grotesk'] text-xl sm:text-2xl font-black uppercase tracking-tight text-black dark:text-white">
              {personal?.footerBrandName || personal?.name || "HARSH ARYAN"}
            </h3>
            <p className="font-mono text-xs text-stone-500 dark:text-stone-400">
              {personal?.footerSubtitle || "Teaching machines to learn • Scientific software"}
            </p>
          </div>

          {/* Modern Floating Glass Navigation Dock */}
          <nav
            aria-label="Site Directory"
            onMouseLeave={() => setHoveredId(null)}
            className="w-full lg:w-auto overflow-x-auto py-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            <div className="inline-flex items-center gap-0.5 p-1 rounded-2xl bg-white/85 dark:bg-white/[0.04] border border-black/10 dark:border-white/10 shadow-[0_8px_24px_-10px_rgba(0,0,0,0.12)] dark:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.65)] backdrop-blur-md whitespace-nowrap">
              {directoryItems.map((item) => {
                const isHovered = hoveredId === item.id;
                const Icon = item.icon;

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleDirectoryClick(e, item)}
                    onMouseEnter={() => setHoveredId(item.id)}
                    className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-[11.5px] font-semibold transition-colors duration-150 cursor-pointer select-none ${
                      isHovered
                        ? "text-white dark:text-black"
                        : "text-stone-600 dark:text-stone-300 hover:text-black dark:hover:text-white"
                    }`}
                  >
                    {isHovered && (
                      <motion.span
                        layoutId="footer-nav-active-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-neutral-900 dark:bg-white shadow-xs"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <Icon className="w-3.5 h-3.5 opacity-80" />
                      <span>{item.label}</span>
                      {item.id === "cover" && !isHovered && (
                        <span className={`w-1.5 h-1.5 rounded-full ${item.dot}`} />
                      )}
                    </span>
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* Social Icons & Back to Top */}
          <div className="flex items-center gap-2.5 self-start lg:self-auto">
            {/* GitHub */}
            <a
              href={socialLinks?.github || "https://github.com/harsharyann"}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-white dark:bg-stone-900 border border-black/20 dark:border-white/20 text-black dark:text-white shadow-2xs hover:-translate-y-0.5 transition-all"
              title="GitHub Profile"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            {/* LinkedIn */}
            <a
              href={socialLinks?.linkedin || "https://linkedin.com"}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-white dark:bg-stone-900 border border-black/20 dark:border-white/20 text-[#0077b5] shadow-2xs hover:-translate-y-0.5 transition-all"
              title="LinkedIn Profile"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            {/* Email */}
            <a
              href={`mailto:${personal?.email || "harsharyan@outlook.com"}`}
              className="p-2 rounded-xl bg-white dark:bg-stone-900 border border-black/20 dark:border-white/20 text-rose-500 shadow-2xs hover:-translate-y-0.5 transition-all"
              title="Email Dispatch"
              aria-label="Email Dispatch"
            >
              <Mail className="w-4 h-4" />
            </a>

            {/* Theme Toggle in Footer */}
            <div className="ml-1">
              <ThemeToggle />
            </div>

            {/* Back to Top Icon */}
            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-black border border-black shadow-xs hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer ml-1"
              title="Return to Top"
              aria-label="Return to Top"
            >
              <ArrowUp className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* ── LOWER SLIM TIER: SECRET SOCIUS 5-CLICK TRIGGER ── */}
        <div className="flex items-center justify-between text-[11px] font-mono text-stone-400 dark:text-stone-600 pt-1">
          <div className="text-[10px] tracking-wide">
            {personal?.footerTagline || "crafting with code & mathematics"}
          </div>

          {/* Single-Click Socius Admin Button */}
          <button
            type="button"
            onClick={handleSociusClick}
            className="font-mono text-[11px] text-stone-400/80 dark:text-stone-600 hover:text-amber-600 dark:hover:text-amber-400 transition-colors select-none cursor-pointer tracking-wider lowercase hover:underline"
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
