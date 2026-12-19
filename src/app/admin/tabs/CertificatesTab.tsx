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
import {
  ADMIN_PALETTE_COLORS,
  BaseTabProps,
  ColorPickerField,
  INK_CARD_CLASS,
  INK_INPUT_CLASS,
  INK_BUTTON_PRIMARY,
  INK_BUTTON_SECONDARY,
} from "../shared";
import { TicketStudioPanel } from "../TicketStudioPanel";
import { Certificate, LaurelItem } from "@/data/portfolioData";
import { buildPhotoFallbackChain } from "@/lib/photoFraming";
import { hexToRgba, resolveTicketAccent } from "@/components/ui/ticket-plate";

function CertThumbnail({ imageUrl, title }: { imageUrl?: string; title: string }) {
  const candidates = React.useMemo(
    () => (imageUrl ? buildPhotoFallbackChain(imageUrl).slice(0, -1) : []),
    [imageUrl]
  );
  const [failedUrls, setFailedUrls] = useState<string[]>([]);

  const src = candidates.find((c) => !failedUrls.includes(c));
  if (!src) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center text-stone-400 font-mono text-xs gap-1">
        <Award className="w-6 h-6 stroke-1" />
        <span>No Image Attached</span>
      </div>
    );
  }

  return (
    <Image
      key={src}
      src={src}
      alt={title}
      fill
      unoptimized
      className="object-cover group-hover:scale-105 transition-transform duration-300"
      onError={() => {
        setFailedUrls((prev) => (prev.includes(src) ? prev : [...prev, src]));
      }}
    />
  );
}

