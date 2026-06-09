"use client";

import React from "react";
import { motion } from "framer-motion";

interface TimelineItem {
  id: number;
  date: string;
  type: "work" | "education";
  role: string;
  company: string;
  desc: string;
}

const TIMELINE_DATA: TimelineItem[] = [
  {
    id: 1,
    date: "2024 – Sekarang",
    type: "work",
    role: "Freelance Web Developer",
    company: "Proyek Mandiri",
    desc: "Merancang dan membangun antarmuka web interaktif berkinerja tinggi untuk klien lokal menggunakan Next.js, Framer Motion, dan Tailwind CSS.",
  },
  {
    id: 2,
    date: "2023 – 2024",
    type: "work",
    role: "Magang Frontend Developer",
    company: "PT Inovasi Tekno",
    desc: "Membantu tim pengembang dalam membangun komponen UI modular, melakukan migrasi codebase ke TypeScript, serta meningkatkan skor performa Lighthouse.",
  },
  {
    id: 3,
    date: "2022 – 2025",
    type: "education",
    role: "Siswa Rekayasa Perangkat Lunak",
    company: "SMK Negeri Bidang Keahlian IT",
    desc: "Mempelajari pemrograman web dasar, basis data relasional, pemrograman berorientasi objek, serta struktur data dasar berdasarkan kurikulum industri.",
  },
];

const TYPE_LABEL: Record<TimelineItem["type"], string> = {
  work: "Karir",
  education: "Edukasi",
};

const TYPE_COLOR: Record<TimelineItem["type"], string> = {
  work: "text-accent-blue border-accent-blue/40 bg-accent-blue/10",
  education: "text-gradient-violet border-gradient-violet/40 bg-gradient-violet/10",
};

const TYPE_DOT: Record<TimelineItem["type"], string> = {
  work: "bg-accent-blue shadow-[0_0_8px_rgba(0,153,255,0.5)]",
  education: "bg-gradient-violet shadow-[0_0_8px_rgba(106,76,245,0.5)]",
};

export const Timeline: React.FC = () => {
  return (
    <section id="experience" className="py-section border-t border-hairline relative">
      <div className="container">
        {/* Section Header */}
        <div className="mb-xl">
          <p className="eyebrow mb-sm">Pengalaman</p>
          <h2 className="font-heading font-bold text-display-md text-ink tracking-[-1.5px]">
            Perjalanan Karir
          </h2>
          <div className="title-accent" />
        </div>

        {/* Vertical timeline — left-anchored, editorial row layout */}
        <div className="relative max-w-[760px]">
          {/* Vertical spine */}
          <div
            aria-hidden="true"
            className="absolute left-[7px] top-2 bottom-2 w-[1px] bg-gradient-to-b from-accent-blue/60 via-gradient-violet/40 to-transparent"
          />

          <div className="space-y-0">
            {TIMELINE_DATA.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                  delay: idx * 0.08,
                }}
                className="relative pl-[36px] pb-xl last:pb-0"
              >
                {/* Timeline dot */}
                <div
                  aria-hidden="true"
                  className={`absolute left-0 top-[6px] w-[15px] h-[15px] rounded-full border-2 border-canvas ${TYPE_DOT[item.type]}`}
                />

                {/* Card */}
                <div className="border border-hairline rounded-xl p-lg bg-surface-1 hover:border-hairline-soft/80 transition-colors duration-300 group">
                  {/* Meta row */}
                  <div className="flex items-center gap-sm mb-sm flex-wrap">
                    <span className="font-code text-caption text-ink-muted">
                      {item.date}
                    </span>
                    <span
                      className={`font-heading text-[11px] font-semibold uppercase tracking-wider px-[7px] py-[2px] rounded-xs border ${TYPE_COLOR[item.type]}`}
                    >
                      {TYPE_LABEL[item.type]}
                    </span>
                  </div>

                  {/* Role + company */}
                  <h3 className="font-heading font-bold text-headline text-ink leading-tight mb-xxs">
                    {item.role}
                  </h3>
                  <p className="font-heading text-body font-semibold text-ink-muted mb-sm">
                    {item.company}
                  </p>

                  {/* Desc */}
                  <p className="font-body text-body text-ink-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
