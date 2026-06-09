"use client";

import React, { useState } from "react";
import { Mail, MapPin, Github, Linkedin, Twitter, Send, Check } from "lucide-react";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { motion, AnimatePresence } from "framer-motion";

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate network delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormData({ name: "", email: "", subject: "", message: "" });

      // Reset success screen after 5 seconds
      setTimeout(() => {
        setIsSent(false);
      }, 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-section border-t border-hairline relative">
      {/* Background spotlights */}
      <div className="absolute bottom-10 right-10 w-96 h-96 spotlight-cyan pointer-events-none" />

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="mb-xl">
          <p className="eyebrow mb-sm">Kontak</p>
          <h2 className="font-heading font-bold text-display-md text-ink tracking-[-1.5px]">
            Hubungi Saya
          </h2>
          <div className="title-accent" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-xl items-start">
          {/* Details side */}
          <div className="flex flex-col gap-md">
            <h3 className="font-heading text-headline text-ink mb-xxs">
              Mari membangun sesuatu yang luar biasa bersama.
            </h3>
            <p className="font-body text-body text-ink-muted leading-relaxed mb-sm">
              Apakah Anda ingin membangun sistem web berkinerja tinggi, merancang arsitektur komponen UI yang modular, atau mendiskusikan peluang kolaborasi pemrograman—pintu kontak saya selalu terbuka.
            </p>

            <ul className="space-y-md mb-md">
              <li className="flex items-center gap-md">
                <div className="w-12 h-12 bg-surface-1 border border-hairline/80 rounded-xl flex items-center justify-center text-accent-blue shadow-sm">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-heading text-[11px] text-ink-muted uppercase tracking-wider">Email</span>
                  <a href="mailto:contact@danarcahyadi.dev" className="font-body text-body font-semibold text-ink hover:text-accent-blue transition-colors">
                    contact@danarcahyadi.dev
                  </a>
                </div>
              </li>

              <li className="flex items-center gap-md">
                <div className="w-12 h-12 bg-surface-1 border border-hairline/80 rounded-xl flex items-center justify-center text-gradient-coral shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-heading text-[11px] text-ink-muted uppercase tracking-wider">Lokasi</span>
                  <span className="font-body text-body font-semibold text-ink">
                    Jawa Barat, Indonesia (Menerima Remote)
                  </span>
                </div>
              </li>
            </ul>

            {/* Social Buttons */}
            <div className="flex gap-sm">
              <a href="https://github.com/danar-cahyadi" target="_blank" rel="noopener noreferrer">
                <Button variant="icon">
                  <Github className="w-4 h-4" />
                </Button>
              </a>
              <a href="https://linkedin.com/in/danar-cahyadi" target="_blank" rel="noopener noreferrer">
                <Button variant="icon">
                  <Linkedin className="w-4 h-4" />
                </Button>
              </a>
              <a href="https://twitter.com/danarcahyadi" target="_blank" rel="noopener noreferrer">
                <Button variant="icon">
                  <Twitter className="w-4 h-4" />
                </Button>
              </a>
            </div>
          </div>

          {/* Form Card */}
          <Card variant="surface-1" className="relative p-0 overflow-hidden min-h-[440px] flex items-center justify-center">
            {/* Form layout */}
            <form onSubmit={handleSubmit} className={`p-lg w-full transition-opacity duration-300 ${isSent ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md mb-md">
                <div className="flex flex-col gap-xxs">
                  <label htmlFor="name" className="font-heading text-caption font-semibold text-ink-muted">Nama</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Nama Anda"
                    className="bg-surface-1 border border-hairline focus:border-accent-blue focus:ring-1 focus:ring-accent-blue/15 text-body text-ink px-md py-[10px] rounded-md outline-none transition-all duration-300 placeholder:text-ink-muted/50"
                  />
                </div>
                <div className="flex flex-col gap-xxs">
                  <label htmlFor="email" className="font-heading text-caption font-semibold text-ink-muted">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="email@anda.com"
                    className="bg-surface-1 border border-hairline focus:border-accent-blue focus:ring-1 focus:ring-accent-blue/15 text-body text-ink px-md py-[10px] rounded-md outline-none transition-all duration-300 placeholder:text-ink-muted/50"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-xxs mb-md">
                <label htmlFor="subject" className="font-heading text-caption font-semibold text-ink-muted">Subjek</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Kolaborasi Proyek"
                  className="bg-surface-1 border border-hairline focus:border-accent-blue focus:ring-1 focus:ring-accent-blue/15 text-body text-ink px-md py-[10px] rounded-md outline-none transition-all duration-300 placeholder:text-ink-muted/50"
                />
              </div>

              <div className="flex flex-col gap-xxs mb-lg">
                <label htmlFor="message" className="font-heading text-caption font-semibold text-ink-muted">Pesan</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tulis rencana atau detail proyek Anda di sini..."
                  className="bg-surface-1 border border-hairline focus:border-accent-blue focus:ring-1 focus:ring-accent-blue/15 text-body text-ink px-md py-[10px] rounded-md outline-none transition-all duration-300 resize-none placeholder:text-ink-muted/50"
                />
              </div>

              <Button
                variant="primary"
                type="submit"
                disabled={isSubmitting}
                className="w-full gap-xs py-[14px]"
              >
                <span>{isSubmitting ? "Mengirim..." : "Kirim Pesan"}</span>
                <Send className="w-4 h-4" />
              </Button>
            </form>

            {/* Success Overlay Screen */}
            <AnimatePresence>
              {isSent && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-surface-1 flex flex-col items-center justify-center text-center p-lg"
                >
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", damping: 15 }}
                    className="w-16 h-16 rounded-full bg-semantic-success/15 border-2 border-semantic-success text-semantic-success flex items-center justify-center mb-md"
                  >
                    <Check className="w-8 h-8" />
                  </motion.div>
                  <h3 className="font-heading text-headline text-ink mb-xxs">Pesan Terkirim!</h3>
                  <p className="font-body text-body-sm text-ink-muted max-w-[30ch]">
                    Terima kasih telah menghubungi saya. Saya akan membalas pesan Anda dalam waktu 24 jam.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        </div>
      </div>
    </section>
  );
};
