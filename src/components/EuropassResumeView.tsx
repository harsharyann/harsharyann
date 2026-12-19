"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Printer,
  Mail,
  MapPin,
  Phone,
  Globe,
  ExternalLink,
} from "lucide-react";
import type { PortfolioData } from "@/data/portfolioData";
import { usePortfolio } from "@/context/PortfolioContext";
import { buildPhotoFallbackChain, getPhotoFramingStyle } from "@/lib/photoFraming";
import { resolveVisibleSocialLinks } from "@/lib/socialLinks";
import { formatExperiencePeriod } from "@/lib/experiencePeriod";

function EuropassMark({ color }: { color: string }) {
  return (
    <div className="inline-flex items-center gap-2 select-none shrink-0" aria-label="Europass Curriculum Vitae">
      <svg viewBox="0 0 36 24" className="w-8 h-5.5 rounded-[2px] shrink-0" aria-hidden="true">
        <rect width="36" height="24" fill={color} rx="2" />
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const cx = Number((18 + Math.cos(angle) * 7.2).toFixed(2));
          const cy = Number((12 + Math.sin(angle) * 7.2).toFixed(2));
          return <circle key={i} cx={cx} cy={cy} r="1.05" fill="#FDE047" />;
        })}
      </svg>
      <div className="leading-none">
        <div
          className="text-[11px] font-black tracking-[0.06em] uppercase"
          style={{ color }}
        >
          europass
        </div>
        <div className="text-[7.5px] font-bold uppercase tracking-[0.14em] text-[#57534E] mt-0.5">
          Curriculum Vitae
        </div>
      </div>
    </div>
  );
}

export interface EuropassResumeViewProps {
  dataOverride?: PortfolioData;
  isPreview?: boolean;
}

