import React from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/features/hero/Hero";
import { About } from "@/features/about/About";
import { Skills } from "@/features/skills/Skills";
import { Projects } from "@/features/projects/Projects";
import { Timeline } from "@/features/timeline/Timeline";
import { Blogs } from "@/features/blogs/Blogs";
import { Contact } from "@/features/contact/Contact";

const NAV_LINKS = [
  { label: "Tentang", href: "#about" },
  { label: "Proyek", href: "#projects" },
  { label: "Blog", href: "#blog" },
  { label: "Pengalaman", href: "#experience" },
  { label: "Kontak", href: "#contact" },
] as const;

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Header */}
      <Header />

      {/* Main content */}
      <main className="relative z-10 flex flex-col bg-canvas">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Blogs />
        <Contact />
      </main>

      {/* Footer — dense caption grid matching DESIGN.md footer spec */}
      <footer className="border-t border-hairline bg-canvas py-xl relative z-10 select-none">
        <div className="container">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-lg">
            {/* Logo / brand */}
            <div>
              <a
                href="#"
                className="font-heading font-black text-[1.4rem] tracking-[-1px] text-ink hover:text-ink-muted transition-colors leading-none uppercase"
                aria-label="Kembali ke atas"
              >
                Danar Cahyadi<span className="text-ink-muted">.</span>
              </a>
              <p className="font-body text-caption text-ink-muted mt-xs max-w-[36ch] leading-relaxed">
                Developer Kode &amp; Sistem Desain — Jawa Barat, Indonesia.
              </p>
            </div>

            {/* Nav links */}
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-md">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-heading text-caption text-ink-muted hover:text-ink transition-colors uppercase tracking-wider text-[11px] font-bold"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Bottom rule */}
          <div className="border-t border-hairline mt-xl pt-md flex flex-col sm:flex-row items-center justify-between gap-xs">
            <p className="font-heading text-micro text-ink-muted">
              &copy; 2026 Danar Cahyadi. Hak Cipta Dilindungi.
            </p>
            <p className="font-heading font-bold text-micro text-ink-muted uppercase tracking-widest">
              Sistem Desain Swiss ✖ Next.js &amp; Tailwind
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
