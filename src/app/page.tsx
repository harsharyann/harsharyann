"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DoodleCrewCover } from "@/components/DoodleCrewCover";
import { MobileDoodleCover } from "@/components/MobileDoodleCover";
import { Scroll3DSection } from "@/components/Scroll3DSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { CertificatesSection } from "@/components/sections/CertificatesSection";
import { CustomSectionsRenderer, resolveCustomSectionHex } from "@/components/sections/CustomSectionsRenderer";
import { ContactSection } from "@/components/sections/ContactSection";
import { SiteFooter } from "@/components/SiteFooter";
import { usePortfolio } from "@/context/PortfolioContext";

const emptySubscribe = () => () => {};

const subscribeDesktop = (cb: () => void) => {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(min-width: 768px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

export default function Home() {
  const { isCoverOpen, instantCoverDismiss, data } = usePortfolio();
  const prefersReducedMotion = useReducedMotion();
  const visibleCustomSections = (data?.customSections || []).filter((s) => s.isVisible !== false);
  const p = data?.personal;

  const resolveChapter = (
    showFlag: boolean | undefined,
    customNum: string | undefined,
    customTitle: string | undefined,
    customColor: string | undefined,
    defNum: string,
    defTitle: string,
    defColor: string
  ) => {
    const visible = showFlag !== false;
    const num = (customNum !== undefined ? customNum : defNum).trim();
    const title = (customTitle !== undefined ? customTitle : defTitle).trim();
    const color = (customColor || "").trim() || defColor;
    return {
      chapterNumber: visible ? num || undefined : undefined,
      chapterName: visible ? title || undefined : undefined,
      accentColor: color,
    };
  };

  const aboutChapter = resolveChapter(
    p?.showAboutChapterRibbon,
    p?.aboutChapterNumber,
    p?.aboutChapterTitle,
    p?.aboutChapterColor,
    "01",
    "The Mind Behind the Architecture",
    "#f59e0b"
  );
  const projectsChapter = resolveChapter(
    p?.showProjectsChapterRibbon,
    p?.projectsChapterNumber,
    p?.projectsChapterTitle,
    p?.projectsChapterColor,
    "02",
    "Project Lab and Code",
    "#6366f1"
  );
  const certsChapter = resolveChapter(
    p?.showCertificatesChapterRibbon,
    p?.certificatesChapterNumber,
    p?.certificatesChapterTitle,
    p?.certificatesChapterColor,
    "03",
    "Certifications and Laurels",
    "#10b981"
  );
  const contactChapter = resolveChapter(
    p?.showContactChapterRibbon,
    p?.contactChapterNumber,
    p?.contactChapterTitle,
    p?.contactChapterColor,
    String(4 + visibleCustomSections.length).padStart(2, "0"),
    "Direct Communications and Dispatch",
    "#f43f5e"
  );
  const hasMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isDesktopViewport = useSyncExternalStore(
    subscribeDesktop,
    () => (typeof window !== "undefined" ? window.matchMedia("(min-width: 768px)").matches : true),
    () => true
  );

  // Lock document scroll completely while the Cover Portal is active so scrolling CANNOT reach About
  useEffect(() => {
    if (typeof document === "undefined") return;
    const isAlreadyDismissed = document.documentElement.getAttribute("data-cover-dismissed") === "1";
    if (isCoverOpen && !isAlreadyDismissed) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [isCoverOpen]);

  return (
    <main className="w-full min-h-screen bg-transparent text-black dark:text-white selection:bg-indigo-600 selection:text-white dark:selection:bg-white dark:selection:text-black transition-colors duration-200">
      {/* ── 01. COVER SCREEN (Layered Drafting-Sheet Peel → Depth Parallax Reveal) ── */}
      <AnimatePresence initial={false}>
        {isCoverOpen && (
          <motion.div
            key="cover-portal-screen"
            id="cover"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { y: "-104%", opacity: 0.96, scale: 0.985, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1, transition: { duration: 0.22 } }
                : {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    borderBottomLeftRadius: 0,
                    borderBottomRightRadius: 0,
                    transition: { duration: 0.56, ease: [0.22, 1, 0.36, 1] },
                  }
            }
            exit={
              instantCoverDismiss
                ? { opacity: 0, transition: { duration: 0 } }
                : prefersReducedMotion
                  ? { opacity: 0, transition: { duration: 0.2 } }
                  : {
                      y: "-106%",
                      scale: 0.96,
                      borderBottomLeftRadius: 42,
                      borderBottomRightRadius: 42,
                      transition: { duration: 0.68, ease: [0.76, 0, 0.24, 1] },
                    }
            }
            style={{ transformOrigin: "50% 0%" }}
            className="fixed inset-0 z-50 w-full h-[100dvh] overflow-hidden touch-none select-none bg-[var(--background)] text-[var(--foreground)] shadow-[0_28px_80px_rgba(0,0,0,0.28)] dark:shadow-[0_28px_90px_rgba(0,0,0,0.65)] transition-colors duration-300 will-change-transform [html[data-cover-dismissed='1']_&]:hidden"
          >
            {!hasMounted ? (
              <div className="w-full h-full bg-[var(--background)]" aria-hidden="true" />
            ) : isDesktopViewport ? (
              <div className="w-full h-full">
                <DoodleCrewCover />
              </div>
            ) : (
              <div className="w-full h-full">
                <MobileDoodleCover />
              </div>
            )}

            {/* Signature leading drafting-edge accent bar visible as the cover peels upward */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[var(--brand-primary)] via-[var(--brand-indigo)] to-[var(--brand-cyan)] opacity-90 z-[60]"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle brand-accented wipe ribbon that trails the lifting cover sheet */}
      <AnimatePresence initial={false}>
        {isCoverOpen && !prefersReducedMotion && !instantCoverDismiss && (
          <motion.div
            key="cover-trailing-ribbon"
            aria-hidden="true"
            initial={{ y: "-104%", opacity: 0 }}
            animate={{ y: "-104%", opacity: 0 }}
            exit={{
              y: ["-4%", "-108%"],
              opacity: [0.95, 0.95, 0],
              transition: { duration: 0.72, delay: 0.05, ease: [0.76, 0, 0.24, 1] },
            }}
            className="pointer-events-none fixed inset-x-0 bottom-0 h-2.5 z-[49] bg-[var(--brand-primary)] border-t-2 border-b-2 border-[var(--border)] will-change-transform"
          />
        )}
      </AnimatePresence>

      {/* ── PORTFOLIO MAIN BODY (Depth Parallax Zoom-In as Cover Lifts Away) ── */}
      <motion.div
        key="portfolio-main-body"
        initial={false}
        animate={
          prefersReducedMotion || instantCoverDismiss
            ? { opacity: isCoverOpen && !instantCoverDismiss ? 0 : 1, y: 0, scale: 1, transition: { duration: instantCoverDismiss ? 0 : 0.2 } }
            : !isCoverOpen
              ? {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: 0.76, delay: 0.08, ease: [0.16, 1, 0.3, 1] },
                }
              : {
                  opacity: 0.4,
                  y: 42,
                  scale: 0.955,
                  transition: { duration: 0.45, ease: [0.4, 0, 1, 1] },
                }
        }
        style={{ transformOrigin: "50% 18%" }}
        inert={isCoverOpen ? true : undefined}
        className={`w-full will-change-transform [html[data-cover-dismissed='1']_&]:!opacity-100 [html[data-cover-dismissed='1']_&]:!transform-none ${
          isCoverOpen ? "pointer-events-none" : ""
        }`}
      >
        {/* ── 01. CHAPTER 01: ABOUT & BIO (3D Scroll Perspective) ── */}
        <Scroll3DSection
          id="about"
          chapterNumber={aboutChapter.chapterNumber}
          chapterName={aboutChapter.chapterName}
          accentColor={aboutChapter.accentColor}
        >
          <AboutSection id="about-content" />
        </Scroll3DSection>

        {/* ── 02. CHAPTER 02: PROJECTS & BUILDS (3D Scroll Perspective) ── */}
        <Scroll3DSection
          id="projects"
          chapterNumber={projectsChapter.chapterNumber}
          chapterName={projectsChapter.chapterName}
          accentColor={projectsChapter.accentColor}
        >
          <ProjectsSection id="projects-content" />
        </Scroll3DSection>

        {/* ── 03. CHAPTER 03: CERTIFICATES & LAURELS (3D Scroll Perspective) ── */}
        <Scroll3DSection
          id="certificates"
          chapterNumber={certsChapter.chapterNumber}
          chapterName={certsChapter.chapterName}
          accentColor={certsChapter.accentColor}
        >
          <CertificatesSection id="certificates-content" />
        </Scroll3DSection>

        {/* ── DYNAMIC CUSTOM PORTFOLIO SECTIONS ── */}
        {visibleCustomSections.map((sec, idx) => {
          const showRibbon = sec.showBookmarkRibbon !== false;
          const resolvedNumber = (
            sec.bookmarkNumber !== undefined ? sec.bookmarkNumber : String(5 + idx).padStart(2, "0")
          ).trim();
          const resolvedTitle = (
            sec.bookmarkTitle !== undefined ? sec.bookmarkTitle : sec.chapterTitle
          ).trim();
          const resolvedColor = (sec.bookmarkColor || "").trim() || resolveCustomSectionHex(sec.accentColor);
          return (
            <Scroll3DSection
              key={sec.id}
              id={`custom-${sec.id}`}
              chapterNumber={showRibbon && resolvedNumber ? resolvedNumber : undefined}
              chapterName={showRibbon && resolvedTitle ? resolvedTitle : undefined}
              accentColor={resolvedColor}
            >
              <CustomSectionsRenderer section={sec} />
            </Scroll3DSection>
          );
        })}

        {/* ── CONTACT & DISPATCH (3D Scroll Perspective) ── */}
        <Scroll3DSection
          id="contact"
          chapterNumber={contactChapter.chapterNumber}
          chapterName={contactChapter.chapterName}
          accentColor={contactChapter.accentColor}
        >
          <ContactSection id="contact-content" />
        </Scroll3DSection>

        {/* ── FINAL ARCHITECTURAL FOOTER (At the very end of the website) ── */}
        <SiteFooter />
      </motion.div>
    </main>
  );
}
