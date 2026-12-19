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
  Eye,
  MailOpen,
  CheckCheck,
} from "lucide-react";
import {
  BaseTabProps,
  AdminSectionBanner,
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

interface InquiriesTabProps extends BaseTabProps {
  onMessagesSync?: (messages: ContactMessage[]) => void;
}

export function InquiriesTab({ onMessagesSync }: InquiriesTabProps) {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [isLoadingMessages, setIsLoadingMessages] = useState(true);
  const [inquiriesSearchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "unseen" | "seen">("all");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const syncUp = useCallback(
    (nextList: ContactMessage[]) => {
      onMessagesSync?.(nextList);
    },
    [onMessagesSync]
  );

  const fetchMessages = useCallback(async () => {
    setIsLoadingMessages(true);
    try {
      const res = await fetch("/api/contact", {
        cache: "no-store",
        credentials: "include",
      });
      if (!res.ok) {
        setMessages([]);
        syncUp([]);
        return;
      }
      const json = await res.json();
      if (Array.isArray(json.messages)) {
        setMessages(json.messages);
        syncUp(json.messages);
      }
    } catch (err) {
      console.error("Failed to load messages", err);
    } finally {
      setIsLoadingMessages(false);
    }
  }, [syncUp]);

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
          syncUp(json.messages);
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
  }, [syncUp]);

  const handleToggleRead = async (id: string, nextRead: boolean) => {
    setMessages((prev) => {
      const next =
        id === "all"
          ? prev.map((m) => ({ ...m, read: nextRead }))
          : prev.map((m) => (m.id === id ? { ...m, read: nextRead } : m));
      syncUp(next);
      return next;
    });

    try {
      await fetch("/api/contact", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ id, read: nextRead }),
      });
    } catch (err) {
      console.error("Failed to update read status", err);
    }
  };

  const handleDeleteMessage = async (id: string) => {
    if (!confirm("Are you sure you want to delete this inquiry?")) return;
    try {
      const res = await fetch(`/api/contact?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (res.ok) {
        setMessages((prev) => {
          const next = prev.filter((m) => m.id !== id);
          syncUp(next);
          return next;
        });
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
        syncUp([]);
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

  const unseenCount = useMemo(() => messages.filter((m) => !m.read).length, [messages]);
  const seenCount = messages.length - unseenCount;

  const filteredMessages = useMemo(() => {
    const q = inquiriesSearchQuery.trim().toLowerCase();
    const list = messages.filter((msg) => {
      if (statusFilter === "unseen" && msg.read) return false;
      if (statusFilter === "seen" && !msg.read) return false;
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
  }, [messages, inquiriesSearchQuery, statusFilter, sortOrder]);

  return (
    <div className="space-y-5">
      <AdminSectionBanner
        chapter="CH. 04"
        title="Inquiries Mailbox"
        subtitle="Review, search, filter, and respond to messages sent through your portfolio contact desk."
        accentHex="#10b981"
        icon={<Inbox className="w-5 h-5" />}
      >
        <span className="px-2.5 py-1 rounded-lg bg-[var(--background)] border border-[var(--divider)] font-mono text-[10px] font-black text-[var(--foreground)]">
          {messages.length} Total
        </span>
        <span
          className={`px-2.5 py-1 rounded-lg font-mono text-[10px] font-black border ${
            unseenCount > 0
              ? "bg-rose-500/15 border-rose-500/40 text-rose-700 dark:text-rose-300"
              : "bg-[#10b981]/14 border-[#10b981]/40 text-[#047857] dark:text-[#6ee7b7]"
          }`}
        >
          {unseenCount > 0 ? `${unseenCount} Unseen` : "All Seen"}
        </span>
      </AdminSectionBanner>

      {/* ── SEARCH, SEEN/UNSEEN FILTERS & ACTIONS BAR ── */}
      <div className="admin-liquid-card p-4 rounded-2xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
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
            {unseenCount > 0 && (
              <button
                type="button"
                onClick={() => void handleToggleRead("all", true)}
                className="px-3.5 py-2 rounded-xl border border-emerald-500/35 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-800 dark:text-emerald-200 font-mono text-xs font-black flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                <span>Mark All Seen</span>
              </button>
            )}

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
                className="px-3.5 py-2 rounded-xl border border-rose-500/35 bg-rose-500/15 hover:bg-rose-500/25 text-rose-700 dark:text-rose-200 font-mono text-xs font-black flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All</span>
              </button>
            )}
          </div>
        </div>

        {/* Seen / Unseen Status Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-900/10">
          <div className="inline-flex p-1 rounded-2xl bg-slate-100/90 dark:bg-white/[0.05] border border-slate-900/10 gap-1 font-mono text-[11px]">
            {[
              { id: "all" as const, label: `All (${messages.length})` },
              { id: "unseen" as const, label: `Unseen (${unseenCount})` },
              { id: "seen" as const, label: `Seen (${seenCount})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`px-3 py-1 rounded-xl font-black uppercase tracking-wider transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                  statusFilter === tab.id
                    ? tab.id === "unseen"
                      ? "bg-rose-600 text-white shadow-xs"
                      : "bg-indigo-600 text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-950"
                }`}
              >
                {tab.id === "unseen" && unseenCount > 0 && (
                  <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                )}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <span className="font-mono text-[10.5px] font-bold text-stone-500">
            Showing {filteredMessages.length} {filteredMessages.length === 1 ? "mail" : "mails"}
          </span>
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

            const isUnseen = !msg.read;

            return (
              <article
                key={msg.id}
                data-solid-surface="true"
                className={`group rounded-[22px] bg-[#fffdf8] dark:bg-[#141621] border transition-all overflow-hidden ${
                  isUnseen
                    ? "border-rose-400/70 dark:border-rose-400/60 ring-2 ring-rose-500/15 dark:ring-rose-500/20 shadow-[0_14px_32px_-12px_rgba(244,63,94,0.2)] dark:shadow-[0_14px_32px_-12px_rgba(0,0,0,0.65)]"
                    : "border-slate-900/15 dark:border-white/15 shadow-sm dark:shadow-[0_12px_28px_-14px_rgba(0,0,0,0.75)] opacity-95"
                }`}
              >
                {/* Classic Airmail Barber Stripe */}
                <div
                  className="h-1.5 w-full opacity-90 dark:hidden"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(135deg, #f43f5e 0px, #f43f5e 10px, #fffdf8 10px, #fffdf8 18px, #0d9488 18px, #0d9488 28px, #fffdf8 28px, #fffdf8 36px)",
                  }}
                  aria-hidden="true"
                />
                <div
                  className="hidden dark:block h-1.5 w-full opacity-85"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(135deg, #f43f5e 0px, #f43f5e 10px, #141621 10px, #141621 18px, #14b8a6 18px, #14b8a6 28px, #141621 28px, #141621 36px)",
                  }}
                  aria-hidden="true"
                />

                {/* Top Sender & Action Strip */}
                <div className="px-4 sm:px-5 pt-3.5 pb-3 flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-black/15 dark:border-white/15">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-12 h-12 rounded-2xl border-2 border-black dark:border-white/75 shadow-[2px_2px_0_#000] dark:shadow-[2px_2px_0_rgba(255,255,255,0.4)] flex items-center justify-center shrink-0 -rotate-2 group-hover:rotate-0 transition-transform ${stampStyle}`}
                      title="Message Dispatch"
                    >
                      <MessageStampDoodle />
                    </div>

                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-mono text-[9.5px] font-black uppercase ${
                            isUnseen
                              ? "bg-rose-500 text-white"
                              : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
                          }`}
                        >
                          {isUnseen ? (
                            <>
                              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                              <span>UNSEEN</span>
                            </>
                          ) : (
                            <>
                              <Check className="w-2.5 h-2.5" />
                              <span>SEEN</span>
                            </>
                          )}
                        </span>
                        <h3 className="font-['Space_Grotesk'] text-base sm:text-[17px] font-black text-stone-950 dark:text-stone-100 truncate leading-none">
                          {msg.name || "Anonymous Sender"}
                        </h3>
                        <span
                          data-solid-surface="true"
                          className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-stone-100 dark:bg-white/10 border border-black/15 dark:border-white/20 font-mono text-[9.5px] font-black text-stone-600 dark:text-stone-300"
                        >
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
                          className="inline-flex items-center gap-1 text-teal-800 dark:text-emerald-300 hover:underline font-bold truncate"
                        >
                          <Mail className="w-3 h-3 text-rose-500 shrink-0" />
                          <span className="truncate">{msg.email}</span>
                        </a>
                        <button
                          type="button"
                          data-solid-surface="true"
                          onClick={() => void handleCopyText(`email-${msg.id}`, msg.email)}
                          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-stone-100 hover:bg-stone-200 dark:bg-white/10 dark:hover:bg-white/15 border border-black/15 dark:border-white/20 text-[9.5px] font-bold text-stone-700 dark:text-stone-200 cursor-pointer"
                          title="Copy email address"
                        >
                          {emailCopied ? (
                            <>
                              <Check className="w-2.5 h-2.5 text-emerald-600 dark:text-emerald-400" />
                              <span className="text-emerald-700 dark:text-emerald-300">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-2.5 h-2.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                        <span className="text-stone-400 hidden sm:inline">·</span>
                        <span className="inline-flex items-center gap-1 text-[10px] text-stone-500 dark:text-stone-400">
                          <Clock className="w-2.5 h-2.5" />
                          <span>{formattedDate}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Quick Dispatch Controls */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => void handleToggleRead(msg.id, isUnseen)}
                      className={`px-2.5 py-1.5 rounded-xl border font-mono text-[10.5px] font-black inline-flex items-center gap-1 cursor-pointer transition-colors ${
                        isUnseen
                          ? "bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-500/40 text-emerald-800 dark:text-emerald-200"
                          : "bg-slate-900/5 hover:bg-slate-900/10 dark:bg-white/8 dark:hover:bg-white/14 border-slate-900/15 dark:border-white/20 text-slate-600 dark:text-stone-200"
                      }`}
                      title={isUnseen ? "Mark as Seen" : "Mark as Unseen"}
                    >
                      {isUnseen ? (
                        <>
                          <Eye className="w-3 h-3" />
                          <span>Mark Seen</span>
                        </>
                      ) : (
                        <>
                          <MailOpen className="w-3 h-3" />
                          <span>Unseen</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`mailto:${msg.email}?subject=${encodeURIComponent(
                        `Re: ${subjectText}`
                      )}&body=${encodeURIComponent(
                        `\n\n--- Original Message from ${msg.name} ---\n${msg.message}`
                      )}`}
                      onClick={() => {
                        if (isUnseen) void handleToggleRead(msg.id, true);
                      }}
                      data-keep-ink="true"
                      className="px-3 py-1.5 rounded-xl bg-teal-300 hover:bg-teal-400 border border-black dark:border-teal-100/80 shadow-[2px_2px_0_rgba(0,0,0,0.45)] dark:shadow-[2px_2px_0_rgba(255,255,255,0.28)] font-mono text-[11px] font-black text-black inline-flex items-center gap-1.5 transition-all"
                    >
                      <Send className="w-3 h-3" />
                      <span>Reply</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleDeleteMessage(msg.id)}
                      className="p-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-700 dark:text-rose-200 cursor-pointer transition-colors"
                      title="Delete Dispatch"
                      aria-label="Delete Dispatch"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Subject Banner + Lined Paper Message Sheet */}
                <div
                  data-solid-surface="true"
                  className="p-4 sm:p-5 space-y-3 bg-[#faf7f0]/65 dark:bg-[#10121b]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-black/25 font-mono text-[11px] font-black text-stone-900">
                      <span className="text-[9.5px] uppercase tracking-wider text-amber-800">
                        Subject:
                      </span>
                      <span>{subjectText}</span>
                    </div>

                    <button
                      type="button"
                      data-solid-surface="true"
                      onClick={() => void handleCopyText(`msg-${msg.id}`, msg.message)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white hover:bg-stone-100 dark:bg-white/10 dark:hover:bg-white/15 border border-black/20 dark:border-white/20 font-mono text-[10px] font-bold text-stone-700 dark:text-stone-200 cursor-pointer transition-colors"
                    >
                      {msgCopied ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                          <span className="text-emerald-700 dark:text-emerald-300">Copied Message</span>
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
                    data-solid-surface="true"
                    className="relative p-3.5 sm:p-4 rounded-xl bg-white dark:bg-[#0b0d14] border-2 border-black/15 dark:border-white/15 shadow-inner font-mono text-xs sm:text-[13px] text-stone-900 dark:text-stone-100 leading-relaxed whitespace-pre-wrap break-words"
                    style={{
                      backgroundImage:
                        "linear-gradient(to bottom, transparent 27px, rgba(148,163,184,0.12) 28px)",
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
