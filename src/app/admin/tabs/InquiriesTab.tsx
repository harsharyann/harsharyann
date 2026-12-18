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
  MessageSquare,
  Tag,
  User,
  ArrowUpDown,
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

function getInitials(name?: string): string {
  const parts = (name || "A").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "A";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function InquiriesTab(_props: BaseTabProps) {
  void _props;
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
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
    const q = searchQuery.trim().toLowerCase();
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
  }, [messages, searchQuery, sortOrder]);

  return (
    <div className="space-y-5">
      {/* ── SEARCH, COUNT & ACTIONS BAR (No Fake Category Filters) ── */}
      <div className="p-4 rounded-2xl bg-[#fffdf8] border-2 border-black shadow-[3px_3px_0_#000] flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by sender name, email, subject, or message..."
            className={`${INK_INPUT_CLASS} pl-9`}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1.5 rounded-full border-2 border-black/20 bg-teal-100/80 font-mono text-[11px] font-black text-teal-950">
            {filteredMessages.length}{" "}
            {filteredMessages.length === 1 ? "Message" : "Messages"}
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

      {/* ── DETAILED MESSAGES LIST ── */}
      {isLoadingMessages ? (
        <div className="p-12 text-center rounded-2xl bg-white border-2 border-slate-900 font-mono text-xs text-slate-600 flex items-center justify-center gap-2">
          <RefreshCw className="w-4 h-4 animate-spin text-indigo-600" />
          <span>Fetching latest dispatch messages...</span>
        </div>
      ) : filteredMessages.length === 0 ? (
        <div className="p-12 sm:p-16 text-center rounded-2xl bg-[#fffdf8] border-2 border-dashed border-black/30 font-mono space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-stone-100 border-2 border-black flex items-center justify-center mx-auto text-stone-500">
            <Inbox className="w-6 h-6" />
          </div>
          <p className="font-bold text-sm text-stone-900">No Messages Found</p>
          <p className="text-xs text-stone-500 max-w-sm mx-auto">
            {messages.length === 0
              ? "All caught up! New inquiries submitted via the Contact Dispatch form will appear here with full sender details."
              : "No messages match your search query."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredMessages.map((msg) => {
            const subjectText = (msg.category || "").trim() || "General Inquiry";
            const formattedDate = new Date(msg.timestamp).toLocaleString(undefined, {
              dateStyle: "medium",
              timeStyle: "short",
            });
            const relTime = formatRelativeTime(msg.timestamp);
            const emailCopied = copiedId === `email-${msg.id}`;
            const msgCopied = copiedId === `msg-${msg.id}`;

            return (
              <article
                key={msg.id}
                className="rounded-2xl bg-[#fffdf8] border-2 border-black shadow-[4px_4px_0_#000] overflow-hidden"
              >
                {/* Top Dispatch Header */}
                <div className="px-4 sm:px-5 py-3.5 bg-gradient-to-r from-amber-50/90 via-white to-teal-50/70 border-b-2 border-black/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-teal-300 border-2 border-black shadow-[2px_2px_0_#000] flex items-center justify-center font-['Space_Grotesk'] text-sm font-black text-black shrink-0">
                      {getInitials(msg.name)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-['Space_Grotesk'] text-base font-black text-stone-950 truncate">
                        {msg.name || "Anonymous Sender"}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] text-stone-600">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3 text-stone-500" />
                          <span>{formattedDate}</span>
                        </span>
                        {relTime && (
                          <span className="px-1.5 py-0.5 rounded-md bg-stone-100 border border-black/15 text-[9.5px] font-bold text-stone-700">
                            {relTime}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => void handleCopyText(`email-${msg.id}`, msg.email)}
                      className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-stone-100 border-2 border-black font-mono text-[10px] font-bold text-stone-800 inline-flex items-center gap-1 cursor-pointer shadow-[2px_2px_0_#000] active:translate-y-0.5 transition-all"
                      title="Copy sender email"
                    >
                      {emailCopied ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`mailto:${msg.email}?subject=${encodeURIComponent(
                        `Re: ${subjectText}`
                      )}`}
                      className="px-3 py-1.5 rounded-xl bg-teal-300 hover:bg-teal-400 border-2 border-black font-mono text-[10.5px] font-black text-black inline-flex items-center gap-1 shadow-[2px_2px_0_#000] active:translate-y-0.5 transition-all"
                    >
                      <span>Reply ↗</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleDeleteMessage(msg.id)}
                      className="p-2 rounded-xl bg-rose-100 hover:bg-rose-300 border-2 border-black text-black cursor-pointer shadow-[2px_2px_0_#000] active:translate-y-0.5 transition-all"
                      title="Delete Inquiry"
                      aria-label="Delete Inquiry"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Structured Sender Metadata Dossier */}
                <div className="px-4 sm:px-5 py-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5 bg-stone-50/75 border-b border-dashed border-black/15 font-mono text-xs">
                  <div className="p-2.5 rounded-xl bg-white border border-black/15 space-y-0.5 min-w-0">
                    <span className="text-[9.5px] font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1">
                      <User className="w-3 h-3 text-indigo-600" />
                      <span>Sender</span>
                    </span>
                    <p className="font-bold text-stone-950 truncate">
                      {msg.name || "Anonymous Sender"}
                    </p>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white border border-black/15 space-y-0.5 min-w-0">
                    <span className="text-[9.5px] font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1">
                      <Mail className="w-3 h-3 text-rose-600" />
                      <span>Email Address</span>
                    </span>
                    <a
                      href={`mailto:${msg.email}`}
                      className="block font-bold text-teal-800 hover:underline truncate"
                    >
                      {msg.email}
                    </a>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white border border-black/15 space-y-0.5 min-w-0">
                    <span className="text-[9.5px] font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1">
                      <Tag className="w-3 h-3 text-amber-600" />
                      <span>Subject / Topic</span>
                    </span>
                    <p className="font-bold text-stone-950 truncate">
                      {subjectText}
                    </p>
                  </div>
                </div>

                {/* Full Message Content */}
                <div className="p-4 sm:p-5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-black uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-teal-600" />
                      <span>Full Message</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => void handleCopyText(`msg-${msg.id}`, msg.message)}
                      className="font-mono text-[10px] font-bold text-stone-500 hover:text-black inline-flex items-center gap-1 cursor-pointer"
                    >
                      {msgCopied ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span className="text-emerald-700">Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="p-3.5 sm:p-4 rounded-xl bg-white border border-black/15 font-mono text-xs sm:text-[13px] text-stone-900 leading-relaxed whitespace-pre-wrap break-words">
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
