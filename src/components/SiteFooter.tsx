"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { SocialPlatformIcon } from "./SocialIcons";
import { resolveVisibleSocialLinks } from "@/lib/socialLinks";
import { usePortfolio } from "@/context/PortfolioContext";

export function SiteFooter() {
  const { data: portfolio } = usePortfolio();
  const personal = portfolio?.personal;
  const socialLinks = portfolio?.socialLinks;
  const router = useRouter();

  const handleSociusClick = (e: React.MouseEvent) => {
    e.preventDefault();
    router.push("/admin");
  };

  const visibleSocials = resolveVisibleSocialLinks(socialLinks, personal?.email);

  return (
    <footer className="w-full mt-6 bg-[var(--surface)] border-t border-[var(--divider)] text-[var(--foreground)] transition-colors duration-200">
      {/* Ultra-slim footer; mobile bottom padding sits flush under fixed bottom glass bar */}
      <div className="max-w-6xl xl:max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-2.5 pb-[72px] md:py-2.5 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#10B981] shrink-0"
              aria-hidden="true"
            />
            <span
              className="text-[13px] font-extrabold tracking-[-0.025em] text-[var(--foreground)] leading-none truncate"
              style={{ fontFamily: "'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif" }}
            >
              {personal?.footerBrandName || personal?.name || "Harsh Aryan"}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {visibleSocials.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target={item.platform === "email" ? undefined : "_blank"}
                rel={item.platform === "email" ? undefined : "noopener noreferrer"}
                className="w-6.5 h-6.5 inline-flex items-center justify-center rounded-md bg-[var(--background)] border border-[var(--divider)] hover:border-[var(--border)] hover:bg-[var(--brand-primary)] hover:text-[#171717] text-[var(--foreground)] transition-colors"
                title={item.label}
                aria-label={item.label}
              >
                <SocialPlatformIcon platform={item.platform} className="w-3 h-3" />
              </a>
            ))}
          </div>
        </div>

        <div className="pt-1.5 border-t border-dashed border-[var(--divider)]/70 flex items-center justify-between gap-2 font-mono text-[9px] text-[var(--muted-foreground)]">
          <span className="truncate">
            {personal?.footerTagline || "crafting with code & mathematics"}
          </span>

          <button
            type="button"
            onClick={handleSociusClick}
            className="px-1.5 py-0.5 rounded-full bg-[var(--background)] border border-[var(--divider)] hover:border-[var(--border)] hover:text-[var(--foreground)] transition-colors select-none cursor-pointer tracking-wider lowercase font-bold shrink-0"
            title="Open Socius Admin Console"
            aria-label="Open Socius Admin Console"
          >
            {personal?.footerEasterEggText || "socius"}
          </button>
        </div>
      </div>
    </footer>
  );
}
