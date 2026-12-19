"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUp, FileText } from "lucide-react";
import { SocialPlatformIcon } from "./SocialIcons";
import { resolveVisibleSocialLinks } from "@/lib/socialLinks";
import { usePortfolio } from "@/context/PortfolioContext";
import { resolveValidResumeUrl } from "@/lib/coverSkills";
import { ThemeToggle } from "./ThemeToggle";

export function SiteFooter() {
  const { data: portfolio, openCover, verifiedLocalResumeUrl } = usePortfolio();
  const personal = portfolio?.personal;
  const socialLinks = portfolio?.socialLinks;
  const router = useRouter();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const resumeUrl = resolveValidResumeUrl(personal?.resumeUrl, verifiedLocalResumeUrl);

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

  const directoryItems = [
    { id: "cover", label: "Cover", href: "#cover", color: "#FDE047" },
    { id: "about", label: "About", href: "/#about", color: "#FB923C" },
    { id: "projects", label: "Projects", href: "/#projects", color: "#6366F1" },
    { id: "certificates", label: "Certs", href: "/#certificates", color: "#10B981" },
    { id: "contact", label: "Contact", href: "/#contact", color: "#F472B6" },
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

  const visibleSocials = resolveVisibleSocialLinks(socialLinks, personal?.email);

  return (
    <footer className="w-full max-w-6xl xl:max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-6 pb-5 sm:pb-6">
      <div className="relative overflow-hidden rounded-2xl bg-[var(--surface)] border-[1.5px] border-[var(--border)] shadow-[4px_4px_0_var(--border)] text-[var(--foreground)] transition-colors duration-200">
        {/* Razor-Slim Brand-Kit Spectrum Spine */}
        <div className="h-[3px] w-full flex" aria-hidden="true">
          <span className="flex-1 bg-[#FDE047]" />
          <span className="flex-1 bg-[#6366F1]" />
          <span className="flex-1 bg-[#10B981]" />
          <span className="flex-1 bg-[#06B6D4]" />
          <span className="flex-1 bg-[#F472B6]" />
          <span className="flex-1 bg-[#FB923C]" />
        </div>

        <div className="px-3.5 py-2.5 sm:px-5 sm:py-3">
          {/* ── SLIM UNIFIED BAR (Single Row on Laptop, Two Tight Rows on Phone) ── */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 lg:gap-4">
            {/* Brand Stamp + Subtle Pulse */}
            <div className="flex items-center justify-between lg:justify-start gap-2.5 min-w-0">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-2 h-2 rounded-full bg-[#10B981] ring-2 ring-[#10B981]/25 shrink-0"
                  aria-hidden="true"
                />
                <span
                  className="text-[14px] sm:text-[15px] font-extrabold tracking-[-0.03em] text-[var(--foreground)] leading-none truncate"
                  style={{ fontFamily: "'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif" }}
                >
                  {personal?.footerBrandName || personal?.name || "Harsh Aryan"}
                </span>
              </div>

              {/* Mobile-only tiny Back-to-Top stamp on brand row to save vertical space */}
              <button
                type="button"
                onClick={scrollToTop}
                className="lg:hidden h-7 inline-flex items-center gap-1 px-2.5 rounded-lg bg-[var(--brand-primary)] border-[1.5px] border-[#171717] shadow-[1.5px_1.5px_0_#171717] text-[#171717] font-mono text-[9.5px] font-black uppercase cursor-pointer active:translate-y-0.5 transition-transform shrink-0"
                title="Return to Top"
                aria-label="Return to Top"
              >
                <ArrowUp className="w-3 h-3 stroke-[2.6]" />
                <span>Top</span>
              </button>
            </div>

            {/* Slim Chapter Index Pill Rail */}
            <nav
              aria-label="Site Directory"
              onMouseLeave={() => setHoveredId(null)}
              className="flex items-center justify-start lg:justify-center gap-1 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden py-0.5"
            >
              {directoryItems.map((item) => {
                const isHovered = hoveredId === item.id;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleDirectoryClick(e, item)}
                    onMouseEnter={() => setHoveredId(item.id)}
                    className="relative inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[10px] sm:text-[10.5px] font-bold text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isHovered && (
                      <motion.span
                        layoutId="footer-slim-pill"
                        transition={{ type: "spring", stiffness: 460, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[var(--background)] border border-[var(--divider)] -z-0"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className="relative z-10 w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: item.color }}
                      aria-hidden="true"
                    />
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                );
              })}

              {resumeUrl && (
                <Link
                  href={resumeUrl}
                  target={resumeUrl.startsWith("http") ? "_blank" : undefined}
                  rel={resumeUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FDE047]/22 dark:bg-[#FDE047]/15 border border-[#854D0E]/25 dark:border-[#FDE047]/40 font-mono text-[10px] sm:text-[10.5px] font-black text-[var(--highlight-text)] hover:bg-[#FDE047] hover:text-[#171717] transition-colors whitespace-nowrap shrink-0"
                >
                  <FileText className="w-2.5 h-2.5" />
                  <span>Resume</span>
                </Link>
              )}
            </nav>

            {/* Right Controls: Social Icons, Mobile Theme Toggle & Desktop Top Stamp */}
            <div className="flex items-center justify-between lg:justify-end gap-2 pt-2 border-t border-dashed border-[var(--divider)] lg:pt-0 lg:border-t-0 shrink-0">
              <div className="flex items-center gap-1.5">
                {visibleSocials.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.platform === "email" ? undefined : "_blank"}
                    rel={item.platform === "email" ? undefined : "noopener noreferrer"}
                    className="w-7.5 h-7.5 inline-flex items-center justify-center rounded-lg bg-[var(--background)] border border-[var(--divider)] hover:border-[var(--border)] hover:bg-[var(--brand-primary)] hover:text-[#171717] text-[var(--foreground)] hover:-translate-y-0.5 transition-all"
                    title={item.label}
                    aria-label={item.label}
                  >
                    <SocialPlatformIcon platform={item.platform} className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>

              {/* Theme Toggle in Footer (Mobile only; desktop lives inside floating HOME pill) */}
              <div className="flex md:hidden items-center">
                <ThemeToggle />
              </div>

              {/* Desktop Back to Top Stamp */}
              <button
                type="button"
                onClick={scrollToTop}
                className="hidden lg:inline-flex h-7.5 items-center gap-1 px-2.5 rounded-lg bg-[var(--brand-primary)] hover:opacity-90 text-[#171717] border-[1.5px] border-[#171717] shadow-[2px_2px_0_#171717] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer font-mono text-[10px] font-black uppercase"
                title="Return to Top"
                aria-label="Return to Top"
              >
                <ArrowUp className="w-3 h-3 stroke-[2.6]" />
                <span>Top</span>
              </button>
            </div>
          </div>

          {/* ── MICRO COLOPHON LINE (Ultra-Slim End-Stamp) ── */}
          <div className="mt-2 pt-2 border-t border-dashed border-[var(--divider)]/80 flex items-center justify-between gap-2 font-mono text-[9.5px] sm:text-[10px] text-[var(--muted-foreground)]">
            <span className="truncate">
              {personal?.footerTagline || "crafting with code & mathematics"}
            </span>

            <button
              type="button"
              onClick={handleSociusClick}
              className="px-2 py-0.5 rounded-full bg-[var(--background)] border border-[var(--divider)] hover:border-[var(--border)] hover:text-[var(--foreground)] transition-colors select-none cursor-pointer tracking-wider lowercase font-bold shrink-0"
              title="Open Socius Admin Console"
              aria-label="Open Socius Admin Console"
            >
              {personal?.footerEasterEggText || "socius"}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
