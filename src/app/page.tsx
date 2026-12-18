"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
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

const subscribeDesktop = (cb: () => void) => {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(min-width: 768px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

export default function Home() {
  const { isCoverOpen, data } = usePortfolio();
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
  const isDesktopViewport = useSyncExternalStore(
    subscribeDesktop,
    () => (typeof window !== "undefined" ? window.matchMedia("(min-width: 768px)").matches : true),
    () => null
  );

  // Lock document scroll completely while the Cover Portal is active so scrolling CANNOT reach About
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (isCoverOpen) {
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
      {/* ── 01. COVER SCREEN (Dedicated Mobile & Desktop Versions - Fully Dismissable Portal) ── */}
      <AnimatePresence mode="wait" initial={false}>
        {isCoverOpen && (
          <motion.div
            key="cover-portal-screen"
            id="cover"
            initial={false}
            animate={{
              y: 0,
              opacity: 1,
              transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
            }}
            exit={{
              y: "-105%",
              opacity: 0,
              transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
            }}
            className="fixed inset-0 z-50 w-full h-[100dvh] overflow-hidden touch-none select-none bg-[#faf8f3] dark:bg-[#07080d] text-black dark:text-white transition-colors duration-300"
          >
            {isDesktopViewport === null ? null : isDesktopViewport ? (
              <div className="w-full h-full">
                <DoodleCrewCover />
              </div>
            ) : (
              <div className="w-full h-full">
                <MobileDoodleCover />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── PORTFOLIO MAIN BODY (Smooth Reveal when Cover is dismissed, zero full-page blur jank) ── */}
      <motion.div
        key="portfolio-main-body"
        initial={false}
        animate={
          !isCoverOpen
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 24 }
        }
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`w-full ${
          isCoverOpen ? "invisible h-0 overflow-hidden pointer-events-none" : "visible"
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
            sec.bookmarkNumber !== undefined ? sec.bookmarkNumber : String(4 + idx).padStart(2, "0")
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
