"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Award,
  Plus,
  Trash2,
  Edit,
  ExternalLink,
  Eye,
  EyeOff,
  Sparkles,
  X,
} from "lucide-react";
import { BaseTabProps } from "../shared";
import { Certificate, LaurelItem } from "@/data/portfolioData";
import { formatGoogleDriveImageUrl } from "@/lib/googleDrive";

export function CertificatesTab({
  portfolio,
  setPortfolio,
  saveInstantly,
}: BaseTabProps) {
  // Category input state
  const [newCertCatInput, setNewCertCatInput] = useState("");

  // Certificate Modal State
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);
  const [editingCertId, setEditingCertId] = useState<string | null>(null);
  const [certForm, setCertForm] = useState<Certificate>({
    id: "",
    title: "",
    issuer: "",
    issueDate: "",
    credentialId: "",
    credentialUrl: "",
    imageUrl: "",
    category: "AI & Machine Learning",
    description: "",
    skillsLearned: [],
  });
  const [certSkillInput, setCertSkillInput] = useState("");

  // Laurels Filter & Modal State
  const [laurelAdminFilter, setLaurelAdminFilter] = useState<"all" | "award" | "paper" | "book">("all");
  const [isLaurelModalOpen, setIsLaurelModalOpen] = useState(false);
  const [editingLaurelId, setEditingLaurelId] = useState<string | null>(null);
  const [laurelForm, setLaurelForm] = useState<LaurelItem>({
    id: "",
    type: "award",
    title: "",
    issuerOrPublisher: "",
    date: "",
    badge: "",
    description: "",
    roleOrAward: "",
    link: "",
    color: "amber",
    isVisible: true,
  });

  // Categories helper
  const certCats: string[] =
    portfolio.certificateCategories && portfolio.certificateCategories.length > 0
      ? portfolio.certificateCategories
      : [
          "AI & Machine Learning",
          "Deep Learning",
          "Data Science",
          "Computer Vision",
          "Professional",
        ];

  const handleAddCertCategory = () => {
    const val = newCertCatInput.trim();
    if (!val) return;
    if (certCats.includes(val)) {
      alert("This category already exists.");
      return;
    }
    const updatedCats = [...certCats, val];
    const updated = { ...portfolio, certificateCategories: updatedCats };
    setPortfolio(updated);
    setNewCertCatInput("");
    saveInstantly(updated, `Added "${val}" to Certificate Categories!`);
  };

  const handleRemoveCertCategory = (catToRemove: string) => {
    if (certCats.length <= 1) {
      alert("You need at least one category.");
      return;
    }
    const updatedCats = certCats.filter((c) => c !== catToRemove);
    const updated = { ...portfolio, certificateCategories: updatedCats };
    setPortfolio(updated);
    saveInstantly(updated, `Removed "${catToRemove}" from Certificate Categories.`);
  };

  // Certificate Modal Actions
  const openNewCertModal = () => {
    setEditingCertId(null);
    setCertForm({
      id: `cert-${Date.now()}`,
      title: "",
      issuer: "",
      issueDate: new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" }),
      credentialId: "",
      credentialUrl: "",
      imageUrl: "",
      category: certCats[0] || "AI & Machine Learning",
      description: "",
      skillsLearned: [],
    });
    setCertSkillInput("");
    setIsCertModalOpen(true);
  };

  const openEditCertModal = (cert: Certificate) => {
    setEditingCertId(cert.id);
    setCertForm({ ...cert });
    setCertSkillInput((cert.skillsLearned || []).join(", "));
    setIsCertModalOpen(true);
  };

  const handleSaveCert = () => {
    if (!certForm.title.trim()) {
      alert("Certificate title is required.");
      return;
    }

    const currentList = portfolio.certificates || [];
    let updatedList: Certificate[];

    if (editingCertId) {
      updatedList = currentList.map((c) => (c.id === editingCertId ? certForm : c));
    } else {
      updatedList = [certForm, ...currentList];
    }

    const updated = { ...portfolio, certificates: updatedList };
    setPortfolio(updated);
    setIsCertModalOpen(false);
    saveInstantly(updated, editingCertId ? "Certificate updated!" : "New Certificate added!");
  };

  const handleDeleteCert = (id: string) => {
    if (!confirm("Are you sure you want to delete this certificate?")) return;
    const currentList = portfolio.certificates || [];
    const updatedList = currentList.filter((c) => c.id !== id);
    const updated = { ...portfolio, certificates: updatedList };
    setPortfolio(updated);
    saveInstantly(updated, "Certificate deleted.");
  };

  // Laurel Item Actions
  const openNewLaurelModal = () => {
    setEditingLaurelId(null);
    setLaurelForm({
      id: `laurel-${Date.now()}`,
      type: "award",
      title: "",
      issuerOrPublisher: "",
      date: new Date().getFullYear().toString(),
      badge: "National",
      description: "",
      roleOrAward: "",
      link: "",
      color: "amber",
      isVisible: true,
    });
    setIsLaurelModalOpen(true);
  };

  const openEditLaurelModal = (item: LaurelItem) => {
    setEditingLaurelId(item.id);
    setLaurelForm({ ...item });
    setIsLaurelModalOpen(true);
  };

  const handleSaveLaurel = () => {
    if (!laurelForm.title.trim()) {
      alert("Title is required.");
      return;
    }

    const currentList = portfolio.laurelItems || [];
    let updatedList: LaurelItem[];

    if (editingLaurelId) {
      updatedList = currentList.map((i) => (i.id === editingLaurelId ? laurelForm : i));
    } else {
      updatedList = [laurelForm, ...currentList];
    }

    const updated = { ...portfolio, laurelItems: updatedList };
    setPortfolio(updated);
    setIsLaurelModalOpen(false);
    saveInstantly(updated, editingLaurelId ? "Honor/Laurel updated!" : "New Laurel added!");
  };

  const handleDeleteLaurel = (id: string) => {
    if (!confirm("Are you sure you want to delete this entry?")) return;
    const currentList = portfolio.laurelItems || [];
    const updatedList = currentList.filter((i) => i.id !== id);
    const updated = { ...portfolio, laurelItems: updatedList };
    setPortfolio(updated);
    saveInstantly(updated, "Laurel entry deleted.");
  };

  const handleToggleLaurelVisibility = (id: string) => {
    const currentList = portfolio.laurelItems || [];
    const updatedList = currentList.map((i) =>
      i.id === id ? { ...i, isVisible: i.isVisible === false ? true : false } : i
    );
    const updated = { ...portfolio, laurelItems: updatedList };
    setPortfolio(updated);
    saveInstantly(updated, "Visibility updated.");
  };

  return (
    <div className="space-y-6">
      {/* ── TOP SECTION HEADING & CONTROLS ── */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#fffdf8] border-2 border-black shadow-[4px_4px_0_#000] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-emerald-300 border-2 border-black shadow-[2px_2px_0_#000]">
              <Award className="w-4 h-4 text-black" />
            </span>
            <div>
              <span className="block font-mono text-[10px] font-black uppercase tracking-widest text-emerald-700">
                Chapter 03 • Credentials
              </span>
              <h2 className="font-['Space_Grotesk'] text-xl sm:text-2xl font-black uppercase text-stone-900 leading-none">
                Certificates &amp; Honors Hub
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openNewCertModal}
              className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[2px_2px_0_#000] active:translate-y-0.5 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Add Certificate</span>
            </button>
            <button
              type="button"
              onClick={openNewLaurelModal}
              className="px-4 py-2 rounded-xl bg-black text-white hover:bg-stone-800 font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[2px_2px_0_#000] active:translate-y-0.5 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Add Honor / Laurel</span>
            </button>
          </div>
        </div>

        {/* Embedded Section Titles Editor */}
        <div className="pt-3 border-t border-stone-200 grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block font-mono text-[10.5px] font-bold text-stone-600 mb-1">
              Section Title (Displayed on Live Site):
            </label>
            <input
              type="text"
              value={portfolio.personal?.certificatesHeading ?? "CERTIFIED ACADEMIC & RESEARCH CREDENTIALS"}
              onChange={(e) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, certificatesHeading: e.target.value },
                }))
              }
              placeholder="CERTIFIED ACADEMIC & RESEARCH CREDENTIALS"
              className="w-full px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-mono text-[10.5px] font-bold text-stone-600 mb-1">
              Section Narrative Subtitle:
            </label>
            <input
              type="text"
              value={
                portfolio.personal?.certificatesSubtitle ??
                "Rigorous coursework, specialized technical nanodegrees, and certified problem-solving benchmarks."
              }
              onChange={(e) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, certificatesSubtitle: e.target.value },
                }))
              }
              placeholder="Rigorous coursework..."
              className="w-full px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* ── DYNAMIC CERTIFICATE CATEGORIES BAR ── */}
      <div className="p-5 rounded-3xl bg-white border border-stone-200 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-black uppercase tracking-wider text-stone-800">
              Certificate Categories ({certCats.length}):
            </span>
            <span className="text-[11px] text-stone-500 font-mono">
              (Directly synced with the clothesline carousel filters on the live site)
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <input
              type="text"
              value={newCertCatInput}
              onChange={(e) => setNewCertCatInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddCertCategory();
                }
              }}
              placeholder="New category..."
              className="px-3 py-1.5 text-xs rounded-xl border border-stone-300 font-mono focus:border-black focus:outline-none bg-stone-50"
            />
            <button
              type="button"
              onClick={handleAddCertCategory}
              className="px-3 py-1.5 bg-black text-white hover:bg-stone-800 text-xs font-mono font-bold rounded-xl cursor-pointer"
            >
              + Add
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {certCats.map((cat) => (
            <span
              key={cat}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-stone-100 text-stone-800 border border-stone-300"
            >
              <span>{cat}</span>
              <button
                type="button"
                onClick={() => handleRemoveCertCategory(cat)}
                className="w-3.5 h-3.5 rounded-full hover:bg-stone-300 flex items-center justify-center text-stone-500 hover:text-black cursor-pointer"
                title={`Remove category "${cat}"`}
              >
                &times;
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* ── VERIFIED CREDENTIALS LIST (POLAROID STYLE) ── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-mono text-xs font-black uppercase text-stone-900 tracking-wider flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-500" />
            <span>Verified Credentials ({portfolio.certificates?.length || 0})</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {(portfolio.certificates || []).map((cert) => {
            const formattedImage = formatGoogleDriveImageUrl(cert.imageUrl);
            return (
              <div
                key={cert.id}
                className="p-5 rounded-3xl bg-white border-2 border-stone-200 hover:border-black shadow-xs hover:shadow-[3px_3px_0_#000] transition-all flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  {/* Top Bar with Category & Actions */}
                  <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                    <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                      {cert.category}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditCertModal(cert)}
                        className="p-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 cursor-pointer"
                        title="Edit Certificate"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteCert(cert.id)}
                        className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer"
                        title="Delete Certificate"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Image Preview */}
                  <div className="relative w-full h-36 rounded-xl overflow-hidden bg-stone-100 border border-stone-200">
                    {formattedImage ? (
                      <Image
                        src={formattedImage}
                        alt={cert.title}
                        fill
                        unoptimized
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-stone-400 font-mono text-xs gap-1">
                        <Award className="w-6 h-6 stroke-1" />
                        <span>No Image Attached</span>
                      </div>
                    )}
                  </div>

                  {/* Certificate Info */}
                  <div>
                    <h4 className="font-mono font-black text-sm text-stone-900 line-clamp-2 leading-snug">
                      {cert.title}
                    </h4>
                    <p className="font-mono text-xs text-stone-600 mt-1 flex items-center justify-between">
                      <span className="font-bold">{cert.issuer}</span>
                      <span className="text-stone-400">{cert.issueDate}</span>
                    </p>
                  </div>

                  {cert.description && (
                    <p className="font-mono text-xs text-stone-500 line-clamp-2 leading-relaxed">
                      {cert.description}
                    </p>
                  )}

                  {/* Skills tags */}
                  {cert.skillsLearned && cert.skillsLearned.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-1">
                      {cert.skillsLearned.slice(0, 4).map((s) => (
                        <span
                          key={s}
                          className="px-2 py-0.5 rounded bg-stone-50 border border-stone-200 font-mono text-[9px] text-stone-600"
                        >
                          {s}
                        </span>
                      ))}
                      {cert.skillsLearned.length > 4 && (
                        <span className="px-1.5 py-0.5 rounded bg-stone-100 text-[9px] font-mono text-stone-500">
                          +{cert.skillsLearned.length - 4}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Footer Link */}
                <div className="pt-2 border-t border-stone-100 flex items-center justify-between font-mono text-[11px]">
                  <span className="text-stone-400 truncate max-w-[140px]">
                    ID: {cert.credentialId || "N/A"}
                  </span>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-amber-700 hover:underline flex items-center gap-1 font-bold"
                    >
                      <span>Verify</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── LAURELS, AWARDS, PAPERS & BOOKS ── */}
      <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
              Laurels, Research Papers &amp; Published Works ({portfolio.laurelItems?.length || 0})
            </h3>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-stone-100 border border-stone-200">
            {[
              { id: "all", label: "All Items" },
              { id: "award", label: "Awards 🏆" },
              { id: "paper", label: "Papers 📄" },
              { id: "book", label: "Books 📚" },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setLaurelAdminFilter(f.id as "all" | "award" | "paper" | "book")}
                className={`px-3 py-1 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                  laurelAdminFilter === f.id
                    ? "bg-black text-white shadow-xs font-black"
                    : "text-stone-600 hover:text-black"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Laurels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {(portfolio.laurelItems || [])
            .filter((item) => laurelAdminFilter === "all" || item.type === laurelAdminFilter)
            .map((item) => {
              const isVis = item.isVisible !== false;
              return (
                <div
                  key={item.id}
                  className={`p-5 rounded-2xl bg-white border-2 flex flex-col justify-between space-y-3 shadow-xs transition-all ${
                    isVis ? "border-stone-200 hover:border-black" : "border-dashed border-stone-300 opacity-60 bg-stone-50/70"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                      <span className="font-mono text-[10px] font-black uppercase px-2 py-0.5 rounded-full border bg-amber-50 text-amber-900 border-amber-300">
                        {item.type === "award" ? "🏆 Award" : item.type === "paper" ? "📄 Paper" : "📚 Book"}
                      </span>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleToggleLaurelVisibility(item.id)}
                          className="p-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 cursor-pointer"
                          title={isVis ? "Click to Hide" : "Click to Show"}
                        >
                          {isVis ? <Eye className="w-3.5 h-3.5 text-emerald-600" /> : <EyeOff className="w-3.5 h-3.5 text-stone-400" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditLaurelModal(item)}
                          className="p-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 cursor-pointer"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteLaurel(item.id)}
                          className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-stone-400">
                      <span>{item.date}</span>
                      {item.badge && <span className="px-1.5 py-0.5 rounded bg-stone-100 text-stone-700">{item.badge}</span>}
                    </div>

                    <h4 className="font-mono font-black text-sm text-stone-900 leading-snug">
                      {item.title}
                    </h4>
                    <p className="font-mono text-xs text-stone-600">
                      {item.issuerOrPublisher}
                    </p>
                    {item.description && (
                      <p className="font-mono text-xs text-stone-500 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>

                  {item.link && (
                    <div className="pt-2 border-t border-stone-100 font-mono text-xs">
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-amber-700 hover:underline flex items-center gap-1 font-bold text-[11px]"
                      >
                        <span>View Publication / Award</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
        </div>
      </div>

      {/* ── CERTIFICATE ADD/EDIT MODAL ── */}
      {isCertModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl border-2 border-black shadow-[6px_6px_0_#000] p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <h3 className="font-['Space_Grotesk'] text-lg font-black uppercase text-stone-900">
                {editingCertId ? "Edit Certificate" : "Add New Certificate"}
              </h3>
              <button
                type="button"
                onClick={() => setIsCertModalOpen(false)}
                className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div>
                <label className="block text-stone-800 font-bold mb-1">Title *:</label>
                <input
                  type="text"
                  value={certForm.title}
                  onChange={(e) => setCertForm({ ...certForm, title: e.target.value })}
                  placeholder="e.g. Deep Learning Specialization"
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Issuer / Institution:</label>
                  <input
                    type="text"
                    value={certForm.issuer}
                    onChange={(e) => setCertForm({ ...certForm, issuer: e.target.value })}
                    placeholder="e.g. DeepLearning.AI / Coursera"
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Issue Date:</label>
                  <input
                    type="text"
                    value={certForm.issueDate}
                    onChange={(e) => setCertForm({ ...certForm, issueDate: e.target.value })}
                    placeholder="e.g. Nov 2024"
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Category:</label>
                  <select
                    value={certForm.category}
                    onChange={(e) => setCertForm({ ...certForm, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
                  >
                    {certCats.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Credential ID:</label>
                  <input
                    type="text"
                    value={certForm.credentialId}
                    onChange={(e) => setCertForm({ ...certForm, credentialId: e.target.value })}
                    placeholder="e.g. DL-2024-94812"
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-800 font-bold mb-1">
                  Certificate Image URL (Google Drive link or direct URL):
                </label>
                <input
                  type="text"
                  value={certForm.imageUrl}
                  onChange={(e) => setCertForm({ ...certForm, imageUrl: e.target.value })}
                  placeholder="https://drive.google.com/file/d/... or https://..."
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-800 font-bold mb-1">
                  Public Credential / Verification URL:
                </label>
                <input
                  type="text"
                  value={certForm.credentialUrl}
                  onChange={(e) => setCertForm({ ...certForm, credentialUrl: e.target.value })}
                  placeholder="https://coursera.org/verify/..."
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-800 font-bold mb-1">Skills Learned (Comma separated):</label>
                <input
                  type="text"
                  value={certSkillInput}
                  onChange={(e) => {
                    setCertSkillInput(e.target.value);
                    const list = e.target.value.split(",").map((s) => s.trim()).filter(Boolean);
                    setCertForm({ ...certForm, skillsLearned: list });
                  }}
                  placeholder="CNNs, RNNs, PyTorch, Transformers"
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-800 font-bold mb-1">Description:</label>
                <textarea
                  rows={3}
                  value={certForm.description}
                  onChange={(e) => setCertForm({ ...certForm, description: e.target.value })}
                  placeholder="Overview of syllabus, theoretical rigorousness, and capstone project completed."
                  className="w-full p-3 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-stone-200 font-mono text-xs">
              <button
                type="button"
                onClick={() => setIsCertModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-stone-300 hover:bg-stone-100 font-bold text-stone-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveCert}
                className="px-5 py-2 rounded-xl bg-black text-white hover:bg-stone-800 font-black uppercase tracking-wider cursor-pointer"
              >
                Save Certificate
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── LAUREL ADD/EDIT MODAL ── */}
      {isLaurelModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-xl bg-white rounded-3xl border-2 border-black shadow-[6px_6px_0_#000] p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <h3 className="font-['Space_Grotesk'] text-lg font-black uppercase text-stone-900">
                {editingLaurelId ? "Edit Honor / Laurel" : "Add Honor / Laurel"}
              </h3>
              <button
                type="button"
                onClick={() => setIsLaurelModalOpen(false)}
                className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Type:</label>
                  <select
                    value={laurelForm.type}
                    onChange={(e) =>
                      setLaurelForm({
                        ...laurelForm,
                        type: e.target.value as LaurelItem["type"],
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
                  >
                    <option value="award">🏆 Award / Distinction</option>
                    <option value="paper">📄 Research Paper</option>
                    <option value="book">📚 Published Book / Chapter</option>
                  </select>
                </div>

                <div>
                  <label className="block text-stone-800 font-bold mb-1">Date / Year:</label>
                  <input
                    type="text"
                    value={laurelForm.date}
                    onChange={(e) => setLaurelForm({ ...laurelForm, date: e.target.value })}
                    placeholder="e.g. 2024"
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-800 font-bold mb-1">Title *:</label>
                <input
                  type="text"
                  value={laurelForm.title}
                  onChange={(e) => setLaurelForm({ ...laurelForm, title: e.target.value })}
                  placeholder="e.g. 1st Place National AI Hackathon"
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-800 font-bold mb-1">Issuer / Conference / Publisher:</label>
                <input
                  type="text"
                  value={laurelForm.issuerOrPublisher}
                  onChange={(e) => setLaurelForm({ ...laurelForm, issuerOrPublisher: e.target.value })}
                  placeholder="e.g. IIT Madras / IEEE"
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-800 font-bold mb-1">Link URL (Optional):</label>
                <input
                  type="text"
                  value={laurelForm.link || ""}
                  onChange={(e) => setLaurelForm({ ...laurelForm, link: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-800 font-bold mb-1">Description:</label>
                <textarea
                  rows={2}
                  value={laurelForm.description || ""}
                  onChange={(e) => setLaurelForm({ ...laurelForm, description: e.target.value })}
                  placeholder="Brief note on recognition or scope"
                  className="w-full p-2.5 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-stone-200 font-mono text-xs">
              <button
                type="button"
                onClick={() => setIsLaurelModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-stone-300 hover:bg-stone-100 font-bold text-stone-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveLaurel}
                className="px-5 py-2 rounded-xl bg-black text-white hover:bg-stone-800 font-black uppercase tracking-wider cursor-pointer"
              >
                Save Entry
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
