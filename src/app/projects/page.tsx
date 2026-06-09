"use client";

import React, { useState, useMemo } from "react";
import { Header } from "@/components/Header";
import { Button } from "@/components/Button";
import { Icon } from "@/components/Icon";
import { Github, ArrowUpRight, Search, ChevronLeft, ChevronRight, X, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

// ─── Constants ────────────────────────────────────────────────────────────────
const PAGE_SIZE = 3 as const;
const ENTRY_EASE = [0.6, 0.01, 0.05, 0.95] as const;

interface Project {
  id: number;
  title: string;
  category: "frontend" | "backend" | "desain";
  tags: string[];
  desc: string;
  demoLabel: string;
  demoUrl: string;
  codeLabel: string;
  codeUrl: string;
  accomplishments: string[];
}

const ALL_PROJECTS: Project[] = [
  {
    id: 1,
    title: "MY PROJECT 1",
    category: "frontend",
    tags: ["Category 1", "Tech Stack 1", "React", "Next.js"],
    desc: "YOUR DESCRIPTION PROJECT",
    demoLabel: "YOUR LIVE DEMO LINK",
    demoUrl: "#",
    codeLabel: "YOUR REPOSITORY LINK",
    codeUrl: "#",
    accomplishments: [
      "Mengoptimalkan arsitektur data modular, memotong overhead hingga 40%.",
      "Implementasi local caching relasional untuk pemuatan instan."
    ]
  },
  {
    id: 2,
    title: "Quantum Sync",
    category: "backend",
    tags: ["WebSockets", "Node.js", "TypeScript"],
    desc: "Kolaborasi dokumen real-time dengan sinkronisasi instan berbasis Operational Transformation.",
    demoLabel: "Demo Live",
    demoUrl: "#",
    codeLabel: "GitHub Repo",
    codeUrl: "#",
    accomplishments: [
      "Skalabilitas WebSocket stabil untuk 10.000 klien konkuren.",
      "Offline state recovery otomatis menggunakan local-storage."
    ]
  },
  {
    id: 3,
    title: "Vesper Gateway",
    category: "backend",
    tags: ["Go", "gRPC", "API Gateway"],
    desc: "Gateway API berkinerja tinggi dengan pembatasan laju dinamis dan otentikasi sub-5ms.",
    demoLabel: "Demo Live",
    demoUrl: "#",
    codeLabel: "GitHub Repo",
    codeUrl: "#",
    accomplishments: [
      "Mengurangi alokasi memori gRPC sebesar 30% via buffer pool.",
      "Rate limiting terdistribusi berbasis Redis Token Bucket."
    ]
  },
  {
    id: 4,
    title: "Aura Design System",
    category: "desain",
    tags: ["Figma", "CSS", "React", "Tailwind"],
    desc: "Sistem desain modular untuk antarmuka web modern yang konsisten dan mematuhi WCAG AA.",
    demoLabel: "Demo Live",
    demoUrl: "#",
    codeLabel: "GitHub Repo",
    codeUrl: "#",
    accomplishments: [
      "Kepatuhan aksesibilitas WCAG AA terverifikasi penuh.",
      "Bundel CSS super ringan di bawah 10KB gzipped."
    ]
  },
  {
    id: 5,
    title: "Helios DevTools",
    category: "frontend",
    tags: ["React", "Electron", "TypeScript"],
    desc: "Ekstensi desktop pemantauan performa runtime dan analisis memori aplikasi web.",
    demoLabel: "Demo Live",
    demoUrl: "#",
    codeLabel: "GitHub Repo",
    codeUrl: "#",
    accomplishments: [
      "Deteksi otomatis memory leaks secara real-time.",
      "Visualisasi bagan siklus hidup komponen render."
    ]
  },
  {
    id: 6,
    title: "Scribe Docs Engine",
    category: "frontend",
    tags: ["Next.js", "Markdown", "Desain Sistem"],
    desc: "Mesin dokumentasi berbasis MDX dengan dukungan pencarian lokal instan.",
    demoLabel: "Demo Live",
    demoUrl: "#",
    codeLabel: "GitHub Repo",
    codeUrl: "#",
    accomplishments: [
      "Indeks pencarian sisi klien super cepat via FlexSearch.",
      "Kecepatan pemuatan di bawah 100ms dengan static generation."
    ]
  }
];

const POPULAR_TAGS = ["React", "Next.js", "TypeScript", "Node.js", "WebSockets", "Go", "gRPC", "Tailwind"] as const;

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<"semua" | "frontend" | "backend" | "desain">("semua");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  // Toggle tag selection
  const handleTagToggle = (tag: string) => {
    setCurrentPage(1); // Reset page index
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  // Clear all filters
  const handleClearFilters = () => {
    setSearchQuery("");
    setActiveCategory("semua");
    setSelectedTags([]);
    setCurrentPage(1);
  };

  // Filter projects based on text, category, and selected tags
  const filteredProjects = useMemo(() => {
    setCurrentPage(1);
    return ALL_PROJECTS.filter((p) => {
      // 1. Text Search Filter
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        query === "" ||
        p.title.toLowerCase().includes(query) ||
        p.desc.toLowerCase().includes(query) ||
        p.tags.some((t) => t.toLowerCase().includes(query));

      // 2. Category Filter
      const matchesCategory = activeCategory === "semua" || p.category === activeCategory;

      // 3. Selected Tags Filter
      const matchesTags =
        selectedTags.length === 0 ||
        selectedTags.every((tag) => p.tags.includes(tag));

      return matchesSearch && matchesCategory && matchesTags;
    });
  }, [searchQuery, activeCategory, selectedTags]);

  // Paginate filtered list
  const paginatedProjects = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;
    return filteredProjects.slice(startIndex, startIndex + PAGE_SIZE);
  }, [filteredProjects, currentPage]);

  const totalPages = Math.ceil(filteredProjects.length / PAGE_SIZE);

  return (
    <div className="relative min-h-screen flex flex-col bg-canvas text-ink select-none">
      {/* Navbar */}
      <Header />

      {/* Main Container */}
      <main className="flex-1 container pt-[100px] pb-xxl">
        {/* Back Link */}
        <div className="mb-lg">
          <Link
            href="/"
            className="inline-flex items-center gap-xxs font-heading text-[12px] font-bold uppercase tracking-wider text-ink-muted hover:text-ink transition-colors duration-200"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Kembali ke Beranda
          </Link>
        </div>

        {/* Header Title */}
        <div className="mb-xl text-center md:text-left border-b border-hairline pb-md">
          <p className="eyebrow mb-xxs font-bold">Galeri Rekayasa</p>
          <h1 className="font-heading font-black text-[2.5rem] lg:text-[4rem] text-ink uppercase tracking-[-2px] leading-none mb-xs">
            Arsip Proyek
          </h1>
          <p className="font-body text-body text-ink-muted leading-relaxed max-w-[50ch]">
            Pencarian dan penjelajahan proyek rekayasa perangkat lunak secara terstruktur dan terfilter.
          </p>
        </div>

        {/* Console: Search + Category Filter + Tags */}
        <div className="flex flex-col gap-lg mb-xl border border-hairline p-lg rounded-xl bg-surface-1">
          {/* Row 1: Search Input */}
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Cari proyek berdasarkan judul, deskripsi, atau tag..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-canvas border border-hairline focus:ring-1 focus:ring-ink text-body text-ink px-xl py-md pr-[50px] rounded-md outline-none transition-all duration-300 placeholder:text-ink-muted/50"
            />
            <div className="absolute right-md top-1/2 -translate-y-1/2 text-ink-muted">
              <Search className="w-5 h-5" />
            </div>
          </div>

          {/* Row 2: Categories */}
          <div className="flex flex-wrap items-center gap-xs border-t border-b border-hairline/40 py-md">
            <span className="font-heading text-caption text-ink font-bold uppercase tracking-wider mr-sm">
              Kategori:
            </span>
            {(["semua", "frontend", "backend", "desain"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setCurrentPage(1);
                  setActiveCategory(cat);
                }}
                className={[
                  "font-heading text-[12px] font-bold uppercase tracking-wider px-sm py-xxs rounded-md border transition-all duration-200",
                  activeCategory === cat
                    ? "bg-ink text-canvas border-ink"
                    : "bg-transparent text-ink-muted border-hairline hover:text-ink hover:border-ink/40",
                ].join(" ")}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Row 3: Tags Selector */}
          <div className="flex flex-wrap items-center gap-xs">
            <span className="font-heading text-caption text-ink font-bold uppercase tracking-wider mr-sm">
              Filter Tag:
            </span>
            {POPULAR_TAGS.map((tag) => {
              const isSelected = selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  onClick={() => handleTagToggle(tag)}
                  className={[
                    "font-code text-[10px] px-sm py-[3px] rounded-xs border transition-all duration-200",
                    isSelected
                      ? "bg-ink text-canvas border-ink"
                      : "bg-canvas text-ink-muted border-hairline hover:text-ink hover:border-ink/50",
                  ].join(" ")}
                >
                  {tag} {isSelected && "✖"}
                </button>
              );
            })}

            {/* Clear Filters Button */}
            {(searchQuery !== "" || activeCategory !== "semua" || selectedTags.length > 0) && (
              <button
                onClick={handleClearFilters}
                className="font-heading text-[11px] font-bold uppercase tracking-wider text-accent-red hover:underline ml-auto flex items-center gap-xxs"
              >
                <X className="w-3 h-3" /> Bersihkan Filter
              </button>
            )}
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg mb-xl items-stretch min-h-[380px]">
          <AnimatePresence mode="popLayout">
            {paginatedProjects.length > 0 ? (
              paginatedProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.5, ease: ENTRY_EASE, delay: idx * 0.05 }}
                  className="flex"
                >
                  <div className="w-full bg-canvas border border-hairline p-xl flex flex-col justify-between hover:bg-ink hover:text-canvas transition-colors duration-300 group rounded-xl">
                    <div>
                      {/* Meta Top */}
                      <div className="flex justify-between items-start mb-md">
                        <div className="flex flex-wrap gap-xxs">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              onClick={() => handleTagToggle(tag)}
                              className={[
                                "font-code text-[9px] border px-xs py-[1px] rounded-xs transition-colors duration-300 cursor-pointer select-none",
                                selectedTags.includes(tag)
                                  ? "bg-ink text-canvas border-ink group-hover:bg-canvas group-hover:text-ink group-hover:border-canvas"
                                  : "text-ink border-hairline group-hover:border-canvas/40 group-hover:text-canvas",
                              ].join(" ")}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="font-heading font-black text-headline text-ink-muted/30 group-hover:text-canvas/30 transition-colors duration-300">
                          0{project.id}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="font-heading font-black text-[1.4rem] text-ink uppercase tracking-[-1px] mb-xs leading-none">
                        {project.title}
                      </h3>

                      {/* Desc */}
                      <p className="font-body text-body text-ink-muted leading-relaxed mb-md group-hover:text-canvas/80 transition-colors duration-300">
                        {project.desc}
                      </p>

                      <div className="w-full h-px bg-hairline/60 group-hover:bg-canvas/20 transition-colors duration-300 my-md" />

                      {/* Key Accomplishments */}
                      <div className="flex flex-col gap-xs mb-lg">
                        {project.accomplishments.map((acc, accIdx) => (
                          <div key={accIdx} className="flex gap-xs items-start font-body text-body-sm text-ink-muted group-hover:text-canvas/70 transition-colors duration-300">
                            <span className="text-ink-muted group-hover:text-canvas/50">✖</span>
                            <span>{acc}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Links */}
                    <div className="flex flex-wrap gap-md items-center pt-xs border-t border-hairline/30 group-hover:border-canvas/10 transition-colors duration-300">
                      <a
                        href={project.demoUrl}
                        className="inline-flex items-center gap-xxs font-heading text-[12px] font-bold uppercase tracking-wider text-ink-muted group-hover:text-canvas hover:text-ink transition-colors group/link"
                      >
                        <span>{project.demoLabel}</span>
                        <Icon name={ArrowUpRight} size="xs" className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                      </a>
                      <span className="text-hairline/60 group-hover:text-canvas/20">|</span>
                      <a
                        href={project.codeUrl}
                        className="inline-flex items-center gap-xxs font-heading text-[12px] font-bold uppercase tracking-wider text-ink-muted group-hover:text-canvas hover:text-ink transition-colors group/link"
                      >
                        <Icon name={Github} size="xs" />
                        <span>{project.codeLabel}</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-3 text-center py-xxl border border-dashed border-hairline rounded-xl text-ink-muted font-body w-full"
              >
                Tidak ada proyek yang sesuai dengan filter pencarian.
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-hairline pt-xl mt-xl">
            <span className="font-heading text-caption text-ink-muted font-bold uppercase tracking-wider">
              Halaman {currentPage} dari {totalPages}
            </span>
            <div className="flex gap-xs">
              <Button
                variant="secondary"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="gap-xxs px-md py-xs border border-hairline font-bold uppercase tracking-wider text-[11px]"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Sebelumnya
              </Button>
              <Button
                variant="secondary"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
                className="gap-xxs px-md py-xs border border-hairline font-bold uppercase tracking-wider text-[11px]"
              >
                Selanjutnya
                <ChevronRight className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-hairline bg-canvas py-xl mt-auto">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-md text-ink-muted text-micro font-heading font-bold uppercase tracking-widest">
          <span>&copy; 2026 Danar Cahyadi. Hak Cipta Dilindungi.</span>
          <span>Sistem Desain Swiss ✖ Next.js</span>
        </div>
      </footer>
    </div>
  );
}
