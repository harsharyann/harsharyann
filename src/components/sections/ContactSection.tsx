"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import confetti from "canvas-confetti"
import { portfolioData } from "@/data/portfolioData"
import { usePortfolio } from "@/context/PortfolioContext"
import { SketchAccentUnderline, SketchSectionTitle } from "@/components/SketchSectionTitle"
import {
  Check,
  Send,
  Copy,
  Mail,
  MapPin,
  Calendar,
  Sparkles,
  MessageSquare,
  Clock,
  User,
  Tag,
  CheckCircle2,
} from "lucide-react"

/**
 * Handcrafted Doodle #1 — The Airmail Flying Letter 💌
 */
function AirmailLetterDoodle({ className = "", isPhone = false, noteText }: { className?: string; isPhone?: boolean; noteText?: string }) {
  if (isPhone) {
    return (
      <div className={`relative inline-flex items-center shrink-0 animate-doodle-float ${className}`} aria-hidden="true">
        <svg
          viewBox="0 0 70 55"
          className="w-12 h-10 sm:w-14 sm:h-12 drop-shadow-[1.5px_1.5px_0_rgba(0,0,0,0.15)] filter overflow-visible"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M 4 44 Q 14 48 18 36"
            stroke="#06b6d4"
            className="dark:stroke-cyan-400"
            strokeWidth="2"
            strokeDasharray="2.5 3"
          />
          <g transform="translate(15, 10) rotate(8)">
            <rect
              x="0"
              y="0"
              width="44"
              height="30"
              rx="3"
              fill="#ffffff"
              stroke="#000000"
              className="dark:fill-stone-800 dark:stroke-white"
              strokeWidth="2.4"
            />
            <path d="M 0 0 L 22 17 L 44 0" stroke="#000000" className="dark:stroke-white" strokeWidth="2.2" />
            <path d="M 0 30 L 15 15" stroke="#000000" className="dark:stroke-white" strokeWidth="1.8" />
            <path d="M 44 30 L 29 15" stroke="#000000" className="dark:stroke-white" strokeWidth="1.8" />
            <circle cx="22" cy="17" r="4.5" fill="#f43f5e" stroke="none" />
          </g>
          <path d="M 59 6 L 63 10 M 63 6 L 59 10" stroke="#f59e0b" strokeWidth="2" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`relative inline-flex items-center ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 110 90"
        className="w-18 h-16 sm:w-22 sm:h-20 drop-shadow-[2px_2px_0_rgba(0,0,0,0.15)] filter overflow-visible"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M 6 70 Q 22 84 36 68 Q 46 54 38 46 Q 28 40 28 54 Q 30 70 54 62 Q 70 56 80 50"
          stroke="#06b6d4"
          className="dark:stroke-cyan-400"
          strokeWidth="2.2"
          strokeDasharray="3 3.5"
        />
        <g transform="translate(56, 16) rotate(12)">
          <rect
            x="0"
            y="0"
            width="44"
            height="30"
            rx="3"
            fill="#ffffff"
            stroke="#000000"
            className="dark:fill-stone-800 dark:stroke-white"
            strokeWidth="2.4"
          />
          <path d="M 0 0 L 22 17 L 44 0" stroke="#000000" className="dark:stroke-white" strokeWidth="2.2" />
          <path d="M 0 30 L 15 15" stroke="#000000" className="dark:stroke-white" strokeWidth="1.8" />
          <path d="M 44 30 L 29 15" stroke="#000000" className="dark:stroke-white" strokeWidth="1.8" />
          <circle cx="22" cy="17" r="4.5" fill="#f43f5e" stroke="none" />
        </g>
        <path d="M 94 14 L 98 18 M 98 14 L 94 18" stroke="#f59e0b" strokeWidth="2" />
      </svg>

      <div
        className="hidden sm:block ml-2 px-3 py-1.5 bg-rose-100 dark:bg-stone-800 border-2 border-black dark:border-white rounded-xl shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_#fff] text-xs font-bold rotate-[1.5deg] animate-doodle-float-reverse transition-all duration-300 hover:rotate-0 hover:scale-105 hover:shadow-[4px_4px_0_#000] dark:hover:shadow-[4px_4px_0_#fff] cursor-default group/sticker"
        style={{ fontFamily: "'Patrick Hand', cursive" }}
      >
        <span className="text-rose-950 dark:text-rose-200 text-sm inline-flex items-center gap-1.5">
          <span>{noteText || "drop a note anytime"}</span>
          <span className="inline-block transition-transform duration-300 group-hover/sticker:scale-125 group-hover/sticker:rotate-12 animate-spark-glow">💌</span>
        </span>
      </div>
    </div>
  )
}

/**
 * Handcrafted Doodle #2 — The Postal Mailbox 📬
 */
function PostalMailboxDoodle({ className = "", noteText }: { className?: string; noteText?: string }) {
  return (
    <div className={`relative inline-flex items-center gap-2 shrink-0 ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 100 80"
        className="w-11 h-9 sm:w-20 sm:h-14 overflow-visible animate-doodle-float shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M 22 62 L 22 34 C 22 20 32 14 50 14 C 68 14 78 20 78 34 L 78 62 Z"
          fill="#3b82f6"
          stroke="#000000"
          className="dark:stroke-white"
          strokeWidth="2.4"
        />
        <rect x="30" y="32" width="40" height="20" rx="3" fill="#ffffff" stroke="#000000" className="dark:stroke-white dark:fill-stone-900" strokeWidth="2" />
        <line x1="36" y1="42" x2="64" y2="42" stroke="#f59e0b" strokeWidth="2" />
        <path d="M 78 26 L 90 20 L 90 32" stroke="#f43f5e" strokeWidth="2.4" strokeLinejoin="round" fill="none" />
        <rect x="46" y="62" width="8" height="16" fill="#18181b" stroke="#000000" className="dark:stroke-white" strokeWidth="2" />
      </svg>
      <span
        className="hidden sm:inline-block text-xs sm:text-sm font-bold text-sky-700 dark:text-sky-300 rotate-[-1deg] animate-doodle-float-reverse transition-transform duration-200 hover:scale-105 cursor-default whitespace-nowrap"
        style={{ fontFamily: "'Patrick Hand', cursive" }}
      >
        {noteText || "direct dispatch 📬"}
      </span>
    </div>
  )
}

/**
 * Handcrafted Doodle #3 — The Flying Origami Paper Plane (Takeoff Animation) ✈️
 */
function FlyingPaperPlaneAnimation({ isFlying }: { isFlying: boolean }) {
  return (
    <AnimatePresence>
      {isFlying && (
        <div className="pointer-events-none fixed inset-0 z-[100001] overflow-hidden select-none">
          <motion.div
            initial={{ x: "-15vw", y: "85vh", rotate: -35, scale: 0.6, opacity: 0 }}
            animate={{
              x: ["-5vw", "25vw", "60vw", "115vw"],
              y: ["85vh", "45vh", "22vh", "-18vh"],
              rotate: [-35, -15, -28, -8],
              scale: [0.6, 1.15, 1.25, 0.85],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 2.9,
              ease: [0.25, 1, 0.5, 1],
              times: [0, 0.28, 0.7, 1],
            }}
            className="relative flex items-center gap-3"
          >
            {/* Trailing Wind Vapor Trail */}
            <svg
              viewBox="0 0 160 50"
              className="w-28 sm:w-36 h-10 overflow-visible opacity-75"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
              strokeDasharray="4 4"
            >
              <path d="M 0 25 Q 40 10 80 25 T 160 25" strokeLinecap="round" />
            </svg>

            {/* Handcrafted Origami Paper Plane */}
            <div className="relative drop-shadow-[0_12px_28px_rgba(0,0,0,0.4)]">
              <svg
                viewBox="0 0 90 70"
                className="w-16 sm:w-22 h-14 sm:h-18 overflow-visible"
                fill="none"
                stroke="#000000"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="10,35 85,10 45,45 10,35" fill="#ffffff" className="dark:fill-stone-100" />
                <polygon points="45,45 85,10 50,60 45,45" fill="#e0f2fe" className="dark:fill-sky-200" />
                <polygon points="45,45 85,10 80,35 45,45" fill="#bae6fd" className="dark:fill-sky-300" />
                <circle cx="58" cy="28" r="4.5" fill="#f43f5e" stroke="none" />
              </svg>
              <span
                className="absolute -top-3.5 left-8 text-xs font-black uppercase text-rose-600 dark:text-rose-400 whitespace-nowrap bg-white/95 dark:bg-stone-900/95 px-2.5 py-0.5 rounded-full border border-rose-300 shadow-[2px_2px_0_#f43f5e]"
                style={{ fontFamily: "'Patrick Hand', cursive" }}
              >
                Dispatch in flight ✈️✨
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function ContactSection({ id = "contact" }: { id?: string }) {
  const { data: portfolio } = usePortfolio()
  const personal = portfolio?.personal;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle")
  const [copied, setCopied] = useState(false)
  const [showFlight, setShowFlight] = useState(false)

  // Real-time auto-updating live clock (Day, Date, Month, Time in user's timezone)
  const [liveTime, setLiveTime] = useState<{
    time: string;
    day: string;
    date: string;
  }>({
    time: "",
    day: "",
    date: "",
  });

  React.useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const tz = personal?.currentTimezoneIana || "Asia/Kolkata";
      let timeStr = "";
      let dayStr = "";
      let dateStr = "";
      try {
        timeStr = now.toLocaleTimeString("en-US", {
          timeZone: tz,
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        });
        dayStr = now.toLocaleDateString("en-US", {
          timeZone: tz,
          weekday: "long",
        });
        dateStr = now.toLocaleDateString("en-US", {
          timeZone: tz,
          day: "2-digit",
          month: "short",
          year: "numeric",
        });
      } catch {
        timeStr = now.toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" });
        dayStr = now.toLocaleDateString("en-US", { weekday: "long" });
        dateStr = now.toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" });
      }
      setLiveTime({
        time: timeStr,
        day: dayStr,
        date: dateStr,
      });
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, [personal?.currentTimezoneIana]);

  const emailToUse = personal?.email || portfolioData.personal.email

  // Respect explicit empty edits from Admin; fall back to city/country only when location is unset
  const formattedLocation = (() => {
    if (personal?.location !== undefined) {
      return personal.location.trim();
    }
    const city = personal?.currentCity?.trim();
    const country = personal?.currentCountry?.trim();

    if (city && country) {
      if (city.toLowerCase().includes(country.toLowerCase())) {
        return city;
      }
      return `${city}, ${country}`;
    }
    if (city) return city;
    if (country) return country;
    return "";
  })();

  const stationRole =
    personal?.contactStationRole !== undefined
      ? personal.contactStationRole.trim()
      : (personal?.aboutCurrentWork || personal?.role || "").trim();
  const stationOrg =
    personal?.contactStationOrg !== undefined
      ? personal.contactStationOrg.trim()
      : (personal?.aboutWorkPlace || "").trim();

  const showLocationSticky = Boolean(formattedLocation);
  const showRoleSticky =
    personal?.showContactStationRole !== false &&
    (Boolean(stationRole) || Boolean(stationOrg));

  const coordinatesTitle = (
    personal?.contactCoordinatesTitle !== undefined
      ? personal.contactCoordinatesTitle
      : "CURRENT COORDINATES"
  ).trim();
  const stationBadgeText = (
    personal?.currentStationBadge !== undefined
      ? personal.currentStationBadge
      : "LIVE STATION"
  ).trim();
  const timezoneLabel = (
    personal?.currentTimezone !== undefined
      ? personal.currentTimezone
      : "Asia/Kolkata (UTC+5:30 IST)"
  ).trim();
  const statusNoteText = (
    personal?.currentStatusNote !== undefined
      ? personal.currentStatusNote
      : "Open for Opportunities & Collaborations"
  ).trim();

  const handleCopy = () => {
    navigator.clipboard.writeText(emailToUse)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("sending")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        setStatus("success")
        setShowFlight(true)
        setTimeout(() => setShowFlight(false), 3400)
        setFormData({ name: "", email: "", subject: "", message: "" })
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#f59e0b", "#10b981", "#8b5cf6", "#ec4899", "#3b82f6"],
        })
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  return (
    <section id={id} className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl xl:max-w-7xl mx-auto space-y-10 sm:space-y-12 scroll-mt-14 relative">
      {/* ── HIGH-FLYING PAPER AIRPLANE DISPATCH ANIMATION ── */}
      <FlyingPaperPlaneAnimation isFlying={showFlight} />

      {/* ── HEADER ── */}
      <div className="pb-6 border-b-2 border-black dark:border-stone-800 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 lg:max-w-2xl">
            <div className="flex items-end justify-between gap-3">
              <div className="min-w-0 flex-1 space-y-2">
                <SketchSectionTitle
                  text={personal?.contactTitle || "Send a Dispatch"}
                  accent={(personal?.contactChapterColor || "#f43f5e").trim()}
                  fallbackAccent="#f43f5e"
                  className="text-3xl sm:text-5xl font-black uppercase tracking-tight leading-[1.08] text-black dark:text-white font-hero-heading"
                />

                <SketchAccentUnderline
                  accent={(personal?.contactChapterColor || "#f43f5e").trim()}
                  fallbackAccent="#f43f5e"
                />
              </div>

              {/* On phone & tablet: compact airmail letter doodle anchored neatly right beside heading */}
              <div className="lg:hidden shrink-0 pb-0.5">
                <AirmailLetterDoodle isPhone noteText={personal?.contactDoodleNote} />
              </div>
            </div>

            <p className="text-xs sm:text-sm font-mono text-stone-700 dark:text-stone-300 leading-relaxed">
              {personal?.contactSubtitle || "Have an interesting machine learning challenge, internship opportunity, or algorithmic project in mind? Drop your inquiry directly into my terminal."}
            </p>
          </div>

          {/* On laptop & desktop: keep the right-hand Airmail Doodle with speech bubble */}
          <div className="hidden lg:block self-start lg:self-end shrink-0">
            <AirmailLetterDoodle noteText={personal?.contactDoodleNote} />
          </div>
        </div>
      </div>

      {/* ── GRID: DISPATCH FORM & COORDINATES ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Column */}
        <div className="lg:col-span-7">
          <div className="p-5 sm:p-7 rounded-[28px] border-2 border-black dark:border-white/25 bg-white/95 dark:bg-[#11121c]/95 dark-etch-surface backdrop-blur-xl shadow-[4px_4px_0_#000] dark:shadow-[5px_5px_0_rgba(99,102,241,0.5)] space-y-5">
            <div className="flex items-center justify-between gap-3 pb-3 border-b-2 border-dashed border-black/15 dark:border-white/15">
              <span className="font-mono text-xs font-black uppercase tracking-wider text-black dark:text-white flex items-center gap-1.5 min-w-0">
                <Sparkles className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                <span className="leading-snug">{personal?.contactFormTitle || "DIRECT INQUIRY DISPATCH"}</span>
              </span>
              <PostalMailboxDoodle noteText={personal?.contactMailboxNote} />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300">
                    Your Name *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border-2 border-black dark:border-white/20 bg-stone-50 dark:bg-[#181a28] text-black dark:text-white font-mono text-xs focus:outline-none focus:border-rose-500 dark:focus:border-indigo-400 transition-colors shadow-xs"
                    />
                    <User className="w-4 h-4 text-stone-400 absolute right-3 top-3 pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300">
                    Your Email *
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border-2 border-black dark:border-white/20 bg-stone-50 dark:bg-[#181a28] text-black dark:text-white font-mono text-xs focus:outline-none focus:border-rose-500 dark:focus:border-indigo-400 transition-colors shadow-xs"
                    />
                    <Mail className="w-4 h-4 text-stone-400 absolute right-3 top-3 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300">
                  Subject / Topic *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-black dark:border-white/20 bg-stone-50 dark:bg-[#181a28] text-black dark:text-white font-mono text-xs focus:outline-none focus:border-rose-500 dark:focus:border-indigo-400 transition-colors shadow-xs"
                  />
                  <Tag className="w-4 h-4 text-stone-400 absolute right-3 top-3 pointer-events-none" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300">
                  Message *
                </label>
                <div className="relative">
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-black dark:border-white/20 bg-stone-50 dark:bg-[#181a28] text-black dark:text-white font-mono text-xs focus:outline-none focus:border-rose-500 dark:focus:border-indigo-400 transition-colors shadow-xs resize-none"
                  />
                  <MessageSquare className="w-4 h-4 text-stone-400 absolute right-3 top-3 pointer-events-none" />
                </div>
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full py-3 rounded-xl bg-black text-white dark:bg-white dark:text-black font-mono text-xs font-black uppercase tracking-wider border-2 border-black dark:border-white shadow-[3px_3px_0_#f43f5e] hover:-translate-y-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {status === "sending" ? (
                  <span>DISPATCHING...</span>
                ) : status === "success" ? (
                  <span className="flex items-center gap-1.5 text-emerald-400 dark:text-emerald-600 font-black">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>DISPATCH DELIVERED!</span>
                  </span>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-rose-400" />
                    <span>{personal?.contactButtonText || "SEND DISPATCH"}</span>
                  </>
                )}
              </button>

              {status === "success" && (
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-400 text-emerald-800 dark:text-emerald-300 font-mono text-xs flex items-center gap-2 animate-in fade-in">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{personal?.contactSuccessMessage || "Thank you! Your message has been received directly. I will follow up shortly."}</span>
                </div>
              )}

              {status === "error" && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-400 text-rose-800 dark:text-rose-300 font-mono text-xs flex items-center gap-2">
                  <span>Failed to send. Please reach out directly to {emailToUse}.</span>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Coordinates Column */}
        <div className="lg:col-span-5 space-y-4">
          {/* Direct Electronic Mail Card */}
          <div className="p-5 rounded-[24px] border-2 border-black dark:border-white/25 bg-white/95 dark:bg-[#11121c]/95 dark-etch-surface backdrop-blur-xl shadow-[4px_4px_0_#000] dark:shadow-[4px_4px_0_rgba(245,158,11,0.55)] space-y-3">
            <span className="font-mono text-xs font-black uppercase text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>{personal?.contactEmailLabel || "ELECTRONIC MAIL"}</span>
            </span>
            <div className="flex items-center justify-between p-2.5 rounded-xl border-2 border-amber-300 dark:border-amber-400/40 bg-white/90 dark:bg-[#181a28]">
              <span className="font-mono text-xs font-bold text-black dark:text-white truncate">
                {emailToUse}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="p-1.5 rounded-md hover:bg-stone-100 dark:hover:bg-white/10 text-stone-600 dark:text-stone-300 transition-colors cursor-pointer"
                title="Copy electronic mail"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Doodles Pinboard — Slim Live Coordinates & Active Station Board */}
          <div className="relative pt-2 group/board">
            {/* Corner Washi Tape Strips pinning the board */}
            <div
              className="pointer-events-none select-none absolute -top-0.5 left-5 z-20 w-12 h-3.5 rounded-[2px] bg-amber-200/90 dark:bg-amber-400/80 border border-dashed border-black/45 dark:border-black/60 -rotate-[12deg] shadow-[1px_1px_0_rgba(0,0,0,0.18)] transition-transform duration-300 group-hover/board:-rotate-[16deg]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none select-none absolute -top-0.5 right-5 z-20 w-12 h-3.5 rounded-[2px] bg-sky-200/90 dark:bg-cyan-400/80 border border-dashed border-black/45 dark:border-black/60 rotate-[12deg] shadow-[1px_1px_0_rgba(0,0,0,0.18)] transition-transform duration-300 group-hover/board:rotate-[16deg]"
              aria-hidden="true"
            />

            {/* Compact Top-Center Doodle Pushpin */}
            <div
              className="pointer-events-none select-none absolute -top-1 left-1/2 -translate-x-1/2 z-20 drop-shadow-[1px_1.5px_0_rgba(0,0,0,0.28)]"
              aria-hidden="true"
            >
              <svg viewBox="0 0 32 34" className="w-5 h-5 overflow-visible" fill="none">
                <path d="M 16 20 L 16 31" stroke="#334155" strokeWidth="2.4" strokeLinecap="round" />
                <ellipse cx="16" cy="18" rx="9" ry="4" fill="#f43f5e" stroke="#000000" strokeWidth="2" />
                <path d="M 11 16 L 12 8 L 20 8 L 21 16 Z" fill="#fb7185" stroke="#000000" strokeWidth="2" strokeLinejoin="round" />
                <ellipse cx="16" cy="7.5" rx="6.5" ry="3.2" fill="#f43f5e" stroke="#000000" strokeWidth="2" />
                <circle cx="14" cy="7" r="1.3" fill="#ffe4e6" />
              </svg>
            </div>

            <div
              className="relative overflow-hidden rounded-[20px] border-2 border-black dark:border-white/85 bg-[#fffdf6] dark:bg-[#0f121b] shadow-[4px_4px_0_#000] dark:shadow-[4px_4px_0_#6366f1] transition-transform duration-300"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(15, 23, 42, 0.08) 1.15px, transparent 1.15px)",
                backgroundSize: "14px 14px",
              }}
            >
              {/* Dark mode blueprint dot overlay */}
              <div
                className="pointer-events-none absolute inset-0 hidden dark:block"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(129, 140, 248, 0.16) 1.15px, transparent 1.15px)",
                  backgroundSize: "14px 14px",
                }}
                aria-hidden="true"
              />

              {/* 4 Corner Board Tack Rivets */}
              <span className="pointer-events-none absolute top-2 left-2 w-1.5 h-1.5 rounded-full border border-black dark:border-white/80 bg-amber-300 dark:bg-indigo-400" aria-hidden="true" />
              <span className="pointer-events-none absolute top-2 right-2 w-1.5 h-1.5 rounded-full border border-black dark:border-white/80 bg-emerald-300 dark:bg-cyan-400" aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-2 left-2 w-1.5 h-1.5 rounded-full border border-black dark:border-white/80 bg-rose-300 dark:bg-pink-400" aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-2 right-2 w-1.5 h-1.5 rounded-full border border-black dark:border-white/80 bg-sky-300 dark:bg-emerald-400" aria-hidden="true" />

              {/* Sketch Marker Top Accent Strip */}
              <div
                className="h-1.5 w-full bg-gradient-to-r from-amber-300 via-rose-400 to-cyan-400 border-b-[1.5px] border-black dark:border-white/75"
                aria-hidden="true"
              />

              <div className="relative z-10 p-3.5 sm:p-4 space-y-2.5">
                {/* Compact Header Row */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-amber-200 dark:bg-amber-400/20 border-[1.5px] border-black dark:border-amber-300 text-black dark:text-amber-200 shadow-[2px_2px_0_#000] dark:shadow-[2px_2px_0_#f59e0b] -rotate-2">
                      <MapPin className="w-3.5 h-3.5" />
                    </span>
                    {coordinatesTitle && (
                      <div className="relative">
                        <span className="font-mono text-[11px] sm:text-xs font-black uppercase tracking-wider text-black dark:text-white">
                          {coordinatesTitle}
                        </span>
                        <svg
                          viewBox="0 0 180 8"
                          className="w-32 h-1.5 text-amber-400 dark:text-cyan-400 -mt-0.5 overflow-visible"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M 2 5 Q 45 1 90 5 Q 135 8 178 3"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* Slim Live Station Sticker Stamp */}
                  {stationBadgeText && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-200 dark:bg-emerald-950/85 text-emerald-950 dark:text-emerald-300 font-mono text-[9.5px] font-black uppercase tracking-wider border-[1.5px] border-black dark:border-emerald-400 shadow-[2px_2px_0_#000] dark:shadow-[2px_2px_0_#10b981] rotate-[1.5deg] hover:rotate-0 transition-transform">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-600 dark:bg-emerald-400" />
                      </span>
                      <span>{stationBadgeText}</span>
                    </span>
                  )}
                </div>

                {/* Slim Squiggly Divider */}
                <svg
                  viewBox="0 0 360 8"
                  className="w-full h-1.5 text-stone-400 dark:text-stone-600 overflow-visible"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 0 4 Q 15 1 30 4 T 60 4 T 90 4 T 120 4 T 150 4 T 180 4 T 210 4 T 240 4 T 270 4 T 300 4 T 330 4 T 360 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Pinned Sticky Notes: Location + Station / Role */}
                {(showLocationSticky || showRoleSticky) && (
                  <div
                    className={`grid grid-cols-1 ${
                      showLocationSticky && showRoleSticky ? "sm:grid-cols-2" : ""
                    } gap-2.5 pt-0.5`}
                  >
                    {/* Sticky Note 1: Location */}
                    {showLocationSticky && (
                      <div className="relative pt-1">
                        <span
                          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 z-10 w-2.5 h-2.5 rounded-full bg-rose-500 border-[1.5px] border-black shadow-[1px_1px_0_#000]"
                          aria-hidden="true"
                        />
                        <div className="h-full px-3 py-2 pt-2.5 rounded-xl bg-[#fef9c3] dark:bg-[#1e1a12] border-[1.5px] border-black dark:border-amber-400/75 shadow-[2.5px_2.5px_0_#000] dark:shadow-[2.5px_2.5px_0_#f59e0b] -rotate-[0.8deg] hover:rotate-0 transition-transform duration-200 space-y-0.5">
                          <span
                            className="block text-[11px] font-bold uppercase tracking-wider text-amber-900/80 dark:text-amber-300 leading-tight"
                            style={{ fontFamily: "'Patrick Hand', cursive" }}
                          >
                            📍 Location
                          </span>
                          <div className="font-mono text-[11.5px] font-black text-black dark:text-white flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 border border-black shrink-0" />
                            <span className="truncate">{formattedLocation}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Sticky Note 2: Station / Role */}
                    {showRoleSticky && (
                      <div className="relative pt-1">
                        <span
                          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 z-10 w-10 h-2.5 rounded-[2px] bg-indigo-200/95 dark:bg-indigo-400/75 border border-dashed border-black/45 rotate-[1.5deg]"
                          aria-hidden="true"
                        />
                        <div className="h-full px-3 py-2 pt-2.5 rounded-xl bg-[#e0f2fe] dark:bg-[#11192e] border-[1.5px] border-black dark:border-indigo-400/75 shadow-[2.5px_2.5px_0_#000] dark:shadow-[2.5px_2.5px_0_#6366f1] rotate-[0.8deg] hover:rotate-0 transition-transform duration-200 space-y-0.5">
                          <span
                            className="block text-[11px] font-bold uppercase tracking-wider text-indigo-900/85 dark:text-indigo-300 leading-tight"
                            style={{ fontFamily: "'Patrick Hand', cursive" }}
                          >
                            ⚡ Station / Role
                          </span>
                          <div className="font-mono text-[11px] font-black text-slate-950 dark:text-indigo-100 flex items-center gap-1.5 flex-wrap">
                            {stationRole && <span>{stationRole}</span>}
                            {stationOrg && (
                              <span className="px-1.5 py-0.5 rounded-full bg-white dark:bg-indigo-900/80 border border-black dark:border-indigo-300 shadow-[1px_1px_0_#000] text-indigo-700 dark:text-indigo-200 text-[9.5px] font-black">
                                @{stationOrg}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Slim Pinned Retro Sketch-Clock Strip */}
                <div className="relative pt-1.5">
                  <span
                    className="inline-flex items-center gap-1 absolute -top-0.5 left-3.5 z-10 px-2 py-0 rounded bg-rose-200 dark:bg-rose-900/90 text-black dark:text-rose-100 border border-black dark:border-rose-400 shadow-[1.5px_1.5px_0_#000] text-[10px] font-bold -rotate-1"
                    style={{ fontFamily: "'Patrick Hand', cursive" }}
                  >
                    <span>local clock ⏰</span>
                  </span>

                  <div className="px-3.5 py-2.5 pt-3 rounded-xl bg-[#ecfeff] dark:bg-[#07090f] text-slate-950 dark:text-white border-[1.5px] border-black dark:border-cyan-400/75 shadow-[3px_3px_0_#06b6d4] dark:shadow-[3px_3px_0_#22d3ee] flex flex-wrap items-center justify-between gap-2 font-mono relative overflow-hidden">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-cyan-200/80 dark:bg-cyan-400/15 border border-black dark:border-cyan-300/45 flex items-center justify-center shrink-0">
                        <Clock className="w-3.5 h-3.5 text-cyan-900 dark:text-cyan-300 animate-spin" style={{ animationDuration: "16s" }} />
                      </div>
                      <div>
                        <div className="text-base font-black tracking-wider text-cyan-950 dark:text-cyan-300 leading-none">
                          {liveTime.time || "12:00:00 PM"}
                        </div>
                        {timezoneLabel && (
                          <div className="text-[9.5px] text-slate-600 dark:text-slate-300/80 mt-0.5 font-semibold">
                            {timezoneLabel}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Slim Tear-Off Calendar Doodle Card */}
                    <div className="relative rounded-lg bg-white dark:bg-white/10 border border-black dark:border-white/25 overflow-hidden shadow-[1.5px_1.5px_0_#000] dark:shadow-[1.5px_1.5px_0_rgba(0,0,0,0.4)] rotate-[0.8deg] hover:rotate-0 transition-transform">
                      <div className="h-1 w-full bg-rose-400 border-b border-black/25 dark:border-transparent flex items-center justify-around px-2" aria-hidden="true">
                        <span className="w-0.5 h-0.5 rounded-full bg-black/50" />
                        <span className="w-0.5 h-0.5 rounded-full bg-black/50" />
                      </div>
                      <div className="px-2 py-1 font-mono text-[10.5px] font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                        <Calendar className="w-3 h-3 text-rose-500 dark:text-amber-300 shrink-0" />
                        <span>{liveTime.day ? `${liveTime.day}, ` : ""}{liveTime.date || "Dec 17, 2026"}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Compact Status Note Strip (Only rendered when non-empty) */}
                {statusNoteText && (
                  <>
                    {/* Slim Dashed Divider */}
                    <svg
                      viewBox="0 0 360 6"
                      className="w-full h-1.5 text-stone-300 dark:text-stone-700 overflow-visible"
                      fill="none"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M 0 3 L 360 3"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeDasharray="6 5"
                        strokeLinecap="round"
                      />
                    </svg>

                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                      <span
                        className="inline-flex items-center gap-1 text-xs font-bold text-stone-600 dark:text-stone-300 shrink-0"
                        style={{ fontFamily: "'Patrick Hand', cursive" }}
                      >
                        <span>STATUS</span>
                        <svg viewBox="0 0 24 12" className="w-4 h-2.5 text-rose-500" fill="none" aria-hidden="true">
                          <path d="M 1 6 Q 10 3 19 6 M 15 2 L 21 6 L 15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100/95 dark:bg-emerald-950/75 border border-black dark:border-emerald-400/75 shadow-[1.5px_1.5px_0_#000] dark:shadow-[1.5px_1.5px_0_#10b981] text-black dark:text-emerald-200 font-bold text-[11px] max-w-full">
                        <span className="text-amber-500 dark:text-amber-300 shrink-0" aria-hidden="true">✦</span>
                        <span className="truncate">{statusNoteText}</span>
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
