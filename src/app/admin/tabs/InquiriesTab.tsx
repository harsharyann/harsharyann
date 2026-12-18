"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  Inbox,
  RefreshCw,
  Search,
  Trash2,
  Mail,
  Clock,
  Copy,
  Check,
  ArrowUpDown,
  Send,
  Hash,
} from "lucide-react";
import {
  BaseTabProps,
  ContactMessage,
  INK_INPUT_CLASS,
  INK_BUTTON_SECONDARY,
} from "../shared";

function formatRelativeTime(timestamp: string): string {
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return "";
  const diffMs = Date.now() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return "Just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 30) return `${diffDay}d ago`;
  return date.toLocaleDateString();
}

function MessageStampDoodle() {
  return (
    <div className="flex flex-col items-center justify-center leading-none select-none">
      <svg
        viewBox="0 0 28 22"
        className="w-6 h-4.5 overflow-visible"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="4" width="24" height="15" rx="3" fill="#fffdf8" />
        <path d="M2.5 5.5 L14 13 L25.5 5.5" />
        <circle cx="23.5" cy="3.5" r="2.2" fill="#f43f5e" stroke="currentColor" strokeWidth="1.3" />
      </svg>
      <span className="mt-0.5 font-mono text-[6.5px] font-black uppercase tracking-wider leading-none">
        MSG
      </span>
    </div>
  );
}

const STAMP_ACCENTS = [
  "bg-teal-300 text-teal-950",
  "bg-amber-300 text-amber-950",
  "bg-indigo-200 text-indigo-950",
  "bg-rose-200 text-rose-950",
  "bg-emerald-300 text-emerald-950",
];

