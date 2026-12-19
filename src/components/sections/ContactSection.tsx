"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import confetti from "canvas-confetti"
import { portfolioData } from "@/data/portfolioData"
import { usePortfolio } from "@/context/PortfolioContext"
import { SketchAccentUnderline, SketchSectionTitle } from "@/components/SketchSectionTitle"
import {
  contrastInk,
  hexToRgba,
  resolveTicketAccent,
  TicketBarcode,
  TicketFrameCard,
  useEffectiveStock,
} from "@/components/ui/ticket-plate"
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
  ArrowUpRight,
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
  const [ticketHovered, setTicketHovered] = useState(false)
  const [emailHovered, setEmailHovered] = useState(false)

  const effectiveStock = useEffectiveStock("auto")
  const isCrimson = effectiveStock === "crimson"
  const contactAccent = (personal?.contactChapterColor || "#f43f5e").trim()
  const ticketAccent = resolveTicketAccent("station", contactAccent, effectiveStock, 0, contactAccent)
  const ticketBadgeFg = contrastInk(ticketAccent)
  const emailAccent = resolveTicketAccent("email", "amber", effectiveStock, 1, contactAccent)
  const emailBadgeFg = contrastInk(emailAccent)
  const ticketTextPrimary = isCrimson ? "text-white" : "text-black"
  const ticketTextMuted = isCrimson ? "text-stone-300" : "text-stone-700"
  const ticketTextFaint = isCrimson ? "text-stone-400" : "text-stone-500"
  const ticketBorderInk = isCrimson ? "border-white/80" : "border-black"
  const ticketRuleStyle: React.CSSProperties = {
    borderColor: isCrimson ? hexToRgba(ticketAccent, 0.4) : "rgba(0,0,0,0.22)",
  }
  const emailRuleStyle: React.CSSProperties = {
    borderColor: isCrimson ? hexToRgba(emailAccent, 0.4) : "rgba(0,0,0,0.22)",
  }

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

  const stationRole = (personal?.aboutCurrentWork || personal?.role || "").trim();
  const stationOrg = (personal?.aboutWorkPlace || "").trim();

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
          {/* Direct Electronic Mail — Die-Cut Ticket Stub */}
          <div className="relative pt-2">
            {/* Hand-drawn tilted washi tape sticker pinned to top-left edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute -top-0.5 left-8 z-30 w-16 h-3.5 rounded-[2px] border border-dashed border-black/45 dark:border-white/45 -rotate-[2deg] shadow-[1.5px_1.5px_0_rgba(0,0,0,0.18)]"
              style={{
                background: `repeating-linear-gradient(-45deg, ${hexToRgba(emailAccent, 0.48)}, ${hexToRgba(emailAccent, 0.48)} 4px, ${hexToRgba(emailAccent, 0.22)} 4px, ${hexToRgba(emailAccent, 0.22)} 8px)`,
              }}
            />

            <TicketFrameCard
              variant={effectiveStock}
              seedKey="contact-electronic-mail-ticket"
              accent={emailAccent}
              cornerRadius={18}
              plateMask="edges"
              plateOpacity={isCrimson ? 0.3 : 0.18}
              splats={0}
              tilt={2.5}
              onHoverChange={setEmailHovered}
              className="w-full"
              contentClassName="p-4 sm:p-5 flex flex-col gap-3.5"
            >
              {/* Top Rail: Amber Mail Badge + Deterministic Barcode */}
              <div
                className="flex items-start justify-between gap-3 pb-3 border-b-2 border-dashed"
                style={emailRuleStyle}
              >
                <div className="flex items-center gap-2 flex-wrap min-w-0">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border-2 ${ticketBorderInk} font-mono text-[10px] font-black uppercase tracking-[0.1em]`}
                    style={{
                      backgroundColor: emailAccent,
                      color: emailBadgeFg,
                      boxShadow: isCrimson ? "1.5px 1.5px 0 #fff" : "1.5px 1.5px 0 #000",
                    }}
                  >
                    <Mail className="w-3 h-3 shrink-0" />
                    <span className="truncate">{personal?.contactEmailLabel || "ELECTRONIC MAIL"}</span>
                  </span>
                  <span className={`font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] ${ticketTextFaint}`}>
                    DIRECT
                  </span>
                </div>

                <div className="w-[86px] shrink-0">
                  <div className={ticketTextPrimary}>
                    <TicketBarcode
                      code={`MAIL-${emailToUse}`}
                      width={86}
                      height={11}
                      accent={emailAccent}
                      active={emailHovered || copied}
                    />
                  </div>
                  <div className={`mt-1 flex justify-between font-mono text-[8px] font-black uppercase tracking-[0.12em] ${ticketTextFaint}`}>
                    <span>{copied ? "COPIED" : emailHovered ? "ACTIVE" : "AIRMAIL"}</span>
                    <span>Nº 01</span>
                  </div>
                </div>
              </div>

              {/* Address Slot + Action Buttons */}
              <div className="space-y-3">
                <div
                  className="px-3.5 py-2.5 rounded-xl border-2 border-dashed flex items-center gap-2.5 min-w-0"
                  style={{
                    borderColor: isCrimson ? hexToRgba(emailAccent, 0.5) : "rgba(0,0,0,0.28)",
                    backgroundColor: isCrimson ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.02)",
                  }}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: emailAccent }}
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${emailToUse}`}
                    className={`font-mono text-xs sm:text-[13px] font-black truncate select-all hover:underline underline-offset-4 ${ticketTextPrimary}`}
                    title={`Email ${emailToUse}`}
                  >
                    {emailToUse}
                  </a>
                </div>

                <div className="flex items-center justify-end gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className={`px-3.5 py-1.5 rounded-xl font-mono text-[10.5px] font-black uppercase tracking-[0.08em] inline-flex items-center gap-1.5 border-2 transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer ${
                      isCrimson
                        ? "bg-white text-black border-white shadow-[2.5px_2.5px_0_rgba(255,255,255,0.4)]"
                        : "bg-black text-white border-black"
                    }`}
                    style={!isCrimson ? { boxShadow: `2.5px 2.5px 0 ${emailAccent}` } : undefined}
                    title="Copy electronic mail"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:${emailToUse}`}
                    className={`px-3.5 py-1.5 rounded-xl font-mono text-[10.5px] font-black uppercase tracking-[0.08em] inline-flex items-center gap-1 border-2 ${ticketBorderInk} transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0.5`}
                    style={{
                      backgroundColor: emailAccent,
                      color: emailBadgeFg,
                      boxShadow: isCrimson ? "2.5px 2.5px 0 #fff" : "2.5px 2.5px 0 #000",
                    }}
                  >
                    <span>Mail</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </TicketFrameCard>
          </div>

          {/* Live Coordinates & Active Station — Compact Die-Cut Ticket Card */}
          <div className="relative pt-1.5">
            {/* Hand-drawn tilted washi tape sticker pinned to top edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute -top-0.5 right-8 z-30 w-12 h-3 rounded-[2px] border border-dashed border-black/45 dark:border-white/45 rotate-[2deg] shadow-[1px_1px_0_rgba(0,0,0,0.18)]"
              style={{
                background: `repeating-linear-gradient(-45deg, ${hexToRgba(ticketAccent, 0.48)}, ${hexToRgba(ticketAccent, 0.48)} 4px, ${hexToRgba(ticketAccent, 0.22)} 4px, ${hexToRgba(ticketAccent, 0.22)} 8px)`,
              }}
            />

            <TicketFrameCard
              variant={effectiveStock}
              seedKey="contact-live-coordinates-station"
              accent={ticketAccent}
              cornerRadius={14}
              plateMask="edges"
              plateOpacity={isCrimson ? 0.3 : 0.18}
              splats={0}
              tilt={2.5}
              onHoverChange={setTicketHovered}
              className="w-full"
              contentClassName="p-3.5 sm:p-4 flex flex-col gap-2.5"
            >
              {/* Top Metadata Rail — Live Badge + Compact Barcode */}
              <div
                className="flex items-center justify-between gap-2 pb-2 border-b-[1.5px] border-dashed"
                style={ticketRuleStyle}
              >
                <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                  {stationBadgeText ? (
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border-[1.5px] ${ticketBorderInk} font-mono text-[9px] font-black uppercase tracking-[0.08em]`}
                      style={{
                        backgroundColor: ticketAccent,
                        color: ticketBadgeFg,
                        boxShadow: isCrimson ? "1.5px 1.5px 0 #fff" : "1.5px 1.5px 0 #000",
                      }}
                    >
                      <span className="relative flex h-1.5 w-1.5 shrink-0">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-current" />
                      </span>
                      <span>{stationBadgeText}</span>
                    </span>
                  ) : (
                    <span
                      className={`px-2 py-0.5 rounded-full border-[1.5px] ${ticketBorderInk} font-mono text-[9px] font-black uppercase tracking-[0.08em]`}
                      style={{
                        backgroundColor: ticketAccent,
                        color: ticketBadgeFg,
                        boxShadow: isCrimson ? "1.5px 1.5px 0 #fff" : "1.5px 1.5px 0 #000",
                      }}
                    >
                      CH. 04
                    </span>
                  )}
                  <span className={`font-mono text-[8.5px] font-bold uppercase tracking-[0.1em] ${ticketTextFaint}`}>
                    STATION STUB
                  </span>
                </div>

                <div className="w-[74px] shrink-0">
                  <div className={ticketTextPrimary}>
                    <TicketBarcode
                      code={`STATION-${formattedLocation || "HQ"}-${personal?.currentTimezoneIana || "IST"}`}
                      width={74}
                      height={9}
                      accent={ticketAccent}
                      active={ticketHovered}
                    />
                  </div>
                  <div className={`mt-0.5 flex justify-between font-mono text-[7.5px] font-black uppercase tracking-[0.1em] ${ticketTextFaint}`}>
                    <span>{ticketHovered ? "ACTIVE" : "READY"}</span>
                    <span>Nº 04</span>
                  </div>
                </div>
              </div>

              {/* Compact Headline */}
              {coordinatesTitle && (
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center justify-center w-6 h-6 rounded-lg border-[1.5px] ${ticketBorderInk} shrink-0`}
                    style={{
                      backgroundColor: hexToRgba(ticketAccent, isCrimson ? 0.18 : 0.12),
                      color: ticketAccent,
                      boxShadow: isCrimson ? `1.5px 1.5px 0 ${hexToRgba(ticketAccent, 0.7)}` : "1.5px 1.5px 0 #000",
                    }}
                  >
                    <MapPin className="w-3 h-3" />
                  </span>
                  <div className="min-w-0">
                    <h3 className={`text-sm sm:text-[15px] font-black uppercase tracking-[-0.02em] leading-tight ${ticketTextPrimary}`}>
                      {coordinatesTitle}
                    </h3>
                    <span
                      className="block h-[2px] w-10 rounded-full mt-0.5"
                      style={{ backgroundColor: ticketAccent }}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              )}

              {/* Compact 2-Column Stub Fields */}
              {(showLocationSticky || showRoleSticky) && (
                <div
                  className={`grid grid-cols-1 ${
                    showLocationSticky && showRoleSticky ? "sm:grid-cols-2" : ""
                  } rounded-lg border-[1.5px] border-dashed overflow-hidden`}
                  style={{
                    borderColor: isCrimson ? hexToRgba(ticketAccent, 0.45) : "rgba(0,0,0,0.28)",
                    backgroundColor: isCrimson ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)",
                  }}
                >
                  {showLocationSticky && (
                    <div className="px-2.5 py-2 space-y-0.5 min-w-0">
                      <span
                        className={`flex items-center gap-1 font-mono text-[8.5px] font-black uppercase tracking-[0.12em] ${ticketTextFaint}`}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: ticketAccent }}
                          aria-hidden="true"
                        />
                        <span>Location</span>
                      </span>
                      <div className={`font-mono text-[11px] font-black truncate ${ticketTextPrimary}`}>
                        {formattedLocation}
                      </div>
                    </div>
                  )}

                  {showRoleSticky && (
                    <div
                      className={`px-2.5 py-2 space-y-0.5 min-w-0 ${
                        showLocationSticky ? "border-t-[1.5px] sm:border-t-0 sm:border-l-[1.5px] border-dashed" : ""
                      }`}
                      style={ticketRuleStyle}
                    >
                      <span
                        className={`flex items-center gap-1 font-mono text-[8.5px] font-black uppercase tracking-[0.12em] ${ticketTextFaint}`}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: ticketAccent }}
                          aria-hidden="true"
                        />
                        <span>Station / Role</span>
                      </span>
                      <div className={`font-mono text-[11px] font-black flex items-center gap-1 flex-wrap ${ticketTextPrimary}`}>
                        {stationRole && <span>{stationRole}</span>}
                        {stationOrg && (
                          <span
                            className={`px-1.5 py-0 rounded-full font-mono text-[8.5px] font-bold border ${
                              isCrimson
                                ? "border-white/30 text-stone-100 bg-white/[0.06]"
                                : "border-black/80 text-black bg-white shadow-[1px_1px_0_rgba(0,0,0,0.85)]"
                            }`}
                          >
                            @{stationOrg}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Compact Local Clock Rail */}
              <div
                className="relative pt-2 border-t-[1.5px] border-dashed space-y-1.5"
                style={ticketRuleStyle}
              >
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute -top-[4px] -left-0.5 w-1.5 h-1.5 rounded-full pointer-events-none border border-black"
                  style={{ backgroundColor: ticketAccent }}
                />
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute -top-[4px] -right-0.5 w-1.5 h-1.5 rounded-full pointer-events-none border border-black"
                  style={{ backgroundColor: ticketAccent }}
                />

                <div className="flex items-center justify-between gap-2">
                  <span className={`font-mono text-[8.5px] font-black uppercase tracking-[0.12em] ${ticketTextFaint}`}>
                    Local Clock
                  </span>
                  {timezoneLabel && (
                    <span className={`font-mono text-[8.5px] font-bold truncate ${ticketTextMuted}`}>
                      {timezoneLabel}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-lg border-[1.5px] ${ticketBorderInk} shrink-0`}
                      style={{
                        backgroundColor: ticketAccent,
                        color: ticketBadgeFg,
                        boxShadow: isCrimson ? "1.5px 1.5px 0 #fff" : "1.5px 1.5px 0 #000",
                      }}
                    >
                      <Clock className="w-3 h-3 animate-spin" style={{ animationDuration: "16s" }} />
                    </span>
                    <div
                      className={`text-lg sm:text-xl font-mono font-black tracking-[0.05em] tabular-nums leading-none ${ticketTextPrimary}`}
                    >
                      {liveTime.time || "12:00:00"}
                    </div>
                  </div>

                  {/* Compact Date Pill */}
                  <div
                    className={`px-2 py-1 rounded-lg font-mono text-[9.5px] font-bold flex items-center gap-1 border ${
                      isCrimson
                        ? "border-white/30 text-stone-100 bg-white/[0.06]"
                        : "border-black/80 text-black bg-white shadow-[1.5px_1.5px_0_rgba(0,0,0,0.88)]"
                    }`}
                  >
                    <Calendar className="w-3 h-3 shrink-0" style={{ color: ticketAccent }} />
                    <span className="whitespace-nowrap">
                      {liveTime.day ? `${liveTime.day}, ` : ""}
                      {liveTime.date || "Dec 19, 2026"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Compact Footer: Status Badge */}
              {statusNoteText && (
                <div
                  className="pt-2 border-t-[1.5px] border-dashed flex flex-wrap items-center justify-between gap-2"
                  style={ticketRuleStyle}
                >
                  <span className={`font-mono text-[9px] font-black uppercase tracking-[0.12em] shrink-0 ${ticketTextFaint}`}>
                    Status
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono text-[9.5px] font-black border-[1.5px] ${ticketBorderInk} max-w-full ${
                      isCrimson ? "bg-white text-black" : "bg-black text-white"
                    }`}
                    style={{
                      boxShadow: `2px 2px 0 ${ticketAccent}`,
                    }}
                  >
                    <span className="relative flex h-1.5 w-1.5 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                    </span>
                    <span className="truncate">{statusNoteText}</span>
                  </span>
                </div>
              )}
            </TicketFrameCard>
          </div>
        </div>
      </div>
    </section>
  )
}