export function CertificatesTab({
  portfolio,
  setPortfolio,
  saveInstantly,
}: BaseTabProps) {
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
    color: "",
  });
  const [certSkillInput, setCertSkillInput] = useState("");

  // Laurels Filter & Modal State
  const [laurelAdminFilter, setLaurelAdminFilter] = useState<string>("all");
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
    rank: "",
    link: "",
    color: "amber",
    isVisible: true,
  });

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
    void saveInstantly(updated, `Added "${val}" to Certificate Categories!`);
  };

  const handleRemoveCertCategory = (catToRemove: string) => {
    if (certCats.length <= 1) {
      alert("You need at least one category.");
      return;
    }
    const updatedCats = certCats.filter((c) => c !== catToRemove);
    const updated = { ...portfolio, certificateCategories: updatedCats };
    setPortfolio(updated);
    void saveInstantly(updated, `Removed "${catToRemove}" from Certificate Categories.`);
  };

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
      color: "",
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
    void saveInstantly(updated, editingCertId ? "Certificate updated!" : "New Certificate added!");
  };

  const handleDeleteCert = (id: string) => {
    if (!confirm("Are you sure you want to delete this certificate?")) return;
    const currentList = portfolio.certificates || [];
    const updatedList = currentList.filter((c) => c.id !== id);
    const updated = { ...portfolio, certificates: updatedList };
    setPortfolio(updated);
    void saveInstantly(updated, "Certificate deleted.");
  };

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
    void saveInstantly(updated, editingLaurelId ? "Honor/Laurel updated!" : "New Laurel added!");
  };

  const handleDeleteLaurel = (id: string) => {
    if (!confirm("Are you sure you want to delete this entry?")) return;
    const currentList = portfolio.laurelItems || [];
    const updatedList = currentList.filter((i) => i.id !== id);
    const updated = { ...portfolio, laurelItems: updatedList };
    setPortfolio(updated);
    void saveInstantly(updated, "Laurel entry deleted.");
  };

  const handleToggleLaurelVisibility = (id: string) => {
    const currentList = portfolio.laurelItems || [];
    const updatedList = currentList.map((i) =>
      i.id === id ? { ...i, isVisible: i.isVisible === false ? true : false } : i
    );
    const updated = { ...portfolio, laurelItems: updatedList };
    setPortfolio(updated);
    void saveInstantly(updated, "Visibility updated.");
  };

  return (
    <div className="space-y-6">
      {/* ── ACTIONS & SECTION TITLES ── */}
      <div className={`${INK_CARD_CLASS} space-y-4`}>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={openNewCertModal}
            className={INK_BUTTON_PRIMARY}
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Add Certificate</span>
          </button>
          <button
            type="button"
            onClick={openNewLaurelModal}
            className={INK_BUTTON_SECONDARY}
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Add Laurel</span>
          </button>
          <span className="ml-auto font-mono text-[10.5px] font-bold text-stone-500">
            Headings &amp; bookmarks are edited in <strong className="text-stone-800">Socius</strong>.
          </span>
        </div>
      </div>

      {/* ── TICKET STUDIO & LIVE PREVIEW (Admin Only) ── */}
      <TicketStudioPanel
        mode="certificates"
        portfolio={portfolio}
        setPortfolio={setPortfolio}
        saveInstantly={saveInstantly}
      />

      {/* ── DYNAMIC CERTIFICATE CATEGORIES BAR ── */}
      <div className={`${INK_CARD_CLASS} space-y-3`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-black uppercase tracking-wider text-stone-900">
              Certificate Categories ({certCats.length}):
            </span>
            <span className="text-[11px] text-stone-500 font-mono">
              (Synced with carousel filters on live site)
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
              className="px-3.5 py-1.5 text-xs rounded-full border-2 border-black font-mono focus:outline-none bg-[#faf7f0] focus:bg-white shadow-[1.5px_1.5px_0_#000]"
            />
            <button
              type="button"
              onClick={handleAddCertCategory}
              className="px-3.5 py-1.5 bg-emerald-300 hover:bg-emerald-400 text-black border-2 border-black shadow-[2px_2px_0_#000] text-xs font-mono font-black rounded-full cursor-pointer"
            >
              + Add
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {certCats.map((cat) => (
            <span
              key={cat}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-50 text-stone-900 border-[1.5px] border-black shadow-[1.5px_1.5px_0_#000]"
            >
              <span>{cat}</span>
              <button
                type="button"
                onClick={() => handleRemoveCertCategory(cat)}
                className="w-4 h-4 rounded-full hover:bg-rose-500 hover:text-white flex items-center justify-center text-stone-500 cursor-pointer"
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
            <Award className="w-4 h-4 text-emerald-600" />
            <span>Verified Credentials ({portfolio.certificates?.length || 0})</span>
          </h3>
        </div>

        {(portfolio.certificates || []).length === 0 ? (
          <div className={`${INK_CARD_CLASS} p-8 text-center border-dashed font-mono space-y-1.5`}>
            <p className="text-sm font-black text-stone-900">No certificates added yet</p>
            <p className="text-xs text-stone-600">Click &quot;Add Certificate&quot; above to showcase verified credentials.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {(portfolio.certificates || []).map((cert, cIdx) => {
              const sectionAccent = (
                portfolio.personal?.certificatesChapterColor ||
                "#10b981"
              ).trim();
              const cardColor = resolveTicketAccent(
                cert.category,
                cert.color,
                "paper",
                cIdx,
                sectionAccent
              );
              return (
              <div
                key={cert.id}
                className={`${INK_CARD_CLASS} flex flex-col justify-between space-y-4 group hover:-translate-y-0.5`}
                style={{ boxShadow: `5px 5px 0 ${cardColor}` }}
              >
                <div className="space-y-3">
                  {/* Top Bar with Category & Actions */}
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-black/10">
                    <span
                      className="font-mono text-[10px] font-black px-2.5 py-0.5 rounded-full border min-w-0 leading-snug"
                      style={{
                        backgroundColor: hexToRgba(cardColor, 0.16),
                        borderColor: cardColor,
                        color: cardColor,
                      }}
                    >
                      {cert.category}
                    </span>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => openEditCertModal(cert)}
                        className="p-1.5 rounded-xl bg-indigo-100 hover:bg-indigo-200 border border-slate-900 text-slate-900 cursor-pointer"
                        title="Edit Certificate"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteCert(cert.id)}
                        className="p-1.5 rounded-xl bg-rose-100 hover:bg-rose-300 border border-black text-black cursor-pointer"
                        title="Delete Certificate"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Image Preview with Google Drive Fallback */}
                  <div className="relative w-full h-36 rounded-2xl overflow-hidden bg-stone-100 border-[1.5px] border-black/20">
                    <CertThumbnail imageUrl={cert.imageUrl} title={cert.title} />
                  </div>

                  {/* Certificate Info */}
                  <div>
                    <h4 className="font-['Space_Grotesk'] font-black text-sm text-stone-900 line-clamp-2 leading-snug uppercase">
                      {cert.title}
                    </h4>
                    <p className="font-mono text-xs text-stone-600 mt-1 flex items-center justify-between">
                      <span className="font-bold">{cert.issuer}</span>
                      <span className="text-stone-500">{cert.issueDate}</span>
                    </p>
                  </div>

                  {cert.description && (
                    <p className="font-mono text-xs text-stone-600 line-clamp-2 leading-relaxed">
                      {cert.description}
                    </p>
                  )}

                  {cert.skillsLearned && cert.skillsLearned.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-1">
                      {cert.skillsLearned.slice(0, 4).map((s) => (
                        <span
                          key={s}
                          className="px-2 py-0.5 rounded-full bg-[#faf7f0] border border-black/20 font-mono text-[9.5px] font-bold text-stone-800"
                        >
                          {s}
                        </span>
                      ))}
                      {cert.skillsLearned.length > 4 && (
                        <span className="px-1.5 py-0.5 rounded-full bg-stone-100 text-[9.5px] font-mono text-stone-600">
                          +{cert.skillsLearned.length - 4}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Footer Link */}
                <div className="pt-2 border-t border-black/10 flex items-center justify-between font-mono text-[11px]">
                  <span className="text-stone-500 truncate max-w-[140px]">
                    ID: {cert.credentialId || "N/A"}
                  </span>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline flex items-center gap-1 font-bold"
                      style={{ color: cardColor }}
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
        )}
      </div>

      {/* ── LAURELS, AWARDS, PAPERS & BOOKS ── */}
      <div className={`${INK_CARD_CLASS} space-y-4`}>
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b-2 border-black/10">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-600" />
            <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-slate-900">
              {portfolio.personal?.laurelsTitle || "LAURELS"}, Research &amp; Custom Honors ({portfolio.laurelItems?.length || 0})
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Show/Hide Laurels Section Toggle */}
            <button
              type="button"
              onClick={() => {
                const updated = {
                  ...portfolio,
                  personal: {
                    ...portfolio.personal,
                    showLaurelsSection: portfolio.personal.showLaurelsSection === false ? true : false,
                  },
                };
                setPortfolio(updated);
                void saveInstantly(updated, "Laurels section visibility updated!");
              }}
              className={`px-3 py-1.5 rounded-full font-mono text-[10px] font-black uppercase border-2 border-black flex items-center gap-1 cursor-pointer ${
                portfolio.personal.showLaurelsSection !== false
                  ? "bg-emerald-300 text-black shadow-[2px_2px_0_#000]"
                  : "bg-stone-200 text-stone-700"
              }`}
            >
              {portfolio.personal.showLaurelsSection !== false ? (
                <>
                  <Eye className="w-3 h-3" />
                  <span>Laurels Visible</span>
                </>
              ) : (
                <>
                  <EyeOff className="w-3 h-3" />
                  <span>Laurels Hidden</span>
                </>
              )}
            </button>

            {/* Dynamic Filter Pills */}
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-full bg-[#faf7f0] border-2 border-black">
              {(() => {
                const baseFilters = [
                  { id: "all", label: "All" },
                  { id: "award", label: "Awards 🏆" },
                  { id: "paper", label: "Papers 📄" },
                  { id: "book", label: "Books 📚" },
                ];
                const extraTypes = Array.from(
                  new Set(
                    (portfolio.laurelItems || [])
                      .map((i) => (i.type || "").toLowerCase().trim())
                      .filter((t) => t && !["award", "paper", "book"].includes(t))
                  )
                ).map((t) => ({ id: t, label: t.charAt(0).toUpperCase() + t.slice(1) }));

                return [...baseFilters, ...extraTypes].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setLaurelAdminFilter(f.id)}
                    className={`px-3 py-1 rounded-full font-mono text-[10.5px] font-bold transition-all cursor-pointer ${
                      laurelAdminFilter === f.id
                        ? "bg-emerald-500 text-white border border-slate-900 font-black"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {f.label}
                  </button>
                ));
              })()}
            </div>
          </div>
        </div>

        <div className="px-3.5 py-2 rounded-xl border border-dashed border-black/15 dark:border-white/15 bg-slate-50/70 dark:bg-white/[0.03] font-mono text-[10.5px] text-stone-600 dark:text-stone-400">
          Edit the <span className="font-bold text-slate-900 dark:text-white">Laurels heading, bracket tag &amp; subheading</span> inside the{" "}
          <span className="font-bold text-emerald-700 dark:text-emerald-400">Socius</span> tab (Chapter 03).
        </div>

        {(portfolio.laurelItems || []).length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-[#faf7f0] border-2 border-dashed border-black/25 font-mono space-y-1">
            <p className="text-sm font-black text-stone-800">No laurels or publications yet</p>
            <p className="text-xs text-stone-500">Click &quot;Add Laurel&quot; above to showcase hackathon awards, papers, or books.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {(portfolio.laurelItems || [])
              .filter((item) => laurelAdminFilter === "all" || item.type === laurelAdminFilter)
              .map((item) => {
                const isVis = item.isVisible !== false;
                return (
                  <div
                    key={item.id}
                    className={`p-5 rounded-2xl bg-white border-2 flex flex-col justify-between space-y-3 shadow-[3px_3px_0_#000] transition-all ${
                      isVis ? "border-black" : "border-dashed border-stone-400 opacity-65 bg-stone-50"
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between pb-2 border-b border-black/10">
                        <span className="font-mono text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border border-slate-900 bg-emerald-200 text-slate-900">
                          {item.type === "award" ? "🏆 Award" : item.type === "paper" ? "📄 Paper" : "📚 Book"}
                        </span>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleToggleLaurelVisibility(item.id)}
                            className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-900 text-slate-800 cursor-pointer"
                            title={isVis ? "Click to Hide" : "Click to Show"}
                          >
                            {isVis ? <Eye className="w-3.5 h-3.5 text-emerald-600" /> : <EyeOff className="w-3.5 h-3.5 text-slate-400" />}
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditLaurelModal(item)}
                            className="p-1.5 rounded-xl bg-indigo-100 hover:bg-indigo-200 border border-slate-900 text-slate-900 cursor-pointer"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteLaurel(item.id)}
                            className="p-1.5 rounded-xl bg-rose-100 hover:bg-rose-300 border border-black text-black cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono text-stone-500">
                        <span>{item.date}</span>
                        {item.badge && <span className="px-2 py-0.5 rounded-full bg-[#faf7f0] border border-black/20 text-stone-800 font-bold">{item.badge}</span>}
                        {item.roleOrAward && <span className="px-2 py-0.5 rounded-full bg-amber-50 border border-amber-300 text-amber-900 font-bold">{item.roleOrAward}</span>}
                        {item.rank && <span className="px-2 py-0.5 rounded-full bg-sky-50 border border-sky-300 text-sky-900 font-bold">#{item.rank}</span>}
                      </div>

                      <h4 className="font-['Space_Grotesk'] font-black text-sm text-stone-900 leading-snug uppercase">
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
                      <div className="pt-2 border-t border-black/10 font-mono text-xs">
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                          className="text-emerald-700 hover:underline flex items-center gap-1 font-bold text-[11px]"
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
        )}
      </div>

      {/* ── CERTIFICATE ADD/EDIT MODAL ── */}
      {isCertModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-2xl bg-[#fffdf8] rounded-3xl border-2 border-black shadow-[8px_8px_0_#000] p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b-2 border-black/10">
              <h3 className="font-['Space_Grotesk'] text-lg font-black uppercase text-stone-900">
                {editingCertId ? "Edit Certificate" : "Add New Certificate"}
              </h3>
              <button
                type="button"
                onClick={() => setIsCertModalOpen(false)}
                className="w-8 h-8 rounded-full bg-rose-100 hover:bg-rose-300 border border-black flex items-center justify-center text-black cursor-pointer"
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
                  className={INK_INPUT_CLASS}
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
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Issue Date:</label>
                  <input
                    type="text"
                    value={certForm.issueDate}
                    onChange={(e) => setCertForm({ ...certForm, issueDate: e.target.value })}
                    placeholder="e.g. Nov 2024"
                    className={INK_INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Category:</label>
                  <select
                    value={certForm.category}
                    onChange={(e) => setCertForm({ ...certForm, category: e.target.value })}
                    className={INK_INPUT_CLASS}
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
                    value={certForm.credentialId || ""}
                    onChange={(e) => setCertForm({ ...certForm, credentialId: e.target.value })}
                    placeholder="e.g. DL-2024-94812"
                    className={INK_INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-800 font-bold mb-1">
                  Certificate Image URL (Google Drive link or direct URL):
                </label>
                <input
                  type="text"
                  value={certForm.imageUrl || ""}
                  onChange={(e) => setCertForm({ ...certForm, imageUrl: e.target.value })}
                  placeholder="https://drive.google.com/file/d/... or https://..."
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block text-stone-800 font-bold mb-1">
                  Public Credential / Verification URL:
                </label>
                <input
                  type="text"
                  value={certForm.credentialUrl || ""}
                  onChange={(e) => setCertForm({ ...certForm, credentialUrl: e.target.value })}
                  placeholder="https://coursera.org/verify/..."
                  className={INK_INPUT_CLASS}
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
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block text-stone-800 font-bold mb-1">Description:</label>
                <textarea
                  rows={3}
                  value={certForm.description}
                  onChange={(e) => setCertForm({ ...certForm, description: e.target.value })}
                  placeholder="Overview of syllabus, theoretical rigorousness, and capstone project completed."
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50/90 dark:bg-white/[0.04] border border-black/15 dark:border-white/15 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-stone-800 dark:text-slate-100 font-bold text-xs">
                    Certificate Card Color:
                  </label>
                  {certForm.color ? (
                    <button
                      type="button"
                      onClick={() => setCertForm({ ...certForm, color: "" })}
                      className="font-mono text-[10px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                    >
                      Reset to Section Default
                    </button>
                  ) : (
                    <span className="font-mono text-[9.5px] uppercase text-stone-500">
                      Using Section Accent
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {ADMIN_PALETTE_COLORS.map((col) => {
                    const isSelected =
                      (certForm.color || "").toLowerCase().trim() === col.id ||
                      (certForm.color || "").toLowerCase().trim() === col.hex.toLowerCase();
                    return (
                      <button
                        key={col.id}
                        type="button"
                        onClick={() => setCertForm({ ...certForm, color: col.hex })}
                        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-mono font-bold border-2 transition-all cursor-pointer ${
                          isSelected
                            ? "bg-indigo-600 text-white border-indigo-600 shadow-xs scale-105"
                            : "bg-white dark:bg-white/[0.06] text-stone-800 dark:text-stone-200 border-black/20 dark:border-white/20 hover:border-indigo-400"
                        }`}
                      >
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: col.hex }} />
                        <span>{col.name}</span>
                      </button>
                    );
                  })}
                </div>

                <ColorPickerField
                  label="Custom Color (Optional)"
                  value={
                    certForm.color ||
                    portfolio.personal?.certificatesChapterColor ||
                    "#10b981"
                  }
                  onChange={(hex) => setCertForm({ ...certForm, color: hex })}
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t-2 border-black/10 font-mono text-xs">
              <button
                type="button"
                onClick={() => setIsCertModalOpen(false)}
                className={INK_BUTTON_SECONDARY}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveCert}
                className={INK_BUTTON_PRIMARY}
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
          <div className="relative w-full max-w-xl bg-[#fffdf8] rounded-3xl border-2 border-black shadow-[8px_8px_0_#000] p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b-2 border-black/10">
              <h3 className="font-['Space_Grotesk'] text-lg font-black uppercase text-stone-900">
                {editingLaurelId ? "Edit Honor / Laurel" : "Add Honor / Laurel"}
              </h3>
              <button
                type="button"
                onClick={() => setIsLaurelModalOpen(false)}
                className="w-8 h-8 rounded-full bg-rose-100 hover:bg-rose-300 border border-black flex items-center justify-center text-black cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Type / Category:</label>
                  <select
                    value={
                      ["award", "paper", "book", "hackathon", "patent", "fellowship", "talk", "article"].includes(
                        (laurelForm.type || "").toLowerCase().trim()
                      )
                        ? (laurelForm.type || "").toLowerCase().trim()
                        : "__custom__"
                    }
                    onChange={(e) => {
                      const val = e.target.value;
                      setLaurelForm({
                        ...laurelForm,
                        type: val === "__custom__" ? "" : val,
                      });
                    }}
                    className={INK_INPUT_CLASS}
                  >
                    <option value="award">🏆 Award / Distinction</option>
                    <option value="paper">📄 Research Paper</option>
                    <option value="book">📚 Published Book / Chapter</option>
                    <option value="hackathon">🚀 Hackathon Win</option>
                    <option value="patent">💡 Patent &amp; IP</option>
                    <option value="fellowship">🎖️ Fellowship / Grant</option>
                    <option value="talk">🎙️ Keynote / Talk</option>
                    <option value="article">📰 Article / Press</option>
                    <option value="__custom__">✦ Custom Type...</option>
                  </select>
                  {!["award", "paper", "book", "hackathon", "patent", "fellowship", "talk", "article"].includes(
                    (laurelForm.type || "").toLowerCase().trim()
                  ) && (
                    <input
                      type="text"
                      value={laurelForm.type}
                      onChange={(e) => setLaurelForm({ ...laurelForm, type: e.target.value })}
                      placeholder="Custom category (e.g. Grant)"
                      className={`${INK_INPUT_CLASS} mt-1.5`}
                    />
                  )}
                </div>

                <div>
                  <label className="block text-stone-800 font-bold mb-1">Date / Year:</label>
                  <input
                    type="text"
                    value={laurelForm.date}
                    onChange={(e) => setLaurelForm({ ...laurelForm, date: e.target.value })}
                    placeholder="e.g. 2024"
                    className={INK_INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="block text-stone-800 font-bold mb-1">Badge Tag:</label>
                  <input
                    type="text"
                    value={laurelForm.badge || ""}
                    onChange={(e) => setLaurelForm({ ...laurelForm, badge: e.target.value })}
                    placeholder="National / IEEE"
                    className={INK_INPUT_CLASS}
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
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Issuer / Publisher:</label>
                  <input
                    type="text"
                    value={laurelForm.issuerOrPublisher}
                    onChange={(e) => setLaurelForm({ ...laurelForm, issuerOrPublisher: e.target.value })}
                    placeholder="e.g. IIT Madras / IEEE"
                    className={INK_INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="block text-stone-800 font-bold mb-1">Position / Award (Podium):</label>
                  <input
                    type="text"
                    value={laurelForm.roleOrAward || ""}
                    onChange={(e) => setLaurelForm({ ...laurelForm, roleOrAward: e.target.value })}
                    placeholder="e.g. 1st Position / Winner / First Author"
                    className={INK_INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Rank / AIR (Separate from 1st/2nd/3rd):</label>
                  <input
                    type="text"
                    value={laurelForm.rank || ""}
                    onChange={(e) => setLaurelForm({ ...laurelForm, rank: e.target.value })}
                    placeholder="e.g. AIR 12 / Rank #4 / Top 1%"
                    className={INK_INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="block text-stone-800 font-bold mb-1">Link URL (Optional):</label>
                  <input
                    type="text"
                    value={laurelForm.link || ""}
                    onChange={(e) => setLaurelForm({ ...laurelForm, link: e.target.value })}
                    placeholder="https://..."
                    className={INK_INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-800 font-bold mb-1">Accent Color:</label>
                <div className="flex flex-wrap gap-1.5">
                  {ADMIN_PALETTE_COLORS.slice(0, 6).map((col) => (
                    <button
                      key={col.id}
                      type="button"
                      onClick={() => setLaurelForm({ ...laurelForm, color: col.id })}
                      className={`px-2.5 py-1 rounded-full border font-mono text-[10px] font-bold flex items-center gap-1 cursor-pointer ${
                        (laurelForm.color || "amber") === col.id
                          ? "bg-indigo-600 text-white border-indigo-600"
                          : "bg-white dark:bg-white/[0.06] text-stone-800 dark:text-stone-200 border-black/20 dark:border-white/20"
                      }`}
                    >
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: col.hex }} />
                      <span>{col.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-stone-800 font-bold mb-1">Description:</label>
                <textarea
                  rows={2}
                  value={laurelForm.description || ""}
                  onChange={(e) => setLaurelForm({ ...laurelForm, description: e.target.value })}
                  placeholder="Brief note on recognition or scope"
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t-2 border-black/10 font-mono text-xs">
              <button
                type="button"
                onClick={() => setIsLaurelModalOpen(false)}
                className={INK_BUTTON_SECONDARY}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveLaurel}
                className={INK_BUTTON_PRIMARY}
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