export function InquiriesTab(_props: BaseTabProps) {
  void _props;
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [isLoadingMessages, setIsLoadingMessages] = useState(true);
  const [inquiriesSearchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const fetchMessages = useCallback(async () => {
    setIsLoadingMessages(true);
    try {
      const res = await fetch("/api/contact", {
        cache: "no-store",
        credentials: "include",
      });
      if (!res.ok) {
        setMessages([]);
        return;
      }
      const json = await res.json();
      if (Array.isArray(json.messages)) {
        setMessages(json.messages);
      }
    } catch (err) {
      console.error("Failed to load messages", err);
    } finally {
      setIsLoadingMessages(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/contact", {
          cache: "no-store",
          credentials: "include",
        });
        if (!active) return;
        if (!res.ok) {
          setMessages([]);
          return;
        }
        const json = await res.json();
        if (active && Array.isArray(json.messages)) {
          setMessages(json.messages);
        }
      } catch (err) {
        console.error("Failed to load messages", err);
      } finally {
        if (active) setIsLoadingMessages(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleDeleteMessage = async (id: string) => {
    if (!confirm("Are you sure you want to delete this inquiry?")) return;
    try {
      const res = await fetch(`/api/contact?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (res.ok) {
        setMessages((prev) => prev.filter((m) => m.id !== id));
      } else {
        alert("Unauthorized or failed to delete inquiry.");
      }
    } catch (err) {
      console.error("Delete error", err);
      alert("Error deleting inquiry.");
    }
  };

  const handleClearAllMessages = async () => {
    if (!confirm("Are you sure you want to clear ALL inquiries?")) return;
    try {
      const res = await fetch("/api/contact?id=all", {
        method: "DELETE",
        credentials: "include",
      });
      if (res.ok) {
        setMessages([]);
      } else {
        alert("Unauthorized or failed to clear inquiries.");
      }
    } catch (err) {
      console.error("Clear error", err);
      alert("Error clearing inquiries.");
    }
  };

  const handleCopyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      setTimeout(() => {
        setCopiedId((curr) => (curr === key ? null : curr));
      }, 1800);
    } catch {
      // ignore clipboard permissions error
    }
  };

  const filteredMessages = useMemo(() => {
    const q = inquiriesSearchQuery.trim().toLowerCase();
    const list = messages.filter((msg) => {
      if (!q) return true;
      return (
        msg.name?.toLowerCase().includes(q) ||
        msg.email?.toLowerCase().includes(q) ||
        msg.message?.toLowerCase().includes(q) ||
        msg.category?.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      const ta = new Date(a.timestamp).getTime() || 0;
      const tb = new Date(b.timestamp).getTime() || 0;
      return sortOrder === "newest" ? tb - ta : ta - tb;
    });
  }, [messages, inquiriesSearchQuery, sortOrder]);

  return (
    <div className="space-y-5">
      {/* ── SEARCH, COUNT & ACTIONS BAR ── */}
      <div className="p-4 rounded-2xl bg-[#fffdf8] border-2 border-black shadow-[3px_3px_0_#000] flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-stone-400" />
          <input
            type="text"
            value={inquiriesSearchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by sender, email, subject, or message..."
            className={`${INK_INPUT_CLASS} pl-9`}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1.5 rounded-full border-2 border-black bg-teal-300 font-mono text-[11px] font-black text-black shadow-[2px_2px_0_#000]">
            {filteredMessages.length}{" "}
            {filteredMessages.length === 1 ? "Dispatch" : "Dispatches"}
          </span>

          <button
            type="button"
            onClick={() =>
              setSortOrder((prev) => (prev === "newest" ? "oldest" : "newest"))
            }
            className={INK_BUTTON_SECONDARY}
            title="Toggle chronological order"
          >
            <ArrowUpDown className="w-3.5 h-3.5" />
            <span>{sortOrder === "newest" ? "Newest" : "Oldest"}</span>
          </button>

          <button
            type="button"
            onClick={() => void fetchMessages()}
            disabled={isLoadingMessages}
            className={INK_BUTTON_SECONDARY}
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${isLoadingMessages ? "animate-spin" : ""}`}
            />
            <span>Refresh</span>
          </button>

          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleClearAllMessages}
              className="px-3.5 py-2 rounded-xl border-2 border-black bg-rose-200 hover:bg-rose-300 text-black font-mono text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-[2px_2px_0_#000]"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear All</span>
            </button>
          )}
        </div>
      </div>

      {/* ── AIRMAIL DISPATCH CARDS ── */}
      {isLoadingMessages ? (
        <div className="p-12 text-center rounded-2xl bg-[#fffdf8] border-2 border-black font-mono text-xs text-stone-700 flex items-center justify-center gap-2 shadow-[3px_3px_0_#000]">
          <RefreshCw className="w-4 h-4 animate-spin text-teal-600" />
          <span>Fetching latest dispatch messages...</span>
        </div>
      ) : filteredMessages.length === 0 ? (
        <div className="p-12 sm:p-16 text-center rounded-2xl bg-[#fffdf8] border-2 border-dashed border-black/30 font-mono space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-stone-100 border-2 border-black flex items-center justify-center mx-auto text-stone-500">
            <Inbox className="w-6 h-6" />
          </div>
          <p className="font-bold text-sm text-stone-900">No Dispatches Found</p>
          <p className="text-xs text-stone-500 max-w-sm mx-auto">
            {messages.length === 0
              ? "All caught up! New inquiries submitted via the Contact Dispatch form will arrive here as formatted airmail cards."
              : "No dispatches match your search query."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredMessages.map((msg, idx) => {
            const subjectText = (msg.category || "").trim() || "General Inquiry";
            const formattedDate = new Date(msg.timestamp).toLocaleString(undefined, {
              dateStyle: "medium",
              timeStyle: "short",
            });
            const relTime = formatRelativeTime(msg.timestamp);
            const emailCopied = copiedId === `email-${msg.id}`;
            const msgCopied = copiedId === `msg-${msg.id}`;
            const stampStyle = STAMP_ACCENTS[idx % STAMP_ACCENTS.length];
            const dispatchNum = String(filteredMessages.length - idx).padStart(2, "0");

            return (
              <article
                key={msg.id}
                className="group rounded-[22px] bg-[#fffdf8] border-2 border-black shadow-[4px_4px_0_#000] hover:shadow-[5px_5px_0_#000] hover:-translate-y-0.5 transition-all overflow-hidden"
              >
                {/* Classic Airmail Barber Stripe */}
                <div
                  className="h-1.5 w-full opacity-90"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(135deg, #f43f5e 0px, #f43f5e 10px, #fffdf8 10px, #fffdf8 18px, #0d9488 18px, #0d9488 28px, #fffdf8 28px, #fffdf8 36px)",
                  }}
                  aria-hidden="true"
                />

                {/* Top Sender & Action Strip */}
                <div className="px-4 sm:px-5 pt-3.5 pb-3 flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-black/15">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-12 h-12 rounded-2xl border-2 border-black shadow-[2px_2px_0_#000] flex items-center justify-center shrink-0 -rotate-2 group-hover:rotate-0 transition-transform ${stampStyle}`}
                      title="Message Dispatch"
                    >
                      <MessageStampDoodle />
                    </div>

                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-['Space_Grotesk'] text-base sm:text-[17px] font-black text-stone-950 truncate leading-none">
                          {msg.name || "Anonymous Sender"}
                        </h3>
                        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-stone-100 border border-black/15 font-mono text-[9.5px] font-black text-stone-600">
                          <Hash className="w-2.5 h-2.5" />
                          <span>{dispatchNum}</span>
                        </span>
                        {relTime && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 border border-emerald-400/70 font-mono text-[9.5px] font-black text-emerald-900">
                            {relTime}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                        <a
                          href={`mailto:${msg.email}`}
                          className="inline-flex items-center gap-1 text-teal-800 hover:underline font-bold truncate"
                        >
                          <Mail className="w-3 h-3 text-rose-500 shrink-0" />
                          <span className="truncate">{msg.email}</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => void handleCopyText(`email-${msg.id}`, msg.email)}
                          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-stone-100 hover:bg-stone-200 border border-black/15 text-[9.5px] font-bold text-stone-700 cursor-pointer"
                          title="Copy email address"
                        >
                          {emailCopied ? (
                            <>
                              <Check className="w-2.5 h-2.5 text-emerald-600" />
                              <span className="text-emerald-700">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-2.5 h-2.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                        <span className="text-stone-400 hidden sm:inline">·</span>
                        <span className="inline-flex items-center gap-1 text-[10px] text-stone-500">
                          <Clock className="w-2.5 h-2.5" />
                          <span>{formattedDate}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Quick Dispatch Controls */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <a
                      href={`mailto:${msg.email}?subject=${encodeURIComponent(
                        `Re: ${subjectText}`
                      )}&body=${encodeURIComponent(
                        `\n\n--- Original Message from ${msg.name} ---\n${msg.message}`
                      )}`}
                      className="px-3 py-1.5 rounded-xl bg-teal-300 hover:bg-teal-400 border-2 border-black font-mono text-[11px] font-black text-black inline-flex items-center gap-1.5 shadow-[2px_2px_0_#000] active:translate-y-0.5 transition-all"
                    >
                      <Send className="w-3 h-3" />
                      <span>Reply</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleDeleteMessage(msg.id)}
                      className="p-2 rounded-xl bg-rose-100 hover:bg-rose-300 border-2 border-black text-black cursor-pointer shadow-[2px_2px_0_#000] active:translate-y-0.5 transition-all"
                      title="Delete Dispatch"
                      aria-label="Delete Dispatch"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Subject Banner + Lined Paper Message Sheet */}
                <div className="p-4 sm:p-5 space-y-3 bg-[#faf7f0]/65">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-black/25 font-mono text-[11px] font-black text-stone-900">
                      <span className="text-[9.5px] uppercase tracking-wider text-amber-800">
                        Subject:
                      </span>
                      <span>{subjectText}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => void handleCopyText(`msg-${msg.id}`, msg.message)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white hover:bg-stone-100 border border-black/20 font-mono text-[10px] font-bold text-stone-700 cursor-pointer transition-colors"
                    >
                      {msgCopied ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span className="text-emerald-700">Copied Message</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div
                    className="relative p-3.5 sm:p-4 rounded-xl bg-white border-2 border-black/15 shadow-inner font-mono text-xs sm:text-[13px] text-stone-900 leading-relaxed whitespace-pre-wrap break-words"
                    style={{
                      backgroundImage:
                        "linear-gradient(to bottom, transparent 27px, rgba(0,0,0,0.035) 28px)",
                      backgroundSize: "100% 28px",
                    }}
                  >
                    {msg.message}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
