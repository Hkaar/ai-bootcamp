"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/Icon";
import { Button } from "@/components/Button";
import Link from "next/link";

// ─── Constants ────────────────────────────────────────────────────────────────
const ENTRY_EASE = [0.6, 0.01, 0.05, 0.95] as const;

interface BlogPost {
  id: number;
  title: string;
  date: string;
  category: string;
  desc: string;
  readTime: string;
}

const LATEST_BLOGS: BlogPost[] = [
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
];

export const Blogs: React.FC = () => {
  return (
    <section id="blog" className="py-section border-t border-hairline relative bg-canvas z-10 select-none">
      <div className="container relative z-10">
        
        {/* Section Header */}
        <div className="mb-xl flex flex-col md:flex-row md:items-end justify-between gap-md">
          <div>
            <p className="eyebrow mb-sm">Tulisan Terbaru</p>
            <h2 className="font-heading font-bold text-display-md text-ink tracking-[-1.5px]">
              Blog &amp; Jurnal
            </h2>
            <div className="title-accent" />
          </div>
          <p className="font-body text-body text-ink-muted max-w-[36ch] leading-relaxed">
            Catatan teknis dan artikel seputar rekayasa perangkat lunak, sistem desain, dan optimasi performa web.
          </p>
        </div>

        {/* Blog Post Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg mb-xl items-stretch">
          {LATEST_BLOGS.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: ENTRY_EASE, delay: idx * 0.08 }}
              className="bg-canvas border border-hairline p-xl flex flex-col justify-between hover:bg-ink hover:text-canvas transition-colors duration-300 group rounded-xl cursor-pointer"
            >
              <div>
                {/* Meta details */}
                <div className="flex justify-between items-center mb-md font-heading text-micro uppercase tracking-wider text-ink-muted group-hover:text-canvas/60 transition-colors duration-300">
                  <span>{post.date}</span>
                  <span className="font-bold border border-hairline group-hover:border-canvas/30 px-xs py-xxs rounded-xs">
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

              {/* Bottom details */}
              <div className="border-t border-hairline/30 group-hover:border-canvas/10 pt-md mt-md flex justify-between items-center text-micro text-ink-muted group-hover:text-canvas/60 transition-colors duration-300">
                <span>{post.readTime}</span>
                <span className="text-ink group-hover:text-canvas font-bold uppercase tracking-wider text-[11px] flex items-center gap-xxs">
                  Baca Artikel
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View All CTA */}
        <div className="flex justify-center">
          <Link href="/blogs" className="block">
            <Button variant="secondary" className="gap-xs px-xl py-lg font-bold uppercase tracking-wider text-[12px] border border-hairline">
              Lihat Semua Artikel ✖
            </Button>
          </Link>
        </div>

      </div>
    </section>
  );
};
