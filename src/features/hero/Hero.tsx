"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/Button";
import Image from "next/image";

// ─── Constants ────────────────────────────────────────────────────────────────
const ENTRY_EASE = [0.6, 0.01, 0.05, 0.95] as const;

export const HeroSection: React.FC = () => {
  // Split name for staggered character reveal
  const nameWords = "DANAR CAHYADI".split(" ");

  const titleContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.035,
      },
    },
  };

  const charVariants = {
    hidden: { y: "100%", opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 15,
      },
    },
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center bg-canvas pt-[80px] z-10 select-none pb-xl">
      {/* Structural layout outlines matching the poster */}
      <div className="container relative z-10 py-xl flex flex-col items-center lg:items-start">
        
        {/* Poster Main Header — Giant, bold uppercase text with tight negative tracking */}
        <motion.div
          variants={titleContainerVariants}
          initial="hidden"
          animate="visible"
          className="w-full text-center lg:text-left mb-xs overflow-hidden"
        >
          <h1 className="text-[clamp(2.75rem,8.5vw,7.5rem)] font-heading font-black text-ink leading-[0.85] tracking-[-3.5px] lg:tracking-[-6px] flex flex-wrap justify-center lg:justify-start gap-x-sm lg:gap-x-md">
            {nameWords.map((word, wIdx) => (
              <span key={wIdx} className="inline-block overflow-hidden whitespace-nowrap">
                {word.split("").map((char, cIdx) => (
                  <motion.span
                    key={cIdx}
                    variants={charVariants}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>
        </motion.div>

        {/* Elegant rounded capsule tag — mimicking "720S スパイダー" */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: ENTRY_EASE, delay: 0.4 }}
          className="mb-md"
        >
          <div className="inline-block bg-ink text-canvas font-heading text-[1.1rem] lg:text-[1.5rem] font-bold px-lg py-1.5 rounded-md tracking-wider">
            REKAYASA WEB PRESISI
          </div>
        </motion.div>

        {/* Sub-headings separated by crosses — mimicking "✖ ICONIC ✖ PERFORMANT ✖ STYLISH ✖" */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: ENTRY_EASE, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center lg:justify-start gap-xs lg:gap-sm font-heading font-black text-[13px] lg:text-caption text-ink uppercase tracking-widest mb-md"
        >
          <span className="text-ink-muted">✖</span>
          <span>SISTEMATIS</span>
          <span className="text-ink-muted">✖</span>
          <span>BERPERFORMA</span>
          <span className="text-ink-muted">✖</span>
          <span>ESTETIK</span>
          <span className="text-ink-muted">✖</span>
        </motion.div>

        {/* Thin solid horizontal layout line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, ease: ENTRY_EASE, delay: 0.3 }}
          className="w-full h-px bg-hairline mb-xl origin-left"
          aria-hidden="true"
        />

        {/* Asymmetrical 2-Column Poster Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl w-full items-center">
          
          {/* Left Block (Columns 1-7): Editorial Titles & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: ENTRY_EASE, delay: 0.6 }}
            className="lg:col-span-7 flex flex-col items-start text-center lg:text-left"
          >
            <h2 className="font-heading font-black text-[1.8rem] lg:text-[2.5rem] text-ink uppercase tracking-[-1.5px] leading-none mb-md">
              KODE INDAH, STRUKTUR KUAT.
            </h2>
            
            <p className="font-body text-body-lg text-ink-muted max-w-[50ch] mb-xl leading-relaxed">
              Menerjemahkan logika pemrograman kompleks menjadi antarmuka web berkecepatan tinggi. Berdedikasi pada performa optimal, sistem desain geometris, dan kode modular yang bersih.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-xs justify-center lg:justify-start w-full lg:w-auto">
              <a href="#projects">
                <Button variant="primary" className="gap-xs px-xl py-lg font-bold uppercase tracking-wider text-[12px] group">
                  Lihat Proyek
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
              </a>
              <a href="#contact">
                <Button variant="secondary" className="gap-xs px-xl py-lg font-bold uppercase tracking-wider text-[12px] border border-hairline group">
                  Hubungi Saya
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </Button>
              </a>
            </div>
          </motion.div>

          {/* Right Block (Columns 9-12 / offset): Halftone portrait with vertical label lines */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: ENTRY_EASE, delay: 0.45 }}
            className="lg:col-span-4 lg:col-start-9 flex items-center justify-between w-full max-w-[360px] mx-auto lg:mx-0"
          >
            {/* Left margin label line */}
            <div className="hidden sm:flex flex-col items-center gap-sm text-ink-muted select-none pointer-events-none w-10 shrink-0">
              <span 
                className="font-code text-[9px] uppercase tracking-widest text-ink-muted whitespace-nowrap inline-block origin-center my-[60px]"
                style={{ transform: "rotate(-90deg)" }}
              >
                PROYEK: NEXT.JS
              </span>
              <span className="text-ink-muted text-xs">✖</span>
              <div className="w-[1px] h-20 bg-hairline" />
            </div>

            {/* Grayscale Profile Portrait Image Container */}
            <div className="relative w-[210px] h-[270px] md:w-[230px] md:h-[300px] border border-hairline p-xs bg-canvas overflow-hidden shrink-0 group">
              <div className="relative w-full h-full overflow-hidden border border-hairline-soft bg-surface-2">
                <Image
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600"
                  alt="Danar Cahyadi"
                  fill
                  priority
                  className="object-cover filter grayscale contrast-[1.25] group-hover:scale-105 transition-transform duration-700"
                  sizes="230px"
                />
              </div>
            </div>

            {/* Right margin label line */}
            <div className="hidden sm:flex flex-col items-center gap-sm text-ink-muted select-none pointer-events-none w-10 shrink-0">
              <div className="w-[1px] h-20 bg-hairline" />
              <span className="text-ink-muted text-xs">✖</span>
              <span 
                className="font-code text-[9px] uppercase tracking-widest text-ink-muted whitespace-nowrap inline-block origin-center my-[60px]"
                style={{ transform: "rotate(90deg)" }}
              >
                AKSEN: MONOKROM
              </span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export { HeroSection as Hero };
