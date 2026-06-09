"use client";

import React, { useState, useMemo } from "react";
import { Header } from "@/components/Header";
import { Button } from "@/components/Button";
import { Search, ChevronLeft, ChevronRight, ArrowRight, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

// ─── Constants ────────────────────────────────────────────────────────────────
const PAGE_SIZE = 3 as const;
const ENTRY_EASE = [0.6, 0.01, 0.05, 0.95] as const;

interface BlogPost {
  id: number;
  title: string;
  date: string;
  category: string;
  desc: string;
  readTime: string;
}

const ALL_BLOGS: BlogPost[] = [
  {
    id: 1,
    title: "Arsitektur CSS untuk Skalabilitas Komponen",
    date: "09 Juni 2026",
    category: "Rekayasa Web",
    desc: "Membahas teknik penataan tata letak geometris secara ketat menggunakan kombinasi Tailwind CSS dan arsitektur desain sistem modular.",
    readTime: "5 Menit Baca",
  },
  {
    id: 2,
    title: "Optimalisasi Kinerja DOM dalam Animasi Kompleks",
    date: "24 Mei 2026",
    category: "Performa",
    desc: "Bagaimana cara mereduksi frame-drops hingga nol persen menggunakan siklus pembaruan virtual DOM dan transformasi hardware-accelerated.",
    readTime: "8 Menit Baca",
  },
  {
    id: 3,
    title: "Mendesain Tanpa Gambar: Kekuatan Tipografi",
    date: "12 April 2026",
    category: "Desain Sistem",
    desc: "Eksplorasi prinsip-prinsip poster geometris Swiss dalam membangun tata letak web modern yang sarat informasi tanpa kompromi performa.",
    readTime: "6 Menit Baca",
  },
  {
    id: 4,
    title: "Keamanan Web Modern: Mengamankan API Endpoints",
    date: "28 Maret 2026",
    category: "Keamanan",
    desc: "Strategi praktis dalam menyusun mitigasi kerentanan otentikasi JWT, penanganan CSRF, serta enkripsi payload data sensitif di sisi server.",
    readTime: "7 Menit Baca",
  },
  {
    id: 5,
    title: "TypeScript Strict Mode: Strategi Migrasi Codebase",
    date: "15 Februari 2026",
    category: "Bahasa Pemrograman",
    desc: "Langkah terstruktur mengaktifkan konfigurasi tipe data ketat pada proyek skala besar secara inkremental tanpa mengacaukan jalur rilis produksi.",
    readTime: "9 Menit Baca",
  },
  {
    id: 6,
    title: "Implementasi Desain Responsi Tanpa Query Media",
    date: "04 Januari 2026",
    category: "CSS",
    desc: "Memanfaatkan kemampuan CSS Grid, Flexbox, dan fungsi matematika clamp() modern untuk merancang antarmuka luwes yang beradaptasi secara organik.",
    readTime: "5 Menit Baca",
  }
];

export default function BlogsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Filter blogs based on query
  const filteredBlogs = useMemo(() => {
    setCurrentPage(1); // Reset page on query change
    return ALL_BLOGS.filter((b) => {
      const query = searchQuery.toLowerCase();
      return (
        b.title.toLowerCase().includes(query) ||
        b.desc.toLowerCase().includes(query) ||
        b.category.toLowerCase().includes(query)
      );
    });
  }, [searchQuery]);

  // Paginate blogs
  const paginatedBlogs = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;
    return filteredBlogs.slice(startIndex, startIndex + PAGE_SIZE);
  }, [filteredBlogs, currentPage]);

  const totalPages = Math.ceil(filteredBlogs.length / PAGE_SIZE);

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
          <p className="eyebrow mb-xxs font-bold">Catatan Teknis</p>
          <h1 className="font-heading font-black text-[2.5rem] lg:text-[4rem] text-ink uppercase tracking-[-2px] leading-none mb-xs">
            Semua Jurnal &amp; Artikel
          </h1>
          <p className="font-body text-body text-ink-muted leading-relaxed max-w-[50ch]">
            Kumpulan panduan teknis, tips optimalisasi, dan catatan pengembangan yang ditulis secara berkala.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative mb-xl max-w-[500px]">
          <input
            type="text"
            placeholder="Cari artikel berdasarkan judul, kategori, atau bahasan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-canvas border border-hairline focus:ring-1 focus:ring-ink text-body text-ink px-xl py-md pr-[50px] rounded-md outline-none transition-all duration-300 placeholder:text-ink-muted/50"
          />
          <div className="absolute right-md top-1/2 -translate-y-1/2 text-ink-muted">
            <Search className="w-5 h-5" />
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg mb-xl items-stretch min-h-[380px]">
          <AnimatePresence mode="popLayout">
            {paginatedBlogs.length > 0 ? (
              paginatedBlogs.map((post, idx) => (
                <motion.article
                  key={post.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.5, ease: ENTRY_EASE, delay: idx * 0.05 }}
                  className="flex"
                >
                  <div className="w-full bg-canvas border border-hairline p-xl flex flex-col justify-between hover:bg-ink hover:text-canvas transition-colors duration-300 group rounded-xl cursor-pointer">
                    <div>
                      {/* Meta Top */}
                      <div className="flex justify-between items-center mb-md font-heading text-micro uppercase tracking-wider text-ink-muted group-hover:text-canvas/60 transition-colors duration-300">
                        <span>{post.date}</span>
                        <span className="font-bold border border-hairline group-hover:border-canvas/35 px-xs py-xxs rounded-xs">
                          {post.category}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="font-heading font-black text-headline uppercase tracking-[-0.8px] leading-tight mb-md">
                        {post.title}
                      </h3>

                      {/* Desc */}
                      <p className="font-body text-body text-ink-muted leading-relaxed mb-lg group-hover:text-canvas/80 transition-colors duration-300">
                        {post.desc}
                      </p>
                    </div>

                    {/* Bottom Info */}
                    <div className="border-t border-hairline/30 group-hover:border-canvas/10 pt-md mt-md flex justify-between items-center text-micro text-ink-muted group-hover:text-canvas/60 transition-colors duration-300">
                      <span>{post.readTime}</span>
                      <span className="text-ink group-hover:text-canvas font-bold uppercase tracking-wider text-[11px] flex items-center gap-xxs">
                        Baca Artikel
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-3 text-center py-xxl border border-dashed border-hairline rounded-xl text-ink-muted font-body"
              >
                Tidak ada artikel yang cocok dengan pencarian Anda.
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
