"use client";

import React, { useMemo, useRef, useState } from "react";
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
  Search,
  Copy,
  ArrowLeft,
  ArrowRight,
  Upload,
  Sun,
  Moon,
  LayoutGrid,
  Ticket,
} from "lucide-react";
import {
  ADMIN_PALETTE_COLORS,
  BaseTabProps,
  AdminSectionBanner,
  ColorPickerField,
  INK_CARD_CLASS,
  INK_INPUT_CLASS,
  INK_BUTTON_PRIMARY,
  INK_BUTTON_SECONDARY,
} from "../shared";
import { TicketStudioPanel } from "../TicketStudioPanel";
import { Certificate, LaurelItem } from "@/data/portfolioData";
import { CertificateTicketCard } from "@/components/CertificateTicketCard";
import { LaurelHonorCard } from "@/components/LaurelHonorCard";
import { buildPhotoFallbackChain } from "@/lib/photoFraming";
import { compressImageFile } from "@/lib/imageCompressor";
import { hexToRgba, resolveTicketAccent, useEffectiveStock } from "@/components/ui/ticket-plate";

function CertThumbnail({ imageUrl, title }: { imageUrl?: string; title: string }) {
  const candidates = React.useMemo(
    () => (imageUrl ? buildPhotoFallbackChain(imageUrl).slice(0, -1) : []),
    [imageUrl]
  );
  const [failedUrls, setFailedUrls] = useState<string[]>([]);

  const src = candidates.find((c) => !failedUrls.includes(c));
  if (!src) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center text-[var(--muted-foreground)] font-mono text-xs gap-1">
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

const KNOWN_LAUREL_TYPES = [
  "award",
  "paper",
  "book",
  "hackathon",
  "patent",
  "fellowship",
  "talk",
  "article",
];

export function CertificatesTab({
  portfolio,
  setPortfolio,
  saveInstantly,
}: BaseTabProps) {
  const [newCertCatInput, setNewCertCatInput] = useState("");
  const [certSearch, setCertSearch] = useState("");
  const [certFilterCat, setCertFilterCat] = useState("All");
  const [isUploadingCertImg, setIsUploadingCertImg] = useState(false);
  const certImgInputRef = useRef<HTMLInputElement>(null);

  // Certificate Modal State
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);
  const [editingCertId, setEditingCertId] = useState<string | null>(null);
  const [customCertCat, setCustomCertCat] = useState("");
  const [certPreviewDark, setCertPreviewDark] = useState(false);
  const [certPreviewLayout, setCertPreviewLayout] = useState<"featured" | "grid">("featured");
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
    verificationSource: "",
    color: "",
    isVisible: true,
  });
  const [certSkillInput, setCertSkillInput] = useState("");

  // Laurels Filter & Modal State
  const [laurelAdminFilter, setLaurelAdminFilter] = useState<string>("all");
  const [isLaurelModalOpen, setIsLaurelModalOpen] = useState(false);
  const [editingLaurelId, setEditingLaurelId] = useState<string | null>(null);
  const [laurelPreviewDark, setLaurelPreviewDark] = useState(false);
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
    imageUrl: "",
    color: "amber",
    isVisible: true,
  });

  const effectiveCertModalVariant = useEffectiveStock("auto", certPreviewDark);
  const sectionAccent = (portfolio.personal?.certificatesChapterColor || "#10b981").trim();

  const allCerts = useMemo(() => portfolio.certificates || [], [portfolio.certificates]);
  const allLaurels = useMemo(() => portfolio.laurelItems || [], [portfolio.laurelItems]);
  const visibleCertCount = allCerts.filter((c) => c.isVisible !== false).length;
  const visibleLaurelCount = allLaurels.filter((l) => l.isVisible !== false).length;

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

  const filteredCerts = useMemo(() => {
    const q = certSearch.trim().toLowerCase();
    return allCerts
      .map((cert, realIdx) => ({ cert, realIdx }))
      .filter(({ cert }) => {
        if (certFilterCat !== "All" && cert.category !== certFilterCat) return false;
        if (!q) return true;
        return (
          cert.title.toLowerCase().includes(q) ||
          (cert.issuer || "").toLowerCase().includes(q) ||
          (cert.category || "").toLowerCase().includes(q) ||
          (cert.credentialId || "").toLowerCase().includes(q) ||
          (cert.skillsLearned || []).some((s) => s.toLowerCase().includes(q))
        );
      });
  }, [allCerts, certFilterCat, certSearch]);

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
    if (certFilterCat === catToRemove) setCertFilterCat("All");
    void saveInstantly(updated, `Removed "${catToRemove}" from Certificate Categories.`);
  };

  const openNewCertModal = () => {
    setEditingCertId(null);
    setCustomCertCat("");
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
      verificationSource: "",
      color: "",
      isVisible: true,
    });
    setCertSkillInput("");
    setIsCertModalOpen(true);
  };

  const openEditCertModal = (cert: Certificate) => {
    setEditingCertId(cert.id);
    setCustomCertCat(certCats.includes(cert.category) ? "" : cert.category || "");
    setCertForm({ ...cert, isVisible: cert.isVisible !== false });
    setCertSkillInput((cert.skillsLearned || []).join(", "));
    setIsCertModalOpen(true);
  };

  const handleUploadCertImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingCertImg(true);
    try {
      const dataUrl = await compressImageFile(file, 1080, 0.78);
      setCertForm((prev) => ({ ...prev, imageUrl: dataUrl }));
    } catch {
      alert("Failed to compress certificate image.");
    } finally {
      e.target.value = "";
      setIsUploadingCertImg(false);
    }
  };

  const handleSaveCert = () => {
    if (!certForm.title.trim()) {
      alert("Certificate title is required.");
      return;
    }

    const effectiveCategory = customCertCat.trim() || certForm.category || certCats[0] || "Professional";
    const finalCert: Certificate = {
      ...certForm,
      title: certForm.title.trim(),
      category: effectiveCategory,
      isVisible: certForm.isVisible !== false,
    };

    const updatedList = editingCertId
      ? allCerts.map((c) => (c.id === editingCertId ? finalCert : c))
      : [finalCert, ...allCerts];

    const updatedCats = certCats.includes(effectiveCategory)
      ? certCats
      : [...certCats, effectiveCategory];

    const updated = { ...portfolio, certificateCategories: updatedCats, certificates: updatedList };
    setPortfolio(updated);
    setIsCertModalOpen(false);
    void saveInstantly(updated, editingCertId ? "Certificate updated!" : "New Certificate added!");
  };

  const handleDeleteCert = (id: string) => {
    if (!confirm("Are you sure you want to delete this certificate?")) return;
    const updated = { ...portfolio, certificates: allCerts.filter((c) => c.id !== id) };
    setPortfolio(updated);
    void saveInstantly(updated, "Certificate deleted.");
  };

  const handleToggleCertVisibility = (id: string) => {
    const updatedList = allCerts.map((c) =>
      c.id === id ? { ...c, isVisible: c.isVisible === false ? true : false } : c
    );
    const updated = { ...portfolio, certificates: updatedList };
    setPortfolio(updated);
    void saveInstantly(updated, "Certificate visibility updated!");
  };

  const handleDuplicateCert = (cert: Certificate) => {
    const clone: Certificate = {
      ...cert,
      id: `cert-${Date.now()}`,
      title: `${cert.title} (Copy)`,
      isVisible: false,
    };
    const updated = { ...portfolio, certificates: [clone, ...allCerts] };
    setPortfolio(updated);
    void saveInstantly(updated, `Duplicated "${cert.title}" as hidden draft.`);
  };

  const handleMoveCert = (realIdx: number, dir: -1 | 1) => {
    const targetIdx = realIdx + dir;
    if (targetIdx < 0 || targetIdx >= allCerts.length) return;
    const next = [...allCerts];
    const [moved] = next.splice(realIdx, 1);
    next.splice(targetIdx, 0, moved);
    const updated = { ...portfolio, certificates: next };
    setPortfolio(updated);
    void saveInstantly(updated, "Reordered certificates.");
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
      rank: "",
      link: "",
      imageUrl: "",
      color: "amber",
      isVisible: true,
    });
    setIsLaurelModalOpen(true);
  };

  const openEditLaurelModal = (item: LaurelItem) => {
    setEditingLaurelId(item.id);
    setLaurelForm({ ...item, isVisible: item.isVisible !== false });
    setIsLaurelModalOpen(true);
  };

  const handleSaveLaurel = () => {
    if (!laurelForm.title.trim()) {
      alert("Title is required.");
      return;
    }
    const finalLaurel: LaurelItem = {
      ...laurelForm,
      title: laurelForm.title.trim(),
      isVisible: laurelForm.isVisible !== false,
    };
    const updatedList = editingLaurelId
      ? allLaurels.map((i) => (i.id === editingLaurelId ? finalLaurel : i))
      : [finalLaurel, ...allLaurels];

    const updated = { ...portfolio, laurelItems: updatedList };
    setPortfolio(updated);
    setIsLaurelModalOpen(false);
    void saveInstantly(updated, editingLaurelId ? "Honor/Laurel updated!" : "New Laurel added!");
  };

  const handleDeleteLaurel = (id: string) => {
    if (!confirm("Are you sure you want to delete this entry?")) return;
    const updated = { ...portfolio, laurelItems: allLaurels.filter((i) => i.id !== id) };
    setPortfolio(updated);
    void saveInstantly(updated, "Laurel entry deleted.");
  };

  const handleToggleLaurelVisibility = (id: string) => {
    const updatedList = allLaurels.map((i) =>
      i.id === id ? { ...i, isVisible: i.isVisible === false ? true : false } : i
    );
    const updated = { ...portfolio, laurelItems: updatedList };
    setPortfolio(updated);
    void saveInstantly(updated, "Visibility updated.");
  };

  const handleDuplicateLaurel = (item: LaurelItem) => {
    const clone: LaurelItem = {
      ...item,
      id: `laurel-${Date.now()}`,
      title: `${item.title} (Copy)`,
      isVisible: false,
    };
    const updated = { ...portfolio, laurelItems: [clone, ...allLaurels] };
    setPortfolio(updated);
    void saveInstantly(updated, `Duplicated "${item.title}" as hidden draft.`);
  };

  const handleMoveLaurel = (realIdx: number, dir: -1 | 1) => {
    const targetIdx = realIdx + dir;
    if (targetIdx < 0 || targetIdx >= allLaurels.length) return;
    const next = [...allLaurels];
    const [moved] = next.splice(realIdx, 1);
    next.splice(targetIdx, 0, moved);
    const updated = { ...portfolio, laurelItems: next };
    setPortfolio(updated);
    void saveInstantly(updated, "Reordered laurels.");
  };

  const liveModalCert: Certificate = {
    ...certForm,
    title: certForm.title.trim() || "Untitled Certificate",
    issuer: certForm.issuer.trim() || "Issuing Organization",
    category: customCertCat.trim() || certForm.category || "Professional",
  };

  const liveModalLaurel: LaurelItem = {
    ...laurelForm,
    title: laurelForm.title.trim() || "Untitled Honor / Award",
    issuerOrPublisher: laurelForm.issuerOrPublisher.trim() || "Issuer / Publisher",
    date: laurelForm.date.trim() || "2026",
  };

  const filteredLaurels = allLaurels
    .map((item, realIdx) => ({ item, realIdx }))
    .filter(({ item }) => laurelAdminFilter === "all" || item.type === laurelAdminFilter);

  return (
    <div className="space-y-6">
      <AdminSectionBanner
        chapter="CH. 03"
        title="Certificates & Laurels"
        subtitle="Manage verified certificates, uploaded images, honors & laurels, and ticket vault layouts."
        accentHex="#fb923c"
        icon={<Award className="w-5 h-5" />}
      >
        <span className="px-2.5 py-1 rounded-lg bg-[#10b981]/14 border border-[#10b981]/40 font-mono text-[10px] font-black text-[#047857] dark:text-[#6ee7b7]">
          {visibleCertCount}/{allCerts.length} Certs
        </span>
        <span className="px-2.5 py-1 rounded-lg bg-[#fb923c]/16 border border-[#fb923c]/40 font-mono text-[10px] font-black text-[#c2410c] dark:text-[#fdba74]">
          {visibleLaurelCount}/{allLaurels.length} Laurels
        </span>
        <button type="button" onClick={openNewCertModal} className={INK_BUTTON_PRIMARY}>
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Add Cert</span>
        </button>
        <button type="button" onClick={openNewLaurelModal} className={INK_BUTTON_SECONDARY}>
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Add Laurel</span>
        </button>
      </AdminSectionBanner>

      {/* ── TICKET STUDIO (Layout + Inline Headings/Subtitles/Colors + Real Item Preview) ── */}
      <TicketStudioPanel
        mode="certificates"
        portfolio={portfolio}
        setPortfolio={setPortfolio}
        saveInstantly={saveInstantly}
      />

      {/* ── DYNAMIC CERTIFICATE CATEGORIES & SEARCH BAR ── */}
      <div className={`${INK_CARD_CLASS} space-y-3`}>
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-black uppercase tracking-wider text-[var(--foreground)]">
              Certificate Categories ({certCats.length})
            </span>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[var(--muted-foreground)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={certSearch}
                onChange={(e) => setCertSearch(e.target.value)}
                placeholder="Search certificates..."
                className="pl-8 pr-3 py-1.5 text-xs rounded-full border border-[var(--divider)] font-mono focus:outline-none focus:border-emerald-500 bg-[var(--background)] text-[var(--foreground)] w-44"
              />
            </div>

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
              className="px-3.5 py-1.5 text-xs rounded-full border-2 border-[var(--border)] font-mono focus:outline-none bg-[var(--surface)] text-[var(--foreground)] w-36"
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
          <button
            type="button"
            onClick={() => setCertFilterCat("All")}
            className={`px-3 py-1 rounded-full text-xs font-mono font-bold border-[1.5px] cursor-pointer transition-colors ${
              certFilterCat === "All"
                ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white"
                : "bg-[var(--background)] text-[var(--foreground)] border-[var(--divider)]"
            }`}
          >
            All ({allCerts.length})
          </button>
          {certCats.map((cat) => {
            const count = allCerts.filter((c) => c.category === cat).length;
            const active = certFilterCat === cat;
            return (
              <span
                key={cat}
                className={`inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-full text-xs font-mono font-bold border-[1.5px] transition-colors ${
                  active
                    ? "bg-emerald-600 text-white border-emerald-700"
                    : "bg-emerald-50/80 dark:bg-emerald-500/15 text-[var(--foreground)] border-black/25 dark:border-emerald-400/35"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setCertFilterCat(active ? "All" : cat)}
                  className="cursor-pointer"
                >
                  {cat} ({count})
                </button>
                <button
                  type="button"
                  onClick={() => handleRemoveCertCategory(cat)}
                  className="w-4 h-4 rounded-full hover:bg-rose-500 hover:text-white flex items-center justify-center opacity-70 hover:opacity-100 cursor-pointer"
                  title={`Remove category "${cat}"`}
                >
                  &times;
                </button>
              </span>
            );
          })}
        </div>
      </div>

      {/* ── VERIFIED CREDENTIALS LIST ── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-mono text-xs font-black uppercase text-[var(--foreground)] tracking-wider flex items-center gap-2">
            <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Verified Credentials ({filteredCerts.length})</span>
          </h3>
        </div>

        {filteredCerts.length === 0 ? (
          <div className={`${INK_CARD_CLASS} p-8 text-center border-dashed font-mono space-y-1.5`}>
            <p className="text-sm font-black text-[var(--foreground)]">
              {allCerts.length === 0 ? "No certificates added yet" : "No certificates match your filter"}
            </p>
            <p className="text-xs text-[var(--muted-foreground)]">
              {allCerts.length === 0
                ? 'Click "Add Certificate" above to showcase verified credentials.'
                : "Try clearing the search query or picking All categories."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCerts.map(({ cert, realIdx }) => {
              const cardColor = resolveTicketAccent(cert.category, cert.color, "paper", realIdx, sectionAccent);
              const isVis = cert.isVisible !== false;
              return (
                <div
                  key={cert.id}
                  className={`${INK_CARD_CLASS} flex flex-col justify-between space-y-3.5 group hover:-translate-y-0.5 ${
                    !isVis ? "opacity-70 border-dashed" : ""
                  }`}
                  style={{ boxShadow: `5px 5px 0 ${cardColor}` }}
                >
                  <div className="space-y-3">
                    {/* Top Bar with Category & Reorder */}
                    <div className="flex items-start justify-between gap-2 pb-2 border-b border-[var(--divider)]">
                      <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                        <span className="font-mono text-[9.5px] font-black opacity-55">
                          #{String(realIdx + 1).padStart(2, "0")}
                        </span>
                        <span
                          className="font-mono text-[10px] font-black px-2 py-0.5 rounded-full border min-w-0 leading-snug"
                          style={{
                            backgroundColor: hexToRgba(cardColor, 0.16),
                            borderColor: cardColor,
                            color: cardColor,
                          }}
                        >
                          {cert.category}
                        </span>
                        {!isVis && (
                          <span className="px-2 py-0.5 rounded-full bg-rose-200 border border-black text-black font-mono text-[9px] font-black uppercase">
                            Hidden
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleMoveCert(realIdx, -1)}
                          disabled={realIdx === 0}
                          className="p-1 rounded-lg border border-[var(--divider)] hover:bg-[var(--background)] disabled:opacity-25 cursor-pointer disabled:cursor-not-allowed"
                          title="Move earlier"
                        >
                          <ArrowLeft className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveCert(realIdx, 1)}
                          disabled={realIdx === allCerts.length - 1}
                          className="p-1 rounded-lg border border-[var(--divider)] hover:bg-[var(--background)] disabled:opacity-25 cursor-pointer disabled:cursor-not-allowed"
                          title="Move later"
                        >
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    {/* Image Preview */}
                    <div className="relative w-full h-36 rounded-2xl overflow-hidden bg-[var(--background)] border-[1.5px] border-[var(--divider)]">
                      <CertThumbnail imageUrl={cert.imageUrl} title={cert.title} />
                    </div>

                    {/* Certificate Info */}
                    <div>
                      <h4 className="font-['Space_Grotesk'] font-black text-sm text-[var(--foreground)] line-clamp-2 leading-snug uppercase">
                        {cert.title}
                      </h4>
                      <p className="font-mono text-xs text-[var(--muted-foreground)] mt-1 flex items-center justify-between gap-2">
                        <span className="font-bold truncate">{cert.issuer}</span>
                        <span className="shrink-0">{cert.issueDate}</span>
                      </p>
                    </div>

                    {cert.description && (
                      <p className="font-mono text-xs text-[var(--muted-foreground)] line-clamp-2 leading-relaxed">
                        {cert.description}
                      </p>
                    )}

                    {cert.skillsLearned && cert.skillsLearned.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-0.5">
                        {cert.skillsLearned.slice(0, 4).map((s) => (
                          <span
                            key={s}
                            className="px-2 py-0.5 rounded-full bg-[var(--background)] border border-[var(--divider)] font-mono text-[9.5px] font-bold text-[var(--foreground)]"
                          >
                            {s}
                          </span>
                        ))}
                        {cert.skillsLearned.length > 4 && (
                          <span className="px-1.5 py-0.5 rounded-full bg-[var(--background)] text-[9.5px] font-mono text-[var(--muted-foreground)]">
                            +{cert.skillsLearned.length - 4}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Footer Actions & Link */}
                  <div className="pt-2.5 border-t border-[var(--divider)] space-y-2">
                    <div className="flex items-center justify-between font-mono text-[10.5px]">
                      <span className="text-[var(--muted-foreground)] truncate max-w-[160px]">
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

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditCertModal(cert)}
                        className="flex-1 px-2.5 py-1.5 rounded-xl bg-indigo-100 hover:bg-indigo-200 border border-slate-900 text-slate-900 font-mono text-[10.5px] font-black inline-flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        <span>Edit &amp; Preview</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleCertVisibility(cert.id)}
                        className={`p-1.5 rounded-xl border border-black cursor-pointer ${
                          isVis ? "bg-emerald-100 hover:bg-emerald-200 text-black" : "bg-rose-100 hover:bg-rose-200 text-black"
                        }`}
                        title={isVis ? "Hide from site" : "Show on site"}
                      >
                        {isVis ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDuplicateCert(cert)}
                        className="p-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 border border-black text-black cursor-pointer"
                        title="Duplicate as draft"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteCert(cert.id)}
                        className="p-1.5 rounded-xl bg-rose-100 hover:bg-rose-300 border border-black text-black cursor-pointer"
                        title="Delete certificate"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── LAURELS, AWARDS, PAPERS & BOOKS ── */}
      <div className={`${INK_CARD_CLASS} space-y-4`}>
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b-2 border-[var(--divider)]">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-[var(--foreground)]">
              {portfolio.personal?.laurelsTitle || "LAURELS"} &amp; Honors ({allLaurels.length})
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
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
                  <span>Visible</span>
                </>
              ) : (
                <>
                  <EyeOff className="w-3 h-3" />
                  <span>Hidden</span>
                </>
              )}
            </button>

            <div className="flex flex-wrap items-center gap-1 p-1 rounded-full bg-[var(--background)] border border-[var(--divider)]">
              {(() => {
                const baseFilters = [
                  { id: "all", label: "All" },
                  { id: "award", label: "Awards" },
                  { id: "paper", label: "Papers" },
                  { id: "book", label: "Books" },
                ];
                const extraTypes = Array.from(
                  new Set(
                    allLaurels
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
                        ? "bg-emerald-600 text-white font-black"
                        : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {f.label}
                  </button>
                ));
              })()}
            </div>
          </div>
        </div>

        {filteredLaurels.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-[var(--background)] border-2 border-dashed border-[var(--divider)] font-mono space-y-1">
            <p className="text-sm font-black text-[var(--foreground)]">No laurels or publications yet</p>
            <p className="text-xs text-[var(--muted-foreground)]">Click &quot;Add Laurel&quot; above to showcase hackathon awards, papers, or books.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredLaurels.map(({ item, realIdx }) => {
              const isVis = item.isVisible !== false;
              return (
                <div
                  key={item.id}
                  className={`p-4 rounded-2xl bg-[var(--surface)] border-2 flex flex-col justify-between space-y-3 shadow-[3px_3px_0_var(--border)] transition-all ${
                    isVis ? "border-[var(--border)]" : "border-dashed border-[var(--divider)] opacity-65"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--divider)]">
                      <span className="font-mono text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border border-slate-900 bg-emerald-200 text-slate-900">
                        {item.type}
                      </span>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleMoveLaurel(realIdx, -1)}
                          disabled={realIdx === 0}
                          className="p-1 rounded-lg border border-[var(--divider)] disabled:opacity-25 cursor-pointer disabled:cursor-not-allowed"
                          title="Move earlier"
                        >
                          <ArrowLeft className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveLaurel(realIdx, 1)}
                          disabled={realIdx === allLaurels.length - 1}
                          className="p-1 rounded-lg border border-[var(--divider)] disabled:opacity-25 cursor-pointer disabled:cursor-not-allowed"
                          title="Move later"
                        >
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono text-[var(--muted-foreground)]">
                      <span>{item.date}</span>
                      {item.badge && (
                        <span className="px-2 py-0.5 rounded-full bg-[var(--background)] border border-[var(--divider)] text-[var(--foreground)] font-bold">
                          {item.badge}
                        </span>
                      )}
                      {item.roleOrAward && (
                        <span className="px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-500/20 border border-amber-300 text-amber-900 dark:text-amber-200 font-bold">
                          {item.roleOrAward}
                        </span>
                      )}
                      {item.rank && (
                        <span className="px-2 py-0.5 rounded-full bg-sky-100 dark:bg-sky-500/20 border border-sky-300 text-sky-900 dark:text-sky-200 font-bold">
                          {item.rank}
                        </span>
                      )}
                    </div>

                    <h4 className="font-['Space_Grotesk'] font-black text-sm text-[var(--foreground)] leading-snug uppercase">
                      {item.title}
                    </h4>
                    <p className="font-mono text-xs text-[var(--muted-foreground)]">
                      {item.issuerOrPublisher}
                    </p>
                    {item.description && (
                      <p className="font-mono text-xs text-[var(--muted-foreground)] line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>

                  <div className="pt-2.5 border-t border-[var(--divider)] space-y-2">
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1 font-mono font-bold text-[10.5px]"
                      >
                        <span>View Publication / Award</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditLaurelModal(item)}
                        className="flex-1 px-2.5 py-1.5 rounded-xl bg-indigo-100 hover:bg-indigo-200 border border-slate-900 text-slate-900 font-mono text-[10.5px] font-black inline-flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        <span>Edit &amp; Preview</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleLaurelVisibility(item.id)}
                        className={`p-1.5 rounded-xl border border-black cursor-pointer ${
                          isVis ? "bg-emerald-100 hover:bg-emerald-200 text-black" : "bg-rose-100 hover:bg-rose-200 text-black"
                        }`}
                        title={isVis ? "Hide" : "Show"}
                      >
                        {isVis ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDuplicateLaurel(item)}
                        className="p-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 border border-black text-black cursor-pointer"
                        title="Duplicate as draft"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteLaurel(item.id)}
                        className="p-1.5 rounded-xl bg-rose-100 hover:bg-rose-300 border border-black text-black cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── SPLIT-PANE CERTIFICATE ADD/EDIT MODAL WITH LIVE PREVIEW ── */}
      {isCertModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-sm">
          <div className="relative w-full max-w-6xl bg-[var(--surface)] text-[var(--foreground)] rounded-3xl border-2 border-[var(--border)] shadow-[10px_10px_0_#000] dark:shadow-[8px_8px_0_rgba(16,185,129,0.5)] p-5 sm:p-7 space-y-5 max-h-[92vh] overflow-y-auto">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-[var(--divider)]">
              <div className="flex items-center gap-3 flex-wrap">
                <h3 className="font-['Space_Grotesk'] text-xl font-black uppercase">
                  {editingCertId ? "Edit Certificate" : "Add New Certificate"}
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setCertForm((prev) => ({
                      ...prev,
                      isVisible: prev.isVisible === false ? true : false,
                    }))
                  }
                  className="px-2.5 py-1 rounded-full border border-black font-mono text-[10px] font-black uppercase inline-flex items-center gap-1 cursor-pointer bg-emerald-200 text-black"
                >
                  {certForm.isVisible !== false ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                  <span>{certForm.isVisible !== false ? "Visible" : "Hidden Draft"}</span>
                </button>
              </div>
              <button
                type="button"
                onClick={() => setIsCertModalOpen(false)}
                className="w-8 h-8 rounded-full bg-rose-100 hover:bg-rose-300 border border-black flex items-center justify-center text-black cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* LEFT: Editor */}
              <div className="lg:col-span-6 space-y-3 font-mono text-xs">
                <div>
                  <label className="block font-bold mb-1">Title *:</label>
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
                    <label className="block font-bold mb-1">Issuer / Institution:</label>
                    <input
                      type="text"
                      value={certForm.issuer}
                      onChange={(e) => setCertForm({ ...certForm, issuer: e.target.value })}
                      placeholder="e.g. DeepLearning.AI / Coursera"
                      className={INK_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">Issue Date:</label>
                    <input
                      type="text"
                      value={certForm.issueDate}
                      onChange={(e) => setCertForm({ ...certForm, issueDate: e.target.value })}
                      placeholder="e.g. Nov 2025"
                      className={INK_INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold mb-1">Category:</label>
                    <select
                      value={customCertCat ? "__custom__" : certForm.category}
                      onChange={(e) => {
                        if (e.target.value === "__custom__") {
                          setCustomCertCat("New Category");
                        } else {
                          setCustomCertCat("");
                          setCertForm({ ...certForm, category: e.target.value });
                        }
                      }}
                      className={INK_INPUT_CLASS}
                    >
                      {certCats.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                      <option value="__custom__">+ Custom Category...</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold mb-1">Credential ID:</label>
                    <input
                      type="text"
                      value={certForm.credentialId || ""}
                      onChange={(e) => setCertForm({ ...certForm, credentialId: e.target.value })}
                      placeholder="e.g. DL-2025-94812"
                      className={INK_INPUT_CLASS}
                    />
                  </div>
                </div>

                {customCertCat !== "" && (
                  <div>
                    <label className="block font-bold mb-1">Custom Category Name:</label>
                    <input
                      type="text"
                      value={customCertCat}
                      onChange={(e) => setCustomCertCat(e.target.value)}
                      placeholder="e.g. Cloud & MLOps"
                      className={INK_INPUT_CLASS}
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold mb-1">Verification Source:</label>
                    <input
                      type="text"
                      value={certForm.verificationSource || ""}
                      onChange={(e) => setCertForm({ ...certForm, verificationSource: e.target.value })}
                      placeholder="e.g. Coursera, NPTEL, IITM"
                      className={INK_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">Verification URL:</label>
                    <input
                      type="text"
                      value={certForm.credentialUrl || ""}
                      onChange={(e) => setCertForm({ ...certForm, credentialUrl: e.target.value })}
                      placeholder="https://coursera.org/verify/..."
                      className={INK_INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="font-bold">Certificate Image (URL or Upload):</label>
                    <input
                      type="file"
                      ref={certImgInputRef}
                      accept="image/*"
                      onChange={handleUploadCertImage}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => certImgInputRef.current?.click()}
                      disabled={isUploadingCertImg}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 hover:bg-emerald-200 border border-black text-black text-[10px] font-black cursor-pointer"
                    >
                      <Upload className="w-3 h-3" />
                      <span>{isUploadingCertImg ? "Uploading..." : "Upload Image"}</span>
                    </button>
                  </div>
                  <input
                    type="text"
                    value={certForm.imageUrl?.startsWith("data:") ? "" : certForm.imageUrl || ""}
                    onChange={(e) => setCertForm({ ...certForm, imageUrl: e.target.value })}
                    placeholder={
                      certForm.imageUrl?.startsWith("data:")
                        ? "Uploaded image active (paste URL to replace)"
                        : "https://drive.google.com/file/d/... or https://..."
                    }
                    className={INK_INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1">Skills Learned (Comma separated):</label>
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
                  <label className="block font-bold mb-1">Description:</label>
                  <textarea
                    rows={3}
                    value={certForm.description}
                    onChange={(e) => setCertForm({ ...certForm, description: e.target.value })}
                    placeholder="Overview of syllabus and capstone project completed."
                    className={INK_INPUT_CLASS}
                  />
                </div>

                <div className="p-3.5 rounded-2xl bg-[var(--background)] border border-[var(--divider)] space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <label className="font-bold text-xs">Certificate Card Color:</label>
                    {certForm.color && (
                      <button
                        type="button"
                        onClick={() => setCertForm({ ...certForm, color: "" })}
                        className="font-mono text-[10px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                      >
                        Reset to Section Default
                      </button>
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
                          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold border-2 transition-all cursor-pointer ${
                            isSelected
                              ? "bg-indigo-600 text-white border-indigo-600 scale-105"
                              : "bg-[var(--surface)] text-[var(--foreground)] border-[var(--divider)] hover:border-indigo-400"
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
                    value={certForm.color || sectionAccent}
                    onChange={(hex) => setCertForm({ ...certForm, color: hex })}
                  />
                </div>
              </div>

              {/* RIGHT: Live Certificate Ticket Preview */}
              <div className="lg:col-span-6 lg:sticky lg:top-2 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] font-black uppercase tracking-wider text-[var(--muted-foreground)] inline-flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Live Ticket Preview</span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    <div className="inline-flex rounded-full border border-[var(--divider)] bg-[var(--background)] p-0.5">
                      <button
                        type="button"
                        onClick={() => setCertPreviewLayout("featured")}
                        className={`px-2 py-0.5 rounded-full font-mono text-[9.5px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                          certPreviewLayout === "featured" ? "bg-emerald-600 text-white" : "text-[var(--muted-foreground)]"
                        }`}
                      >
                        <Ticket className="w-2.5 h-2.5" />
                        <span>Vault</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setCertPreviewLayout("grid")}
                        className={`px-2 py-0.5 rounded-full font-mono text-[9.5px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                          certPreviewLayout === "grid" ? "bg-emerald-600 text-white" : "text-[var(--muted-foreground)]"
                        }`}
                      >
                        <LayoutGrid className="w-2.5 h-2.5" />
                        <span>Grid</span>
                      </button>
                    </div>
                    <div className="inline-flex rounded-full border border-[var(--divider)] bg-[var(--background)] p-0.5">
                      <button
                        type="button"
                        onClick={() => setCertPreviewDark(false)}
                        className={`px-2 py-0.5 rounded-full font-mono text-[9.5px] font-bold cursor-pointer ${
                          !certPreviewDark ? "bg-emerald-600 text-white" : "text-[var(--muted-foreground)]"
                        }`}
                      >
                        <Sun className="w-2.5 h-2.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setCertPreviewDark(true)}
                        className={`px-2 py-0.5 rounded-full font-mono text-[9.5px] font-bold cursor-pointer ${
                          certPreviewDark ? "bg-emerald-600 text-white" : "text-[var(--muted-foreground)]"
                        }`}
                      >
                        <Moon className="w-2.5 h-2.5" />
                      </button>
                    </div>
                  </div>
                </div>

                <div
                  data-preview-canvas="true"
                  className={`rounded-2xl border-2 p-4 transition-colors ${
                    certPreviewDark
                      ? "bg-[#0D0E15] border-white/15 text-[#F5F5F4]"
                      : "bg-[#FAF8F3] border-black/20 text-[#171717]"
                  }`}
                >
                  <CertificateTicketCard
                    certificate={liveModalCert}
                    index={0}
                    total={Math.max(1, allCerts.length)}
                    variant={effectiveCertModalVariant}
                    layout={certPreviewLayout}
                    sectionAccent={sectionAccent}
                    showBarcode
                    showSplats={false}
                    tilt={2}
                    onInspect={() => {}}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t-2 border-[var(--divider)] font-mono text-xs">
              <button type="button" onClick={() => setIsCertModalOpen(false)} className={INK_BUTTON_SECONDARY}>
                Cancel
              </button>
              <button type="button" onClick={handleSaveCert} className={INK_BUTTON_PRIMARY}>
                {editingCertId ? "Update Certificate" : "Publish Certificate"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── SPLIT-PANE LAUREL ADD/EDIT MODAL WITH LIVE PREVIEW ── */}
      {isLaurelModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-sm">
          <div className="relative w-full max-w-5xl bg-[var(--surface)] text-[var(--foreground)] rounded-3xl border-2 border-[var(--border)] shadow-[10px_10px_0_#000] dark:shadow-[8px_8px_0_rgba(253,224,71,0.4)] p-5 sm:p-7 space-y-5 max-h-[92vh] overflow-y-auto">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-[var(--divider)]">
              <div className="flex items-center gap-3 flex-wrap">
                <h3 className="font-['Space_Grotesk'] text-xl font-black uppercase">
                  {editingLaurelId ? "Edit Honor / Laurel" : "Add Honor / Laurel"}
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setLaurelForm((prev) => ({
                      ...prev,
                      isVisible: prev.isVisible === false ? true : false,
                    }))
                  }
                  className="px-2.5 py-1 rounded-full border border-black font-mono text-[10px] font-black uppercase inline-flex items-center gap-1 cursor-pointer bg-amber-200 text-black"
                >
                  {laurelForm.isVisible !== false ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                  <span>{laurelForm.isVisible !== false ? "Visible" : "Hidden Draft"}</span>
                </button>
              </div>
              <button
                type="button"
                onClick={() => setIsLaurelModalOpen(false)}
                className="w-8 h-8 rounded-full bg-rose-100 hover:bg-rose-300 border border-black flex items-center justify-center text-black cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* LEFT: Form */}
              <div className="lg:col-span-7 space-y-3 font-mono text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block font-bold mb-1">Type / Category:</label>
                    <select
                      value={
                        KNOWN_LAUREL_TYPES.includes((laurelForm.type || "").toLowerCase().trim())
                          ? (laurelForm.type || "").toLowerCase().trim()
                          : "__custom__"
                      }
                      onChange={(e) => {
                        const val = e.target.value;
                        setLaurelForm({ ...laurelForm, type: val === "__custom__" ? "" : val });
                      }}
                      className={INK_INPUT_CLASS}
                    >
                      <option value="award">Award / Distinction</option>
                      <option value="paper">Research Paper</option>
                      <option value="book">Book / Chapter</option>
                      <option value="hackathon">Hackathon Win</option>
                      <option value="patent">Patent &amp; IP</option>
                      <option value="fellowship">Fellowship / Grant</option>
                      <option value="talk">Keynote / Talk</option>
                      <option value="article">Article / Press</option>
                      <option value="__custom__">+ Custom Type...</option>
                    </select>
                    {!KNOWN_LAUREL_TYPES.includes((laurelForm.type || "").toLowerCase().trim()) && (
                      <input
                        type="text"
                        value={laurelForm.type}
                        onChange={(e) => setLaurelForm({ ...laurelForm, type: e.target.value })}
                        placeholder="Custom category"
                        className={`${INK_INPUT_CLASS} mt-1.5`}
                      />
                    )}
                  </div>
                  <div>
                    <label className="block font-bold mb-1">Date / Year:</label>
                    <input
                      type="text"
                      value={laurelForm.date}
                      onChange={(e) => setLaurelForm({ ...laurelForm, date: e.target.value })}
                      placeholder="e.g. 2026"
                      className={INK_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">Badge Tag:</label>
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
                  <label className="block font-bold mb-1">Title *:</label>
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
                    <label className="block font-bold mb-1">Issuer / Publisher:</label>
                    <input
                      type="text"
                      value={laurelForm.issuerOrPublisher}
                      onChange={(e) => setLaurelForm({ ...laurelForm, issuerOrPublisher: e.target.value })}
                      placeholder="e.g. IIT Madras / IEEE"
                      className={INK_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">Position / Award:</label>
                    <input
                      type="text"
                      value={laurelForm.roleOrAward || ""}
                      onChange={(e) => setLaurelForm({ ...laurelForm, roleOrAward: e.target.value })}
                      placeholder="Winner / Finalist / Author"
                      className={INK_INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold mb-1">Rank / AIR:</label>
                    <input
                      type="text"
                      value={laurelForm.rank || ""}
                      onChange={(e) => setLaurelForm({ ...laurelForm, rank: e.target.value })}
                      placeholder="e.g. AIR 12 / Top 1%"
                      className={INK_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">Link URL (Optional):</label>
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
                  <label className="block font-bold mb-1">Image URL (Optional):</label>
                  <input
                    type="text"
                    value={laurelForm.imageUrl || ""}
                    onChange={(e) => setLaurelForm({ ...laurelForm, imageUrl: e.target.value })}
                    placeholder="https://..."
                    className={INK_INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1">Description:</label>
                  <textarea
                    rows={2}
                    value={laurelForm.description || ""}
                    onChange={(e) => setLaurelForm({ ...laurelForm, description: e.target.value })}
                    placeholder="Brief note on recognition or scope"
                    className={INK_INPUT_CLASS}
                  />
                </div>

                <div className="p-3 rounded-2xl bg-[var(--background)] border border-[var(--divider)] space-y-2">
                  <label className="block font-bold text-xs">Accent Color:</label>
                  <div className="flex flex-wrap gap-1.5">
                    {ADMIN_PALETTE_COLORS.slice(0, 6).map((col) => (
                      <button
                        key={col.id}
                        type="button"
                        onClick={() => setLaurelForm({ ...laurelForm, color: col.id })}
                        className={`px-2.5 py-1 rounded-full border font-mono text-[10px] font-bold flex items-center gap-1 cursor-pointer ${
                          (laurelForm.color || "amber") === col.id
                            ? "bg-indigo-600 text-white border-indigo-600"
                            : "bg-[var(--surface)] text-[var(--foreground)] border-[var(--divider)]"
                        }`}
                      >
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: col.hex }} />
                        <span>{col.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* RIGHT: Live Laurel Plaque Preview */}
              <div className="lg:col-span-5 lg:sticky lg:top-2 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] font-black uppercase tracking-wider text-[var(--muted-foreground)] inline-flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5 text-amber-600" />
                    <span>Live Laurel Preview</span>
                  </span>
                  <div className="inline-flex rounded-full border border-[var(--divider)] bg-[var(--background)] p-0.5">
                    <button
                      type="button"
                      onClick={() => setLaurelPreviewDark(false)}
                      className={`px-2 py-0.5 rounded-full font-mono text-[9.5px] font-bold cursor-pointer ${
                        !laurelPreviewDark ? "bg-amber-400 text-black" : "text-[var(--muted-foreground)]"
                      }`}
                    >
                      <Sun className="w-2.5 h-2.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLaurelPreviewDark(true)}
                      className={`px-2 py-0.5 rounded-full font-mono text-[9.5px] font-bold cursor-pointer ${
                        laurelPreviewDark ? "bg-amber-400 text-black" : "text-[var(--muted-foreground)]"
                      }`}
                    >
                      <Moon className="w-2.5 h-2.5" />
                    </button>
                  </div>
                </div>

                <div
                  data-preview-canvas="true"
                  className={`rounded-2xl border-2 p-4 transition-colors ${
                    laurelPreviewDark
                      ? "bg-[#0D0E15] border-white/15 text-[#F5F5F4]"
                      : "bg-[#FAF8F3] border-black/20 text-[#171717]"
                  }`}
                >
                  <LaurelHonorCard
                    item={liveModalLaurel}
                    index={0}
                    forceDark={laurelPreviewDark}
                    isExpanded
                    onToggleExpand={() => {}}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t-2 border-[var(--divider)] font-mono text-xs">
              <button type="button" onClick={() => setIsLaurelModalOpen(false)} className={INK_BUTTON_SECONDARY}>
                Cancel
              </button>
              <button type="button" onClick={handleSaveLaurel} className={INK_BUTTON_PRIMARY}>
                {editingLaurelId ? "Update Entry" : "Publish Entry"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
