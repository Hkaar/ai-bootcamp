"use client";

import React from "react";
import { motion } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";
import { Icon } from "@/components/Icon";

// ─── Constants ────────────────────────────────────────────────────────────────
const ENTRY_EASE = [0.6, 0.01, 0.05, 0.95] as const;

interface Project {
  id: number;
  title: string;
  tags: string[];
  desc: string;
  demoLabel: string;
  demoUrl: string;
  codeLabel: string;
  codeUrl: string;
  accomplishments: string[];
  gridSpan: string; // Tailwind col-span class
}

const PROJECTS_LIST: Project[] = [
  {
    id: 1,
    title: "MY PROJECT 1",
    tags: ["Category 1", "Tech Stack 1"],
    desc: "YOUR DESCRIPTION PROJECT",
    demoLabel: "YOUR LIVE DEMO LINK",
    demoUrl: "#",
    codeLabel: "YOUR REPOSITORY LINK",
    codeUrl: "#",
    accomplishments: [
      "Mengembangkan arsitektur data modular, mengurangi overhead data 40%.",
      "Integrasi caching terdistribusi untuk mereduksi latensi query."
    ],
    gridSpan: "md:col-span-8",
  },
  {
    id: 2,
    title: "Quantum Sync Workspace",
    tags: ["Kolaborasi", "WebSockets", "Node.js"],
    desc: "Ruang kolaborasi multi-pengguna dengan sinkronisasi dokumen instan menggunakan teknik Operational Transformation untuk pencegahan konflik data.",
    demoLabel: "Demo Live",
    demoUrl: "#",
    codeLabel: "Repository GitHub",
    codeUrl: "#",
    accomplishments: [
      "Mengoptimalkan WebSocket ping/pong loops untuk menangani 10.000 koneksi.",
      "Integrasi local-storage offline recovery draf."
    ],
    gridSpan: "md:col-span-4",
  },
  {
    id: 3,
    title: "Vesper Gateway Engine",
    tags: ["Infrastruktur", "Go", "gRPC"],
    desc: "Gateway API berkinerja tinggi dengan pembatasan laju dinamis, penyeimbangan beban, dan otentikasi berlatensi ultra-rendah di bawah 5 milidetik.",
    demoLabel: "Demo Live",
    demoUrl: "#",
    codeLabel: "Repository GitHub",
    codeUrl: "#",
    accomplishments: [
      "Implementasi rate limiting Token Bucket di Redis.",
      "Mengurangi alokasi memori gRPC sebesar 30%."
    ],
    gridSpan: "md:col-span-4",
  },
];

export const ProjectSection: React.FC = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.75,
        ease: ENTRY_EASE,
      },
    },
  };

  return (
    <section id="projects" className="py-section border-t border-hairline relative bg-canvas z-10 select-none">
      <div className="container relative z-10">
        
        {/* Section Header */}
        <div className="mb-xl flex flex-col md:flex-row md:items-end justify-between gap-md">
          <div>
            <p className="eyebrow mb-sm">Karya Terpilih</p>
            <h2 className="font-heading font-bold text-display-md text-ink tracking-[-1.5px]">
              Showcase Proyek
            </h2>
            <div className="title-accent" />
          </div>
          <p className="font-body text-body text-ink-muted max-w-[36ch] leading-relaxed">
            Daftar karya rekayasa perangkat lunak dalam format Bento Grid. Fokus visual bertumpu pada kejelasan tata letak geometris.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-lg items-stretch"
        >
          {PROJECTS_LIST.map((project, idx) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              className={`${project.gridSpan} flex`}
            >
              <div 
                className="w-full bg-canvas border border-hairline p-xl flex flex-col justify-between hover:bg-ink hover:text-canvas transition-colors duration-300 group rounded-xl"
              >
                <div>
                  {/* Card Top Row: Index and Tags */}
                  <div className="flex justify-between items-start mb-md">
                    <div className="flex flex-wrap gap-xxs">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-code text-[10px] text-ink border border-hairline px-xs py-[2px] rounded-xs transition-colors duration-300 group-hover:border-canvas/40 group-hover:text-canvas"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="font-heading font-black text-headline text-ink-muted/30 group-hover:text-canvas/30 transition-colors duration-300">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-heading font-black text-[1.5rem] lg:text-[1.8rem] text-ink uppercase tracking-[-1px] mb-sm leading-none">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="font-body text-body text-ink-muted leading-relaxed mb-lg group-hover:text-canvas/80 transition-colors duration-300">
                    {project.desc}
                  </p>

                  {/* Divider line in card */}
                  <div className="w-full h-px bg-hairline/60 group-hover:bg-canvas/20 transition-colors duration-300 my-md" />

                  {/* Technical Accomplishments */}
                  <div className="flex flex-col gap-xs mb-lg">
                    {project.accomplishments.map((acc, accIdx) => (
                      <div key={accIdx} className="flex gap-xs items-start font-body text-body-sm text-ink-muted group-hover:text-canvas/70 transition-colors duration-300">
                        <span className="text-ink-muted group-hover:text-canvas/50 select-none">✖</span>
                        <span>{acc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Action Links */}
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
          ))}

          {/* Balanced Bento Card 4: Design Philosophy Grid Accent */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-8 flex"
          >
            <div className="w-full bg-ink text-canvas border border-hairline p-xl flex flex-col justify-between rounded-xl">
              <div>
                <div className="flex justify-between items-start mb-md">
                  <span className="font-code text-[10px] text-canvas border border-canvas/40 px-xs py-[2px] rounded-xs">
                    METODOLOGI KREATIF
                  </span>
                  <span className="font-heading font-black text-headline text-canvas/30">
                    ✖
                  </span>
                </div>

                <h3 className="font-heading font-black text-[1.5rem] lg:text-[1.8rem] text-canvas uppercase tracking-[-1px] mb-sm leading-none">
                  Otoritas Tipografi &amp; Disiplin Tata Letak
                </h3>
                
                <p className="font-body text-body text-canvas/80 leading-relaxed max-w-[65ch]">
                  Terinspirasi dari estetika poster geometris Swiss: rasio kontras ukuran teks yang radikal, pelacakan karakter (letter-spacing) negatif, dan pemisahan area visual dengan hairline tipis solid. Ruang didefinisikan oleh whitespace terstruktur dan rhythm bento, bukan oleh ornamen pemisah yang berlebihan atau gradasi warna.
                </p>
              </div>

              <div className="flex justify-between items-end border-t border-canvas/10 pt-md mt-md">
                <span className="font-code text-[11px] text-canvas/60">
                  ESTETIKA MONOKROM
                </span>
                <span className="font-heading font-bold text-[12px] uppercase tracking-wider text-canvas/80">
                  Danar Cahyadi Portfolio &copy; 2026
                </span>
              </div>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export { ProjectSection as Projects };
