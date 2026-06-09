"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/Card";
import { Code2, Target, Cpu } from "lucide-react";

// ─── Constants ────────────────────────────────────────────────────────────────
const ENTRY_EASE = [0.6, 0.01, 0.05, 0.95] as const;

const PHILOSOPHIES = [
  {
    icon: Target,
    title: "Sistem Desain Disiplin",
    desc: "Mematuhi tata letak grid geometris dan rasio spasial secara ketat demi konsistensi visual yang mutlak.",
    accent: "text-ink",
    borderHover: "hover:border-ink/30",
  },
  {
    icon: Cpu,
    title: "Efisiensi Frame-Rate",
    desc: "Menjamin kelancaran interaksi 60fps melalui optimasi rendering, pemanfaatan GPU, dan transisi ringan.",
    accent: "text-ink",
    borderHover: "hover:border-ink/30",
  },
  {
    icon: Code2,
    title: "Kode Berstruktur Bersih",
    desc: "Menolak angka ajaib (magic numbers), mengutamakan penulisan TypeScript ketat, dan modul yang reusable.",
    accent: "text-ink",
    borderHover: "hover:border-ink/30",
  },
] as const;

const TECH_TAGS = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "WebSockets",
  "Node.js",
  "Git & GitHub",
] as const;

export const AboutSection: React.FC = () => {
  // Paragraph reveal variants
  const paragraphVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: ENTRY_EASE,
      },
    },
  };

  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <section id="about" className="py-section border-t border-hairline relative bg-canvas z-10">
      <div className="container">
        
        {/* Section Header */}
        <div className="mb-xl">
          <p className="eyebrow mb-sm">Tentang Saya</p>
          <h2 className="font-heading font-bold text-display-md text-ink tracking-[-1.5px]">
            Filosofi &amp; Pendekatan
          </h2>
          <div className="title-accent" />
        </div>

        {/* 12-Column Grid */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          
          {/* Left Columns (1-7): Narrative */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="lg:col-span-7 flex flex-col gap-md pr-0 lg:pr-lg"
          >
            {/* Header Text Block */}
            <div className="overflow-hidden">
              <motion.h3 
                variants={paragraphVariants}
                className="font-heading font-bold text-headline text-ink leading-tight tracking-[-0.8px] mb-xs"
              >
                Membangun Kode Dengan Presisi Estetika &amp; Ketekunan Arsitektur
              </motion.h3>
            </div>

            {/* Paragraph 1 */}
            <div className="overflow-hidden">
              <motion.p 
                variants={paragraphVariants}
                className="font-body text-body-lg text-ink-muted leading-relaxed"
              >
                Pemrograman bagi saya adalah disiplin berpikir terstruktur. Saya memandang rekayasa web sebagai seni menerjemahkan kompleksitas fungsional menjadi pengalaman digital yang instan dan presisi.
              </motion.p>
            </div>

            {/* Paragraph 2 */}
            <div className="overflow-hidden">
              <motion.p 
                variants={paragraphVariants}
                className="font-body text-body text-ink-muted leading-relaxed"
              >
                Fokus utama saya terletak pada pemeliharaan performa antarmuka tingkat tinggi. Saya menjaga kelancaran interaksi 60fps, modularitas kode yang bersih, dan penerapan grid visual Swiss secara disiplin tanpa kompromi.
              </motion.p>
            </div>

            {/* Paragraph 3 */}
            <div className="overflow-hidden">
              <motion.p 
                variants={paragraphVariants}
                className="font-body text-body text-ink-muted leading-relaxed"
              >
                Dengan Next.js dan TypeScript ketat, saya merancang solusi web modular yang andal dan mudah diskalakan, memadukan logika logis dengan performa render yang efisien.
              </motion.p>
            </div>

            {/* Line border drawing inside column */}
            <motion.div 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: ENTRY_EASE, delay: 0.4 }}
              className="h-[1px] bg-hairline w-full my-sm origin-left"
            />

            {/* Tech tag list */}
            <div className="flex flex-wrap gap-xs">
              {TECH_TAGS.map((tag, idx) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="font-heading text-caption text-ink-muted bg-surface-1 border border-hairline/60 rounded-sm px-sm py-xxs hover:text-ink hover:border-hairline transition-colors duration-200"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Animated Vertical Divider (visible only on lg viewports) */}
          <motion.div 
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.2, ease: ENTRY_EASE }}
            className="absolute top-0 bottom-0 left-[58.333333%] w-[1px] bg-hairline origin-top hidden lg:block"
            aria-hidden="true"
          />

          {/* Right Columns (9-12 / offset): Highlights & Core Values */}
          <div className="lg:col-span-4 lg:col-start-9 flex flex-col gap-md">
            <h4 className="font-heading text-caption text-ink uppercase tracking-wider mb-xs">
              Prinsip Kerja
            </h4>

            {PHILOSOPHIES.map((phi, idx) => {
              const IconComp = phi.icon;
              return (
                <motion.div
                  key={phi.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, ease: ENTRY_EASE, delay: idx * 0.1 }}
                >
                  <Card 
                    variant="surface-1" 
                    className={`flex flex-col gap-xs p-md border border-hairline/60 transition-all duration-300 ${phi.borderHover} group`}
                  >
                    <div className="flex items-center gap-xs">
                      <div className={`${phi.accent} group-hover:scale-110 transition-transform duration-300`}>
                        <IconComp className="w-5 h-5" />
                      </div>
                      <h5 className="font-heading font-bold text-headline text-ink text-sm">
                        {phi.title}
                      </h5>
                    </div>
                    <p className="font-body text-body-sm text-ink-muted leading-relaxed">
                      {phi.desc}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export { AboutSection as About };
