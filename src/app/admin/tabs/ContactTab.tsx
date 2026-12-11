"use client";

import React, { useState, useEffect } from "react";
import {
  Send,
  Clock,
  Mail,
  Check,
  Globe,
  Radio,
  FileText,
} from "lucide-react";
import { BaseTabProps } from "../shared";

export function ContactTab({
  portfolio,
  setPortfolio,
  saveInstantly,
}: BaseTabProps) {
  const [currentTime, setCurrentTime] = useState("");

  // Live Clock update
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* ── TOP SECTION HEADER & CONTROLS ── */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#fffdf8] border-2 border-black shadow-[4px_4px_0_#000] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-pink-300 border-2 border-black shadow-[2px_2px_0_#000]">
            <Send className="w-4 h-4 text-black" />
          </span>
          <div>
            <span className="block font-mono text-[10px] font-black uppercase tracking-widest text-pink-700">
              Chapter 04 • Coordinates
            </span>
            <h2 className="font-['Space_Grotesk'] text-xl sm:text-2xl font-black uppercase text-stone-900 leading-none">
              Dispatch &amp; Coordinates Station
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={() => saveInstantly(portfolio, "Contact coordinates & setup saved!")}
          className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[2px_2px_0_#000] active:translate-y-0.5 transition-all cursor-pointer flex items-center gap-1.5"
        >
          <Check className="w-4 h-4" />
          <span>Save Changes</span>
        </button>
      </div>

      {/* ── SECTION 1: LIVE COORDINATES & STATION CLOCK ── */}
      <div className="p-6 rounded-3xl bg-white border-2 border-black shadow-[4px_4px_0_#000] space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-emerald-500 animate-pulse" />
            <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
              1. Live Radar Coordinates &amp; Active Station
            </h3>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full border border-emerald-300 font-bold">
            <Clock className="w-3.5 h-3.5 text-emerald-600" />
            <span>IST: {currentTime || "12:00:00 PM"}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
              Station Location / City:
            </label>
            <input
              type="text"
              value={portfolio.personal.location || "Chennai, India"}
              onChange={(e) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, location: e.target.value },
                }))
              }
              placeholder="Chennai, India"
              className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
              Timezone / Station Label:
            </label>
            <input
              type="text"
              value={portfolio.personal.currentTimezone || "IST (UTC+5:30)"}
              onChange={(e) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, currentTimezone: e.target.value },
                }))
              }
              placeholder="IST (UTC+5:30)"
              className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
              Live Radar Status Note:
            </label>
            <input
              type="text"
              value={portfolio.personal.currentStatusNote || "Active & Open for Opportunities"}
              onChange={(e) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, currentStatusNote: e.target.value },
                }))
              }
              placeholder="Active & Open for Opportunities"
              className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* ── SECTION 2: CONTACT SECTION HEADINGS & COPY ── */}
      <div className="p-6 rounded-3xl bg-white border-2 border-black shadow-[4px_4px_0_#000] space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-amber-500" />
            <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
              2. Section Headings &amp; Direct Dispatch Copy
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
              Main Section Heading:
            </label>
            <input
              type="text"
              value={portfolio.personal?.contactTitle ?? "INITIATE DIRECT DISPATCH"}
              onChange={(e) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, contactTitle: e.target.value },
                }))
              }
              placeholder="INITIATE DIRECT DISPATCH"
              className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
              Handwritten Sticker Quote:
            </label>
            <input
              type="text"
              value={portfolio.personal?.contactDoodleNote ?? "LET'S BUILD SOMETHING EXTRAORDINARY"}
              onChange={(e) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, contactDoodleNote: e.target.value },
                }))
              }
              placeholder="LET'S BUILD SOMETHING EXTRAORDINARY"
              className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
            Section Narrative Subtitle:
          </label>
          <textarea
            rows={2}
            value={
              portfolio.personal?.contactSubtitle ??
              "Have an ambitious research problem, innovative AI prototype, or collaborative venture? Drop a line into the station mailbox."
            }
            onChange={(e) =>
              setPortfolio((prev) => ({
                ...prev,
                personal: { ...prev.personal, contactSubtitle: e.target.value },
              }))
            }
            className="w-full p-3 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
          />
        </div>
      </div>

      {/* ── SECTION 3: COMMUNICATIONS & SOCIAL CHANNELS ── */}
      <div className="p-6 rounded-3xl bg-white border-2 border-black shadow-[4px_4px_0_#000] space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-amber-500" />
            <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
              3. Communications &amp; Connected Links
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
              Primary Mailbox Email:
            </label>
            <input
              type="email"
              value={portfolio.personal.email || ""}
              onChange={(e) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, email: e.target.value },
                }))
              }
              placeholder="harsharyan@outlook.com"
              className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
              GitHub Profile Link:
            </label>
            <input
              type="text"
              value={portfolio.socialLinks?.github || ""}
              onChange={(e) =>
                setPortfolio((prev) => ({
                  ...prev,
                  socialLinks: { ...prev.socialLinks, github: e.target.value },
                }))
              }
              placeholder="https://github.com/harsharyann"
              className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
              LinkedIn Profile Link:
            </label>
            <input
              type="text"
              value={portfolio.socialLinks?.linkedin || ""}
              onChange={(e) =>
                setPortfolio((prev) => ({
                  ...prev,
                  socialLinks: { ...prev.socialLinks, linkedin: e.target.value },
                }))
              }
              placeholder="https://linkedin.com/in/harsharyann"
              className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* ── SECTION 4: SITE FOOTER BRANDING ── */}
      <div className="p-6 rounded-3xl bg-white border-2 border-black shadow-[4px_4px_0_#000] space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-amber-500" />
            <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
              4. Site Footer Wordmark &amp; Brand
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
              Footer Wordmark:
            </label>
            <input
              type="text"
              value={portfolio.personal.footerBrandName ?? portfolio.personal.name ?? "HARSH ARYAN"}
              onChange={(e) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, footerBrandName: e.target.value },
                }))
              }
              placeholder="HARSH ARYAN"
              className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
              Footer Tagline:
            </label>
            <input
              type="text"
              value={portfolio.personal.footerTagline ?? "Teaching Machines To Learn • Building Scientific Software"}
              onChange={(e) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, footerTagline: e.target.value },
                }))
              }
              placeholder="Teaching Machines To Learn..."
              className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
