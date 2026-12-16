"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Inbox,
  RefreshCw,
  Search,
  Trash2,
  Mail,
  Clock,
} from "lucide-react";
import {
  BaseTabProps,
  ContactMessage,
  INK_CARD_CLASS,
  INK_INPUT_CLASS,
  INK_BUTTON_SECONDARY,
} from "../shared";

export function InquiriesTab(_props: BaseTabProps) {
  void _props;
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [inquiriesSearchQuery, setInquiriesSearchQuery] = useState("");
  const [inquiriesCategoryFilter, setInquiriesCategoryFilter] = useState("all");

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

  const filteredMessages = messages.filter((msg) => {
    const matchesSearch =
      inquiriesSearchQuery === "" ||
      msg.name?.toLowerCase().includes(inquiriesSearchQuery.toLowerCase()) ||
      msg.email?.toLowerCase().includes(inquiriesSearchQuery.toLowerCase()) ||
      msg.message?.toLowerCase().includes(inquiriesSearchQuery.toLowerCase()) ||
      msg.category?.toLowerCase().includes(inquiriesSearchQuery.toLowerCase());

    const matchesCat =
      inquiriesCategoryFilter === "all" ||
      msg.category?.toLowerCase() === inquiriesCategoryFilter.toLowerCase();

    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6">
      {/* ── TOP BAR & ACTIONS ── */}
      <div className={`${INK_CARD_CLASS} flex flex-col md:flex-row md:items-center justify-between gap-4`}>
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-teal-300 border-2 border-black shadow-[2px_2px_0_#000]">
              <Inbox className="w-4 h-4 text-black" />
            </span>
            <div>
              <span className="block font-mono text-[10px] font-black uppercase tracking-widest text-teal-700">
                Communications • Authenticated Mailbox
              </span>
              <h2 className="font-['Space_Grotesk'] text-xl sm:text-2xl font-black uppercase text-stone-900 tracking-tight leading-none">
                Inquiries &amp; Dispatch Mailbox
              </h2>
            </div>
          </div>
          <p className="font-mono text-xs text-stone-600 mt-2">
            Messages submitted via your direct contact portal ({messages.length} total).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void fetchMessages()}
            disabled={isLoadingMessages}
            className={INK_BUTTON_SECONDARY}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoadingMessages ? "animate-spin" : ""}`} />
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

      {/* ── FILTER & SEARCH BAR ── */}
      <div className="p-4 rounded-2xl bg-[#fffdf8] border-2 border-black shadow-[3px_3px_0_#000] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-stone-400" />
          <input
            type="text"
            value={inquiriesSearchQuery}
            onChange={(e) => setInquiriesSearchQuery(e.target.value)}
            placeholder="Search by name, email, keyword..."
            className={`${INK_INPUT_CLASS} pl-9`}
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {["all", "General", "Project", "Internship", "Research"].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setInquiriesCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-full font-mono text-xs font-bold border-2 transition-all cursor-pointer whitespace-nowrap ${
                inquiriesCategoryFilter === cat
                  ? "bg-teal-300 text-black border-black font-black shadow-[2px_2px_0_#000]"
                  : "text-stone-700 hover:text-black bg-[#faf7f0] border-black/20"
              }`}
            >
              {cat === "all" ? "All Inquiries" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* ── MESSAGES LIST ── */}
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
              ? "All caught up! New messages submitted via the site contact form will appear here."
              : "No messages match your search or category filter criteria."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredMessages.map((msg) => (
            <div
              key={msg.id}
              className={`${INK_CARD_CLASS} space-y-3 transition-transform hover:-translate-y-0.5`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-black/10">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="font-['Space_Grotesk'] text-base font-black text-stone-900">
                    {msg.name || "Anonymous Sender"}
                  </span>
                  <a
                    href={`mailto:${msg.email}`}
                    className="font-mono text-xs text-stone-700 hover:text-black flex items-center gap-1 bg-[#faf7f0] px-2.5 py-0.5 rounded-lg border border-black/25 font-bold"
                  >
                    <Mail className="w-3 h-3 text-stone-500" />
                    <span>{msg.email}</span>
                  </a>
                  {msg.category && (
                    <span className="font-mono text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-900 border border-slate-900">
                      {msg.category}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-stone-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(msg.timestamp).toLocaleString()}</span>
                  </span>
                  <a
                    href={`mailto:${msg.email}?subject=${encodeURIComponent(`Re: ${msg.category || "Portfolio"} Inquiry`)}`}
                    className="px-2.5 py-1 rounded-full bg-teal-200 hover:bg-teal-300 border border-black font-mono text-[10px] font-black text-black transition-colors"
                  >
                    Reply ↗
                  </a>
                  <button
                    type="button"
                    onClick={() => handleDeleteMessage(msg.id)}
                    className="p-1.5 rounded-xl bg-rose-100 hover:bg-rose-300 border border-black text-black cursor-pointer"
                    title="Delete Inquiry"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <p className="font-mono text-xs text-stone-800 leading-relaxed whitespace-pre-wrap">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
