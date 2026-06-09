"use client";

/**
 * Header — Floating glassmorphism pill navigation.
 *
 * Design principles:
 * - Frosted glass pill floating above page content
 * - layoutId "nav-bubble" slides a solid black pill behind active/hovered link
 * - Route links (/projects, /blogs) use Next.js Link; anchor links (#section) use <a>
 * - Bahasa Indonesia navigation labels
 */

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// ─── Constants ────────────────────────────────────────────────────────────────

/** Nav items — isRoute=true means it navigates to a page, not a hash anchor */
const NAV_ITEMS = [
  { label: "Beranda",  href: "/",          isRoute: true  },
  { label: "Tentang",  href: "#about",     isRoute: false },
  { label: "Keahlian", href: "#skills",    isRoute: false },
  { label: "Proyek",   href: "/projects",  isRoute: true  },
  { label: "Blog",     href: "/blogs",     isRoute: true  },
  { label: "Kontak",   href: "#contact",   isRoute: false },
] as const;

const BUBBLE_SPRING  = { type: "spring", stiffness: 450, damping: 35 } as const;
const ENTRY_EASE     = [0.6, 0.01, 0.05, 0.95] as const;
const MOBILE_STAGGER = 0.065 as const;

export const Header: React.FC = () => {
  const pathname = usePathname();
  const isHome   = pathname === "/";

  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [hoveredLink,  setHoveredLink]  = useState<string | null>(null);
  const [activeLink,   setActiveLink]   = useState<string>("/");

  // Sync active link to current route
  useEffect(() => {
    if (pathname === "/projects") {
      setActiveLink("/projects");
    } else if (pathname === "/blogs") {
      setActiveLink("/blogs");
    } else if (pathname === "/") {
      setActiveLink("#");
    }
  }, [pathname]);

  // IntersectionObserver — only run on home page for hash sections
  useEffect(() => {
    if (!isHome) return;

    const sections = ["about", "skills", "projects", "blog", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            if (id) setActiveLink(`#${id}`);
          }
        });
      },
      { root: null, rootMargin: "-35% 0px -45% 0px", threshold: 0 }
    );

    const handleScrollTop = () => {
      if (window.scrollY < 120) setActiveLink("#");
    };
    window.addEventListener("scroll", handleScrollTop, { passive: true });

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollTop);
    };
  }, [isHome]);

  // Prevent body scroll behind mobile menu
  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  const closeMobile    = useCallback(() => setIsMobileOpen(false), []);
  const indicatorTarget = hoveredLink ?? activeLink;

  /** Render a single nav link — route or anchor */
  const renderNavLink = (
    item: typeof NAV_ITEMS[number],
    isTarget: boolean,
    extraClass?: string,
    onClick?: () => void,
  ) => {
    const sharedClass = [
      "relative px-sm py-xxs rounded-pill",
      "font-heading text-button font-bold uppercase tracking-wider",
      "transition-colors duration-[250ms] select-none text-[12px]",
      isTarget ? "text-canvas" : "text-ink",
      extraClass ?? "",
    ].join(" ");

    const bubble = isTarget ? (
      <motion.span
        layoutId="nav-bubble"
        className="absolute inset-0 rounded-pill bg-ink"
        style={{ zIndex: -1 }}
        transition={BUBBLE_SPRING}
      />
    ) : null;

    if (item.isRoute) {
      return (
        <Link
          key={item.href}
          href={item.href}
          onClick={onClick}
          onMouseEnter={() => setHoveredLink(item.href)}
          className={sharedClass}
        >
          {bubble}
          {item.label}
        </Link>
      );
    }

    // Anchor link — only works when on home page
    return (
      <a
        key={item.href}
        href={isHome ? item.href : `/${item.href}`}
        onClick={() => {
          setActiveLink(item.href);
          onClick?.();
        }}
        onMouseEnter={() => setHoveredLink(item.href)}
        className={sharedClass}
      >
        {bubble}
        {item.label}
      </a>
    );
  };

  return (
    <>
      {/* ── Floating Pill Header ──────────────────────────────────────────────── */}
      <motion.header
        role="banner"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0,   opacity: 1 }}
        transition={{ ease: ENTRY_EASE, duration: 0.75, delay: 0.1 }}
        className="fixed z-40 inset-x-0 top-0 flex justify-center pt-md pointer-events-none"
      >
        {/* Inner floating pill container */}
        <div
          className={[
            "pointer-events-auto",
            "flex items-center justify-between gap-xs",
            "h-[56px] px-md rounded-full",
            "header-frosted border border-hairline",
            "shadow-[0_4px_24px_rgba(43,39,37,0.10),0_1px_4px_rgba(43,39,37,0.06)]",
            "w-full max-w-[900px] mx-md",
          ].join(" ")}
        >
          {/* Logo */}
          <motion.div whileTap={{ scale: 0.97 }}>
            <Link
              href="/"
              aria-label="Danar Cahyadi — kembali ke atas"
              onClick={() => setActiveLink("/")}
              className="font-heading font-black text-[1rem] uppercase tracking-[-1.5px] text-ink select-none leading-none shrink-0"
            >
              Danar Cahyadi<span className="text-ink-muted">.</span>
            </Link>
          </motion.div>

          {/* Desktop Nav */}
          <nav
            role="navigation"
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-xxs"
            onMouseLeave={() => setHoveredLink(null)}
          >
            {NAV_ITEMS.map((item) => {
              const isTarget = indicatorTarget === item.href;
              return renderNavLink(item, isTarget);
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden sm:flex items-center gap-xs shrink-0">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={BUBBLE_SPRING}>
              <Link
                href={isHome ? "#contact" : "/#contact"}
                className="inline-flex items-center gap-xs font-heading text-[12px] font-bold uppercase tracking-wider bg-ink text-canvas rounded-pill px-md py-[7px] border border-hairline hover:bg-canvas hover:text-ink transition-colors duration-200"
              >
                Hubungi
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setIsMobileOpen(true)}
            aria-label="Buka menu navigasi"
            aria-expanded={isMobileOpen}
            aria-controls="mobile-nav"
            className="md:hidden text-ink w-9 h-9 border border-hairline rounded-full flex items-center justify-center hover:bg-surface-2 transition-colors"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </motion.header>

      {/* ── Mobile Navigation Overlay ────────────────────────────────────────── */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Scrim */}
            <motion.div
              key="mobile-scrim"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closeMobile}
              className="fixed inset-0 z-40 bg-ink/20 backdrop-blur-xs"
              aria-hidden="true"
            />

            {/* Full-screen panel */}
            <motion.div
              id="mobile-nav"
              key="mobile-panel"
              role="dialog"
              aria-label="Menu navigasi mobile"
              aria-modal="true"
              initial={{ clipPath: "inset(0 0 100% 0 round 0px)", opacity: 0.8 }}
              animate={{ clipPath: "inset(0 0 0% 0 round 0px)",   opacity: 1   }}
              exit={{   clipPath: "inset(0 0 100% 0 round 0px)",  opacity: 0   }}
              transition={{ duration: 0.45, ease: ENTRY_EASE }}
              className="fixed inset-x-0 top-0 z-50 bg-canvas border-b border-hairline flex flex-col justify-center items-center py-[80px]"
            >
              {/* Decorative background cross marks */}
              <span
                aria-hidden="true"
                className="absolute top-8 left-8 font-heading font-black text-headline text-ink-muted/10 select-none pointer-events-none"
              >
                ✖ SWISS SYSTEM
              </span>
              <span
                aria-hidden="true"
                className="absolute bottom-8 right-8 font-heading font-black text-headline text-ink-muted/10 select-none pointer-events-none"
              >
                DANAR CAHYADI ✖
              </span>

              {/* Close Button */}
              <button
                type="button"
                onClick={closeMobile}
                aria-label="Tutup menu navigasi"
                className="absolute top-lg right-lg w-10 h-10 rounded-full border border-hairline flex items-center justify-center text-ink hover:bg-surface-2 transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              {/* Links — staggered slide reveal */}
              <nav
                aria-label="Menu navigasi mobile"
                className="flex flex-col items-center gap-md relative z-10"
              >
                {NAV_ITEMS.map((item, idx) => {
                  const linkClass =
                    "font-heading font-black leading-none tracking-[-2px] text-ink hover:text-ink-muted transition-colors duration-200";
                  const style = { fontSize: "clamp(2rem, 6vw, 3.5rem)" };

                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      transition={{
                        delay: idx * MOBILE_STAGGER + 0.1,
                        duration: 0.4,
                        ease: ENTRY_EASE,
                      }}
                    >
                      {item.isRoute ? (
                        <Link href={item.href} onClick={closeMobile} className={linkClass} style={style}>
                          {item.label}
                        </Link>
                      ) : (
                        <a
                          href={isHome ? item.href : `/${item.href}`}
                          onClick={closeMobile}
                          className={linkClass}
                          style={style}
                        >
                          {item.label}
                        </a>
                      )}
                    </motion.div>
                  );
                })}
              </nav>

              {/* Bottom contact CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: NAV_ITEMS.length * MOBILE_STAGGER + 0.15,
                  duration: 0.35,
                  ease: ENTRY_EASE,
                }}
                className="mt-xl flex flex-col items-center gap-sm"
              >
                <Link
                  href={isHome ? "#contact" : "/#contact"}
                  onClick={closeMobile}
                  className="inline-flex items-center gap-xs font-heading text-[12px] font-bold uppercase tracking-wider bg-ink text-canvas rounded-pill px-xl py-md border border-hairline hover:bg-canvas hover:text-ink transition-colors"
                >
                  Hubungi Saya
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
