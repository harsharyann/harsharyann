"use client";

import React, { useState, useEffect } from "react";
import {
  Inbox,
  RefreshCw,
  Search,
  Trash2,
  Mail,
  Calendar,
  CheckCircle,
  Clock,
  Sparkles,
} from "lucide-react";
import { BaseTabProps, ContactMessage } from "../shared";
import { supabase } from "@/lib/supabase";

export function InquiriesTab({
  portfolio,
  setPortfolio,
  saveInstantly,
}: BaseTabProps) {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [inquiriesSearchQuery, setInquiriesSearchQuery] = useState("");
  const [inquiriesCategoryFilter, setInquiriesCategoryFilter] = useState("all");

  const fetchMessages = async () => {
    setIsLoadingMessages(true);
    try {
      if (supabase) {
        const { data, error } = await supabase
          .from("contact_messages")
          .select("*")
          .order("timestamp", { ascending: false });
        if (!error && Array.isArray(data)) {
          setMessages(data);
          setIsLoadingMessages(false);
          return;
        }
      }
      const res = await fetch("/api/contact");
      const json = await res.json();
      if (json.messages) {
        setMessages(json.messages);
      }
    } catch (err) {
      console.error("Failed to load messages", err);
    } finally {
      setIsLoadingMessages(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleDeleteMessage = async (id: string) => {
    if (!confirm("Are you sure you want to delete this inquiry?")) return;
    try {
      if (supabase) {
        await supabase.from("contact_messages").delete().eq("id", id);
      }
      await fetch(`/api/contact?id=${encodeURIComponent(id)}`, { method: "DELETE" });
      setMessages((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      console.error("Delete error", err);
      alert("Error deleting inquiry.");
    }
  };

  const handleClearAllMessages = async () => {
    if (!confirm("Are you sure you want to clear ALL inquiries?")) return;
    try {
      if (supabase) {
        await supabase.from("contact_messages").delete().neq("id", "");
      }
      await fetch("/api/contact?id=all", { method: "DELETE" });
      setMessages([]);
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
      <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Inbox className="w-5 h-5 text-amber-500" />
            <h2 className="font-['Space_Grotesk'] text-xl sm:text-2xl font-black uppercase text-stone-900 tracking-tight">
              Inquiries &amp; Dispatch Mailbox
            </h2>
          </div>
          <p className="font-mono text-xs text-stone-500 mt-1">
            Real-time messages sent by clients, recruiters, and collaborators via the direct contact portal.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={fetchMessages}
            disabled={isLoadingMessages}
            className="px-3.5 py-1.5 rounded-xl border border-stone-300 hover:border-black bg-stone-50 hover:bg-white text-stone-800 font-mono text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoadingMessages ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>

          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleClearAllMessages}
              className="px-3.5 py-1.5 rounded-xl border border-red-300 bg-red-50 hover:bg-red-100 text-red-700 font-mono text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear All</span>
            </button>
          )}
        </div>
      </div>

      {/* ── FILTER & SEARCH BAR ── */}
      <div className="p-4 rounded-2xl bg-white border border-stone-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-stone-400" />
          <input
            type="text"
            value={inquiriesSearchQuery}
            onChange={(e) => setInquiriesSearchQuery(e.target.value)}
            placeholder="Search by name, email, keyword..."
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-stone-300 font-mono bg-stone-50 focus:border-black focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {["all", "General", "Project", "Internship", "Research"].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setInquiriesCategoryFilter(cat)}
              className={`px-3 py-1 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                inquiriesCategoryFilter === cat
                  ? "bg-black text-white shadow-xs font-black"
                  : "text-stone-600 hover:text-black bg-stone-100 hover:bg-stone-200"
              }`}
            >
              {cat === "all" ? "All Inquiries" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* ── MESSAGES LIST ── */}
      {isLoadingMessages ? (
        <div className="p-12 text-center rounded-3xl bg-white border border-stone-200 font-mono text-xs text-stone-500 flex items-center justify-center gap-2">
          <RefreshCw className="w-4 h-4 animate-spin text-amber-500" />
          <span>Fetching latest dispatch messages...</span>
        </div>
      ) : filteredMessages.length === 0 ? (
        <div className="p-12 sm:p-16 text-center rounded-3xl bg-white border-2 border-dashed border-stone-200 font-mono space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-stone-100 flex items-center justify-center mx-auto text-stone-400">
            <Inbox className="w-6 h-6" />
          </div>
          <p className="font-bold text-sm text-stone-800">No Messages Found</p>
          <p className="text-xs text-stone-500 max-w-sm mx-auto">
            {messages.length === 0
              ? "All caught up! New messages submitted via the site contact form will appear here in real-time."
              : "No messages match your search or category filter criteria."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredMessages.map((msg) => (
            <div
              key={msg.id}
              className="p-5 sm:p-6 rounded-3xl bg-white border-2 border-black shadow-[3.5px_3.5px_0_#000] space-y-3 transition-all hover:translate-x-0.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-200">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="font-['Space_Grotesk'] text-base font-black text-stone-900">
                    {msg.name || "Anonymous Sender"}
                  </span>
                  <a
                    href={`mailto:${msg.email}`}
                    className="font-mono text-xs text-stone-600 hover:text-black flex items-center gap-1 bg-stone-100 px-2 py-0.5 rounded-md border border-stone-200 font-bold"
                  >
                    <Mail className="w-3 h-3 text-stone-500" />
                    <span>{msg.email}</span>
                  </a>
                  {msg.category && (
                    <span className="font-mono text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                      {msg.category}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-stone-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(msg.timestamp).toLocaleString()}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDeleteMessage(msg.id)}
                    className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer ml-1"
                    title="Delete Inquiry"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <p className="font-mono text-xs text-stone-700 leading-relaxed whitespace-pre-wrap">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