export function EuropassResumeView({
  dataOverride,
  isPreview = false,
}: EuropassResumeViewProps) {
  const { data: contextData } = usePortfolio();
  const portfolio = dataOverride ?? contextData;
  const p = portfolio.personal;
  const [failedPhotoUrls, setFailedPhotoUrls] = useState<string[]>([]);

  // All styling & section controls come strictly from Admin Panel settings
  const template: "europass" | "ats" = p.resumeCvTemplate === "ats" ? "ats" : "europass";
  const accent = (p.resumeCvAccent || "#003399").trim() || "#003399";
  const compact = p.resumeCvCompact === true;

  const showPhoto = p.resumeCvShowPhoto !== false;
  const showSummary = p.resumeCvShowSummary !== false;
  const showExperience = p.resumeCvShowExperience !== false;
  const showEducation = p.resumeCvShowEducation !== false;
  const showProjects = p.resumeCvShowProjects !== false;
  const showSkills = p.resumeCvShowSkills !== false;
  const showCerts = p.resumeCvShowCerts !== false;
  const showLaurels = p.resumeCvShowLaurels !== false;
  const showLanguages = p.resumeCvShowLanguages !== false;

  // Resolve real photo chain
  const photoCandidates = useMemo(
    () =>
      buildPhotoFallbackChain(
        p.aboutPhotoUrl || p.coverPhotoUrl || p.desktopPhotoUrl,
        p.coverPhotoUrl || p.mobilePhotoUrl
      ),
    [p.aboutPhotoUrl, p.coverPhotoUrl, p.desktopPhotoUrl, p.mobilePhotoUrl]
  );
  const photoSrc =
    photoCandidates.find((src) => !failedPhotoUrls.includes(src)) ||
    photoCandidates[photoCandidates.length - 1];

  // Authoritative live data slices (only visible records)
  const experiences = useMemo(() => {
    const raw = (portfolio.experiences || []).slice();
    return raw.sort((a, b) => {
      const aHas = typeof a.sortOrder === "number";
      const bHas = typeof b.sortOrder === "number";
      if (aHas && bHas && a.sortOrder !== b.sortOrder) return (a.sortOrder ?? 0) - (b.sortOrder ?? 0);
      if (a.isCurrent && !b.isCurrent) return -1;
      if (!a.isCurrent && b.isCurrent) return 1;
      return 0;
    });
  }, [portfolio.experiences]);

  const maxProjects = Math.max(1, Math.min(20, p.resumeCvMaxProjects ?? 6));
  const maxCerts = Math.max(1, Math.min(20, p.resumeCvMaxCerts ?? 6));

  const projects = useMemo(
    () => (portfolio.projects || []).filter((item) => item.isVisible !== false).slice(0, maxProjects),
    [portfolio.projects, maxProjects]
  );
  const certs = useMemo(
    () => (portfolio.certificates || []).filter((item) => item.isVisible !== false).slice(0, maxCerts),
    [portfolio.certificates, maxCerts]
  );
  const laurels = useMemo(
    () => (portfolio.laurelItems || []).filter((item) => item.isVisible !== false),
    [portfolio.laurelItems]
  );
  const skillGroups = portfolio.skills || [];

  // Education entries: custom CV education if provided in Admin, else live profile education
  const educationList = useMemo(() => {
    if (Array.isArray(p.resumeCvEducation) && p.resumeCvEducation.length > 0) {
      return p.resumeCvEducation;
    }
    const degree = (p.degree || p.aboutEducationDegree || "").trim();
    const institution = (p.aboutWorkPlace || p.college || "").trim();
    if (!degree && !institution) return [];
    return [
      {
        id: "primary-edu",
        degree: degree || "Undergraduate Studies",
        institution,
        period: (p.year || "").trim(),
        location: (p.location || "").trim(),
        score: (p.cgpa || "").trim(),
        details: "",
      },
    ];
  }, [p]);

  const visibleSocials = useMemo(
    () => resolveVisibleSocialLinks(portfolio.socialLinks, p.email).filter((s) => s.platform !== "email"),
    [portfolio.socialLinks, p.email]
  );

  const summaryText = (p.resumeCvSummary || p.bio || p.headline || "").trim();
  const displaySubtitle = (p.resumeCvSubtitle || p.aboutCurrentWork || p.role || "").trim();
  const displayEmail = (p.email || "").trim();
  const displayPhone = (p.resumeCvPhone || "").trim();
  const displayAddress = (p.resumeCvAddress || p.location || "").trim();
  const displayNationality = (p.resumeCvNationality || "").trim();
  const displayWebsite = (p.resumeCvWebsite || "https://harsharyann.me").trim();
  const languagesList = (p.resumeCvLanguages || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const handlePrint = () => {
    if (typeof window !== "undefined") window.print();
  };

  const textSize = compact ? "text-[10.5px]" : "text-[11.5px]";
  const sectionGap = compact ? "space-y-3.5" : "space-y-5";
  const pagePad = compact ? "p-6 sm:p-7" : "p-7 sm:p-10";

  return (
    <div
      className={
        isPreview
          ? "w-full"
          : "min-h-screen bg-[var(--background)] text-[var(--foreground)] py-4 sm:py-6 px-3 sm:px-6 print:bg-white print:p-0 print:min-h-0"
      }
    >
      {/* ── MINIMAL PUBLIC BAR: Portfolio Back + Print / PDF Only (Hidden on Print) ── */}
      {!isPreview && (
        <div className="max-w-[210mm] mx-auto mb-4 print:hidden">
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--surface)] border-[1.5px] border-[var(--border)] shadow-[2px_2px_0_var(--border)] font-mono text-[11px] font-black uppercase tracking-wider text-[var(--foreground)] hover:-translate-y-0.5 transition-transform"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Portfolio</span>
            </Link>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--brand-primary)] border-[1.5px] border-[#171717] shadow-[2.5px_2.5px_0_#171717] text-[#171717] font-mono text-[11px] font-black uppercase tracking-wider cursor-pointer hover:-translate-y-0.5 active:translate-y-0 transition-transform"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
          </div>
        </div>
      )}

      {/* ── A4 PRINTABLE EUROPASS / ATS CV SHEET ── */}
      <article
        id="europass-cv-sheet"
        className={`mx-auto bg-white text-[#171717] ${
          isPreview
            ? "w-full rounded-xl border border-black/15 shadow-sm"
            : "max-w-[210mm] min-h-[297mm] rounded-xl border border-[#171717]/15 dark:border-white/15 shadow-[0_18px_50px_-16px_rgba(0,0,0,0.22)] dark:shadow-[0_24px_60px_-16px_rgba(0,0,0,0.75)]"
        } ${pagePad} print:max-w-none print:min-h-0 print:rounded-none print:border-0 print:shadow-none print:p-0`}
        style={{
          fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif",
          WebkitPrintColorAdjust: "exact",
          printColorAdjust: "exact",
        }}
      >
        {/* Top Accent Rule */}
        <div
          className="h-1.5 w-full rounded-full mb-5 print:mb-4"
          style={{ backgroundColor: accent }}
        />

        {template === "europass" ? (
          /* ═══════════════════════════════════════════════════════════ */
          /* ── AUTHENTIC EUROPASS TWO-COLUMN CURRICULUM VITAE LAYOUT ── */
          /* ═══════════════════════════════════════════════════════════ */
          <div className={sectionGap}>
            {/* Header Row */}
            <header className="flex flex-col sm:flex-row sm:items-start gap-5 pb-4 border-b border-black/12">
              {showPhoto && (
                <div className="relative w-24 h-28 rounded-md overflow-hidden border border-black/15 bg-stone-100 shrink-0">
                  <Image
                    src={photoSrc}
                    alt={p.name || "Candidate Photo"}
                    fill
                    unoptimized
                    sizes="96px"
                    className="object-cover"
                    style={getPhotoFramingStyle(
                      p.aboutPhotoZoom ?? p.coverPhotoZoom,
                      p.aboutPhotoPositionX ?? p.coverPhotoPositionX,
                      p.aboutPhotoPositionY ?? p.coverPhotoPositionY
                    )}
                    onError={() =>
                      setFailedPhotoUrls((prev) =>
                        prev.includes(photoSrc) ? prev : [...prev, photoSrc]
                      )
                    }
                  />
                </div>
              )}

              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h1
                      className="text-2xl sm:text-[28px] font-extrabold tracking-[-0.025em] leading-tight text-[#171717]"
                      style={{ fontFamily: "'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif" }}
                    >
                      {p.name || "Harsh Aryan"}
                    </h1>
                    {displaySubtitle && (
                      <p
                        className="text-[12.5px] font-bold mt-0.5"
                        style={{ color: accent }}
                      >
                        {displaySubtitle}
                      </p>
                    )}
                  </div>
                  <EuropassMark color={accent} />
                </div>

                {/* Personal Information Grid */}
                <div className={`grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-1 pt-1 text-[#44403C] ${compact ? "text-[9.5px]" : "text-[10.5px]"}`}>
                  {displayEmail && (
                    <a href={`mailto:${displayEmail}`} className="inline-flex items-center gap-1.5 hover:underline min-w-0">
                      <Mail className="w-3 h-3 shrink-0" style={{ color: accent }} />
                      <span className="truncate">{displayEmail}</span>
                    </a>
                  )}
                  {displayPhone && (
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="w-3 h-3 shrink-0" style={{ color: accent }} />
                      <span>{displayPhone}</span>
                    </span>
                  )}
                  {displayAddress && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3 h-3 shrink-0" style={{ color: accent }} />
                      <span>{displayAddress}</span>
                    </span>
                  )}
                  {displayWebsite && (
                    <a href={displayWebsite} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline min-w-0">
                      <Globe className="w-3 h-3 shrink-0" style={{ color: accent }} />
                      <span className="truncate">{displayWebsite.replace(/^https?:\/\//i, "")}</span>
                    </a>
                  )}
                  {displayNationality && (
                    <span className="inline-flex items-center gap-1.5">
                      <span className="font-bold uppercase text-[9px]" style={{ color: accent }}>Nationality:</span>
                      <span>{displayNationality}</span>
                    </span>
                  )}
                  {visibleSocials.slice(0, 3).map((soc) => (
                    <a
                      key={soc.id}
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:underline min-w-0"
                    >
                      <ExternalLink className="w-2.5 h-2.5 shrink-0" style={{ color: accent }} />
                      <span className="truncate">{soc.href.replace(/^https?:\/\/(www\.)?/i, "")}</span>
                    </a>
                  ))}
                </div>
              </div>
            </header>

            {/* Profile Summary */}
            {showSummary && summaryText && (
              <section className="grid grid-cols-1 sm:grid-cols-[155px_1fr] gap-2 sm:gap-5">
                <h2
                  className="text-[10.5px] font-black uppercase tracking-[0.12em] pt-0.5 sm:text-right sm:pr-4 sm:border-r-2"
                  style={{ color: accent, borderColor: accent }}
                >
                  About Me
                </h2>
                <p className={`${textSize} leading-relaxed text-[#292524]`}>
                  {summaryText}
                </p>
              </section>
            )}

            {/* Work Experience */}
            {showExperience && experiences.length > 0 && (
              <section className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-[155px_1fr] gap-2 sm:gap-5 items-center">
                  <h2
                    className="text-[10.5px] font-black uppercase tracking-[0.12em] sm:text-right sm:pr-4 sm:border-r-2"
                    style={{ color: accent, borderColor: accent }}
                  >
                    Work Experience
                  </h2>
                  <div className="h-[1px] bg-black/10" />
                </div>

                <div className="space-y-3">
                  {experiences.map((exp) => {
                    const period = formatExperiencePeriod(exp.period, exp.isCurrent);
                    return (
                      <div
                        key={exp.id}
                        className="grid grid-cols-1 sm:grid-cols-[155px_1fr] gap-1 sm:gap-5 break-inside-avoid"
                      >
                        <div className="sm:text-right sm:pr-4 font-mono text-[9.5px] font-bold text-[#57534E] pt-0.5">
                          <div style={{ color: accent }}>{period}</div>
                          {exp.location && <div className="text-[9px] font-normal mt-0.5">{exp.location}</div>}
                          {exp.type && <div className="text-[8.5px] uppercase tracking-wider mt-0.5 opacity-75">{exp.type}</div>}
                        </div>
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-baseline gap-x-2">
                            <h3 className="text-[12.5px] font-extrabold text-[#171717] leading-tight">
                              {exp.role}
                            </h3>
                            <span className="text-[11px] font-bold" style={{ color: accent }}>
                              · {exp.company}
                            </span>
                          </div>
                          {exp.description && (
                            <p className={`${textSize} leading-snug text-[#44403C]`}>
                              {exp.description}
                            </p>
                          )}
                          {exp.highlights && exp.highlights.length > 0 && (
                            <ul className={`list-disc pl-4 space-y-0.5 text-[#292524] ${compact ? "text-[9.5px]" : "text-[10.5px]"}`}>
                              {exp.highlights.map((h, i) => (
                                <li key={i}>{h}</li>
                              ))}
                            </ul>
                          )}
                          {exp.skillsUsed && exp.skillsUsed.length > 0 && (
                            <div className="pt-0.5 text-[9px] font-mono font-semibold text-[#57534E]">
                              Tools: {exp.skillsUsed.join(" · ")}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Education & Training */}
            {showEducation && educationList.length > 0 && (
              <section className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-[155px_1fr] gap-2 sm:gap-5 items-center">
                  <h2
                    className="text-[10.5px] font-black uppercase tracking-[0.12em] sm:text-right sm:pr-4 sm:border-r-2"
                    style={{ color: accent, borderColor: accent }}
                  >
                    Education &amp; Training
                  </h2>
                  <div className="h-[1px] bg-black/10" />
                </div>

                <div className="space-y-2.5">
                  {educationList.map((edu) => (
                    <div
                      key={edu.id}
                      className="grid grid-cols-1 sm:grid-cols-[155px_1fr] gap-1 sm:gap-5 break-inside-avoid"
                    >
                      <div className="sm:text-right sm:pr-4 font-mono text-[9.5px] font-bold text-[#57534E] pt-0.5">
                        {edu.period && <div style={{ color: accent }}>{edu.period}</div>}
                        {edu.location && <div className="text-[9px] font-normal mt-0.5">{edu.location}</div>}
                      </div>
                      <div className="space-y-0.5">
                        <h3 className="text-[12.5px] font-extrabold text-[#171717] leading-tight">
                          {edu.degree}
                        </h3>
                        <div className="text-[11px] font-semibold text-[#44403C]">
                          {edu.institution}
                          {edu.score && <span className="ml-2 font-mono text-[10px]" style={{ color: accent }}>({edu.score})</span>}
                        </div>
                        {edu.details && (
                          <p className={`${compact ? "text-[9.5px]" : "text-[10.5px]"} text-[#57534E]`}>
                            {edu.details}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Selected Projects */}
            {showProjects && projects.length > 0 && (
              <section className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-[155px_1fr] gap-2 sm:gap-5 items-center">
                  <h2
                    className="text-[10.5px] font-black uppercase tracking-[0.12em] sm:text-right sm:pr-4 sm:border-r-2"
                    style={{ color: accent, borderColor: accent }}
                  >
                    Projects
                  </h2>
                  <div className="h-[1px] bg-black/10" />
                </div>

                <div className="space-y-2.5">
                  {projects.map((proj) => (
                    <div
                      key={proj.id}
                      className="grid grid-cols-1 sm:grid-cols-[155px_1fr] gap-1 sm:gap-5 break-inside-avoid"
                    >
                      <div className="sm:text-right sm:pr-4 font-mono text-[9px] font-bold uppercase tracking-wider text-[#57534E] pt-0.5">
                        {proj.category || "Project"}
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-[12px] font-extrabold text-[#171717]">
                            {proj.title}
                          </h3>
                          <div className="flex items-center gap-2 font-mono text-[8.5px]" style={{ color: accent }}>
                            {proj.githubUrl && (
                              <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                                GitHub
                              </a>
                            )}
                            {proj.liveUrl && (
                              <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                                Live
                              </a>
                            )}
                          </div>
                        </div>
                        {(proj.tagline || proj.description) && (
                          <p className={`${compact ? "text-[9.5px]" : "text-[10.5px]"} leading-snug text-[#44403C]`}>
                            {proj.tagline || proj.description}
                          </p>
                        )}
                        {proj.metrics && proj.metrics.length > 0 && (
                          <div className="text-[9.5px] font-semibold text-[#171717]">
                            Impact: {proj.metrics.slice(0, 2).join(" · ")}
                          </div>
                        )}
                        {proj.technologies && proj.technologies.length > 0 && (
                          <div className="text-[9px] font-mono text-[#57534E]">
                            {proj.technologies.join(" · ")}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Digital / Technical Skills */}
            {showSkills && skillGroups.length > 0 && (
              <section className="space-y-2.5 break-inside-avoid">
                <div className="grid grid-cols-1 sm:grid-cols-[155px_1fr] gap-2 sm:gap-5 items-center">
                  <h2
                    className="text-[10.5px] font-black uppercase tracking-[0.12em] sm:text-right sm:pr-4 sm:border-r-2"
                    style={{ color: accent, borderColor: accent }}
                  >
                    Digital Skills
                  </h2>
                  <div className="h-[1px] bg-black/10" />
                </div>

                <div className="space-y-1.5">
                  {skillGroups.map((group) => (
                    <div
                      key={group.category}
                      className="grid grid-cols-1 sm:grid-cols-[155px_1fr] gap-1 sm:gap-5"
                    >
                      <div className="sm:text-right sm:pr-4 text-[9.5px] font-bold text-[#44403C]">
                        {group.category}
                      </div>
                      <div className={`${compact ? "text-[9.5px]" : "text-[10.5px]"} text-[#171717]`}>
                        {(group.items || []).join(" · ")}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Certifications */}
            {showCerts && certs.length > 0 && (
              <section className="space-y-2.5 break-inside-avoid">
                <div className="grid grid-cols-1 sm:grid-cols-[155px_1fr] gap-2 sm:gap-5 items-center">
                  <h2
                    className="text-[10.5px] font-black uppercase tracking-[0.12em] sm:text-right sm:pr-4 sm:border-r-2"
                    style={{ color: accent, borderColor: accent }}
                  >
                    Certifications
                  </h2>
                  <div className="h-[1px] bg-black/10" />
                </div>

                <div className="space-y-1.5">
                  {certs.map((c) => (
                    <div
                      key={c.id}
                      className="grid grid-cols-1 sm:grid-cols-[155px_1fr] gap-1 sm:gap-5"
                    >
                      <div className="sm:text-right sm:pr-4 font-mono text-[9.5px] font-bold" style={{ color: accent }}>
                        {c.issueDate || "Verified"}
                      </div>
                      <div className={`${compact ? "text-[9.5px]" : "text-[10.5px]"} text-[#171717]`}>
                        <span className="font-bold">{c.title}</span>
                        {c.issuer && <span className="text-[#57534E]"> · {c.issuer}</span>}
                        {c.credentialId && (
                          <span className="ml-1.5 font-mono text-[8.5px] text-[#78716C]">
                            (ID: {c.credentialId})
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Honors & Laurels */}
            {showLaurels && laurels.length > 0 && (
              <section className="space-y-2.5 break-inside-avoid">
                <div className="grid grid-cols-1 sm:grid-cols-[155px_1fr] gap-2 sm:gap-5 items-center">
                  <h2
                    className="text-[10.5px] font-black uppercase tracking-[0.12em] sm:text-right sm:pr-4 sm:border-r-2"
                    style={{ color: accent, borderColor: accent }}
                  >
                    Honors &amp; Awards
                  </h2>
                  <div className="h-[1px] bg-black/10" />
                </div>

                <div className="space-y-1.5">
                  {laurels.map((item) => (
                    <div
                      key={item.id}
                      className="grid grid-cols-1 sm:grid-cols-[155px_1fr] gap-1 sm:gap-5"
                    >
                      <div className="sm:text-right sm:pr-4 font-mono text-[9.5px] font-bold" style={{ color: accent }}>
                        {item.date || item.type}
                      </div>
                      <div className={`${compact ? "text-[9.5px]" : "text-[10.5px]"} text-[#171717]`}>
                        <span className="font-bold">{item.title}</span>
                        {item.issuerOrPublisher && (
                          <span className="text-[#57534E]"> · {item.issuerOrPublisher}</span>
                        )}
                        {item.roleOrAward && (
                          <span className="ml-1.5 text-[9.5px] font-semibold" style={{ color: accent }}>
                            ({item.roleOrAward})
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Languages */}
            {showLanguages && languagesList.length > 0 && (
              <section className="grid grid-cols-1 sm:grid-cols-[155px_1fr] gap-2 sm:gap-5 break-inside-avoid">
                <h2
                  className="text-[10.5px] font-black uppercase tracking-[0.12em] sm:text-right sm:pr-4 sm:border-r-2"
                  style={{ color: accent, borderColor: accent }}
                >
                  Languages
                </h2>
                <div className={`${compact ? "text-[9.5px]" : "text-[10.5px]"} font-medium text-[#171717]`}>
                  {languagesList.join(" · ")}
                </div>
              </section>
            )}
          </div>
        ) : (
          /* ═══════════════════════════════════════════════════════════ */
          /* ── COMPACT SINGLE-COLUMN ATS-FRIENDLY RESUME LAYOUT ─────── */
          /* ═══════════════════════════════════════════════════════════ */
          <div className={sectionGap}>
            <header className="text-center pb-3.5 border-b-2 space-y-1.5" style={{ borderColor: accent }}>
              <h1
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#171717]"
                style={{ fontFamily: "'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif" }}
              >
                {p.name || "Harsh Aryan"}
              </h1>
              {displaySubtitle && (
                <p className="text-[12px] font-bold" style={{ color: accent }}>
                  {displaySubtitle}
                </p>
              )}
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 text-[10px] font-mono text-[#44403C]">
                {displayEmail && <span>{displayEmail}</span>}
                {displayPhone && <span>· {displayPhone}</span>}
                {displayAddress && <span>· {displayAddress}</span>}
                {displayWebsite && <span>· {displayWebsite.replace(/^https?:\/\//i, "")}</span>}
              </div>
            </header>

            {showSummary && summaryText && (
              <section className="space-y-1">
                <h2 className="text-[11px] font-black uppercase tracking-[0.12em] border-b border-black/15 pb-0.5" style={{ color: accent }}>
                  Summary
                </h2>
                <p className={`${textSize} leading-relaxed text-[#292524]`}>{summaryText}</p>
              </section>
            )}

            {showEducation && educationList.length > 0 && (
              <section className="space-y-2">
                <h2 className="text-[11px] font-black uppercase tracking-[0.12em] border-b border-black/15 pb-0.5" style={{ color: accent }}>
                  Education
                </h2>
                {educationList.map((edu) => (
                  <div key={edu.id} className="break-inside-avoid">
                    <div className="flex flex-wrap justify-between gap-2">
                      <span className="text-[12px] font-extrabold text-[#171717]">{edu.institution}</span>
                      <span className="font-mono text-[10px] font-bold text-[#57534E]">{edu.period}</span>
                    </div>
                    <div className={`${compact ? "text-[10px]" : "text-[11px]"} text-[#44403C]`}>
                      {edu.degree}
                      {edu.score && ` · ${edu.score}`}
                    </div>
                  </div>
                ))}
              </section>
            )}

            {showExperience && experiences.length > 0 && (
              <section className="space-y-2.5">
                <h2 className="text-[11px] font-black uppercase tracking-[0.12em] border-b border-black/15 pb-0.5" style={{ color: accent }}>
                  Experience
                </h2>
                {experiences.map((exp) => (
                  <div key={exp.id} className="space-y-0.5 break-inside-avoid">
                    <div className="flex flex-wrap justify-between gap-2">
                      <span className="text-[12px] font-extrabold text-[#171717]">
                        {exp.role} · <span style={{ color: accent }}>{exp.company}</span>
                      </span>
                      <span className="font-mono text-[10px] font-bold text-[#57534E]">
                        {formatExperiencePeriod(exp.period, exp.isCurrent)}
                      </span>
                    </div>
                    {exp.description && (
                      <p className={`${compact ? "text-[9.5px]" : "text-[10.5px]"} text-[#44403C]`}>{exp.description}</p>
                    )}
                    {exp.highlights && exp.highlights.length > 0 && (
                      <ul className={`list-disc pl-4 space-y-0.5 text-[#292524] ${compact ? "text-[9.5px]" : "text-[10.5px]"}`}>
                        {exp.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </section>
            )}

            {showProjects && projects.length > 0 && (
              <section className="space-y-2">
                <h2 className="text-[11px] font-black uppercase tracking-[0.12em] border-b border-black/15 pb-0.5" style={{ color: accent }}>
                  Projects
                </h2>
                {projects.map((proj) => (
                  <div key={proj.id} className="break-inside-avoid">
                    <div className="flex flex-wrap justify-between gap-2">
                      <span className="text-[11.5px] font-extrabold text-[#171717]">{proj.title}</span>
                      <span className="font-mono text-[9px] text-[#57534E]">
                        {(proj.technologies || []).slice(0, 4).join(", ")}
                      </span>
                    </div>
                    {(proj.tagline || proj.description) && (
                      <p className={`${compact ? "text-[9.5px]" : "text-[10.5px]"} text-[#44403C]`}>
                        {proj.tagline || proj.description}
                      </p>
                    )}
                  </div>
                ))}
              </section>
            )}

            {showSkills && skillGroups.length > 0 && (
              <section className="space-y-1 break-inside-avoid">
                <h2 className="text-[11px] font-black uppercase tracking-[0.12em] border-b border-black/15 pb-0.5" style={{ color: accent }}>
                  Skills
                </h2>
                {skillGroups.map((g) => (
                  <div key={g.category} className={`${compact ? "text-[9.5px]" : "text-[10.5px]"}`}>
                    <span className="font-bold text-[#171717]">{g.category}: </span>
                    <span className="text-[#44403C]">{(g.items || []).join(", ")}</span>
                  </div>
                ))}
              </section>
            )}

            {showCerts && certs.length > 0 && (
              <section className="space-y-1 break-inside-avoid">
                <h2 className="text-[11px] font-black uppercase tracking-[0.12em] border-b border-black/15 pb-0.5" style={{ color: accent }}>
                  Certifications
                </h2>
                {certs.map((c) => (
                  <div key={c.id} className={`${compact ? "text-[9.5px]" : "text-[10.5px]"} flex flex-wrap justify-between gap-2`}>
                    <span>
                      <strong>{c.title}</strong>
                      {c.issuer && <span className="text-[#57534E]"> · {c.issuer}</span>}
                    </span>
                    <span className="font-mono text-[9.5px] text-[#57534E]">{c.issueDate}</span>
                  </div>
                ))}
              </section>
            )}

            {showLaurels && laurels.length > 0 && (
              <section className="space-y-1 break-inside-avoid">
                <h2 className="text-[11px] font-black uppercase tracking-[0.12em] border-b border-black/15 pb-0.5" style={{ color: accent }}>
                  Honors &amp; Awards
                </h2>
                {laurels.map((item) => (
                  <div key={item.id} className={`${compact ? "text-[9.5px]" : "text-[10.5px]"} flex flex-wrap justify-between gap-2`}>
                    <span>
                      <strong>{item.title}</strong>
                      {item.issuerOrPublisher && <span className="text-[#57534E]"> · {item.issuerOrPublisher}</span>}
                    </span>
                    <span className="font-mono text-[9.5px] text-[#57534E]">{item.date}</span>
                  </div>
                ))}
              </section>
            )}

            {showLanguages && languagesList.length > 0 && (
              <section className="space-y-0.5 break-inside-avoid">
                <h2 className="text-[11px] font-black uppercase tracking-[0.12em] border-b border-black/15 pb-0.5" style={{ color: accent }}>
                  Languages
                </h2>
                <p className={`${compact ? "text-[9.5px]" : "text-[10.5px]"} text-[#44403C]`}>
                  {languagesList.join(" · ")}
                </p>
              </section>
            )}
          </div>
        )}
      </article>
    </div>
  );
}
