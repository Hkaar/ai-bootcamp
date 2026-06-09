"use client";

import React from "react";
import { motion } from "framer-motion";

// ─── Constants ─────────────────────────────────────────────────────────────────
const ENTRY_EASE = [0.6, 0.01, 0.05, 0.95] as const;

interface SkillCategory {
  id: number;
  label: string;       // Short uppercase label shown on the left
  heading: string;     // Longer editorial title
  skills: string[];    // Individual skill tags
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 1,
    label: "Antarmuka",
    heading: "Frontend & UI",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "HTML5",
      "CSS3",
      "Responsive Design",
    ],
  },
  {
    id: 2,
    label: "Server",
    heading: "Backend & API",
    skills: [
      "Node.js",
      "Express.js",
      "REST API",
      "WebSockets",
      "PostgreSQL",
      "MySQL",
      "Prisma ORM",
    ],
  },
  {
    id: 3,
    label: "Alat",
    heading: "DevOps & Tooling",
    skills: [
      "Git & GitHub",
      "Docker",
      "Vercel",
      "Linux CLI",
      "Webpack",
      "ESLint",
      "Vitest",
    ],
  },
  {
    id: 4,
    label: "Desain",
    heading: "Desain & Sistem Visual",
    skills: [
      "Figma",
      "Design Systems",
      "Swiss Grid",
      "Tipografi",
      "Aksesibilitas WCAG AA",
      "Risograph Aesthetic",
    ],
  },
];

/** Proficiency bar for the right-side accent */
const PROFICIENCY: Record<string, number> = {
  "Antarmuka": 92,
  "Server":    72,
  "Alat":      80,
  "Desain":    88,
};

export const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="py-section border-t border-hairline relative bg-canvas z-10 select-none"
    >
      <div className="container">
        {/* ── Section Header ──────────────────────────────────────────────────── */}
        <div className="mb-xl flex flex-col md:flex-row md:items-end justify-between gap-md">
          <div>
            <p className="eyebrow mb-sm">Kompetensi Teknis</p>
            <h2 className="font-heading font-bold text-display-md text-ink tracking-[-1.5px]">
              Keahlian
            </h2>
            <div className="title-accent" />
          </div>
          <p className="font-body text-body text-ink-muted max-w-[36ch] leading-relaxed">
            Tumpukan teknologi yang saya kuasai — dikelompokkan berdasarkan
            domain untuk keterbacaan maksimal.
          </p>
        </div>

        {/* ── Skills Manifest — one row per category ──────────────────────────── */}
        <div className="flex flex-col">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: ENTRY_EASE, delay: idx * 0.08 }}
              className="group"
            >
              {/* Top hairline */}
              <div className="h-px bg-hairline w-full" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-md lg:gap-xl py-xl items-start">

                {/* ── Left: Index + Category label ───────────────────────────── */}
                <div className="lg:col-span-3 flex items-start gap-md">
                  {/* Zero-padded index */}
                  <span className="font-heading font-black text-[2rem] text-ink-muted/20 leading-none tabular-nums select-none shrink-0">
                    {String(cat.id).padStart(2, "0")}
                  </span>

                  <div className="flex flex-col gap-xxs">
                    <span className="font-heading font-black text-[1.35rem] text-ink uppercase tracking-[-0.8px] leading-none">
                      {cat.heading}
                    </span>
                    <span className="font-code text-[10px] uppercase tracking-widest text-ink-muted">
                      {cat.label}
                    </span>

                    {/* Proficiency bar */}
                    <div className="mt-sm w-full max-w-[120px]">
                      <div className="h-px bg-hairline-soft w-full relative overflow-hidden">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 1.0,
                            ease: ENTRY_EASE,
                            delay: idx * 0.08 + 0.3,
                          }}
                          className="absolute inset-0 bg-ink origin-left"
                          style={{ width: `${PROFICIENCY[cat.label]}%` }}
                        />
                      </div>
                      <p className="font-code text-[9px] text-ink-muted mt-[3px]">
                        {PROFICIENCY[cat.label]}% Profisiensi
                      </p>
                    </div>
                  </div>
                </div>

                {/* ── Right: Skill pills ──────────────────────────────────────── */}
                <div className="lg:col-span-9 flex flex-wrap gap-xs lg:pt-xs">
                  {cat.skills.map((skill, sIdx) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.92 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.35,
                        ease: ENTRY_EASE,
                        delay: idx * 0.08 + sIdx * 0.04 + 0.15,
                      }}
                      className={[
                        "font-heading text-[12px] font-bold uppercase tracking-wider",
                        "px-sm py-xxs rounded-xs border border-hairline",
                        "text-ink bg-canvas",
                        "hover:bg-ink hover:text-canvas hover:border-ink",
                        "transition-colors duration-200 cursor-default",
                      ].join(" ")}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Bottom hairline */}
          <div className="h-px bg-hairline w-full" />
        </div>

        {/* ── Bottom editorial note ────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: ENTRY_EASE, delay: 0.4 }}
          className="mt-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-md"
        >
          <p className="font-code text-[10px] uppercase tracking-widest text-ink-muted">
            ✖ Diperbarui Juni 2026 — Terus Berkembang
          </p>
          <div className="flex items-center gap-xs">
            <span className="font-code text-[10px] uppercase tracking-widest text-ink-muted">
              Metode Belajar:
            </span>
            {["Proyek Nyata", "Dokumentasi Resmi", "Open Source"].map((m) => (
              <span
                key={m}
                className="font-heading text-[10px] font-bold uppercase tracking-wider border border-hairline-soft text-ink-muted px-xs py-[2px] rounded-xs"
              >
                {m}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
