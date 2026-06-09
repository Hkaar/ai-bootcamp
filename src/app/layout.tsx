import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// ─── Font Loading ─────────────────────────────────────────────────────────────
// Fonts are mapped to CSS variables used in tailwind.config.ts & globals.css.
// Space Grotesk substitutes GT Walsheim — geometric, confident display face.
const inter = Inter({
  subsets:  ["latin"],
  variable: "--font-body",        // maps to --font-body in tailwind.config
  display:  "swap",
  preload:  true,
  // Load all weights used by the type scale
  weight: ["400", "500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  subsets:  ["latin"],
  variable: "--font-heading",     // maps to --font-heading in tailwind.config
  display:  "swap",
  preload:  true,
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets:  ["latin"],
  variable: "--font-code",        // maps to --font-code in tailwind.config
  display:  "swap",
  preload:  false,                // code font — non-critical, defer
  weight: ["400", "500"],
});

// ─── SEO Metadata ─────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: {
    default:  "Jane Doe — Frontend Engineer & UI Designer",
    template: "%s | Jane Doe",
  },
  description:
    "Swiss-editorial portfolio of Jane Doe — senior frontend engineer specialising in Next.js, TypeScript, motion-first design, and premium UI systems.",
  keywords: [
    "frontend engineer",
    "UI designer",
    "Next.js",
    "TypeScript",
    "React",
    "portfolio",
    "web developer",
  ],
  authors: [{ name: "Jane Doe" }],
  creator: "Jane Doe",
  openGraph: {
    type:      "website",
    locale:    "en_US",
    title:     "Jane Doe — Frontend Engineer & UI Designer",
    description:
      "Swiss-editorial portfolio showcasing advanced Next.js, TypeScript, Tailwind, and motion-first engineering.",
    siteName: "Jane Doe Portfolio",
  },
  twitter: {
    card:    "summary_large_image",
    title:   "Jane Doe — Frontend Engineer & UI Designer",
    description:
      "Swiss-editorial portfolio showcasing advanced frontend engineering and premium UI design.",
    creator: "@yourusername",
  },
  robots: {
    index:  true,
    follow: true,
  },
};

// ─── Viewport ─────────────────────────────────────────────────────────────────
export const viewport: Viewport = {
  themeColor:    "#090909",        // canvas color — matches system chrome tint
  colorScheme:   "dark",
  width:         "device-width",
  initialScale:  1,
  maximumScale:  5,
};

// ─── Root Layout ──────────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const fontClasses = [
    inter.variable,
    spaceGrotesk.variable,
    jetbrainsMono.variable,
  ].join(" ");

  return (
    <html
      lang="en"
      className="scroll-smooth"
      suppressHydrationWarning
    >
      <head>
        {/*
          Preconnect to Google Fonts CDN — reduces font load latency.
          next/font handles the actual @font-face injection; this just
          warms the connection for any residual resource fetches.
        */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>

      <body className={`${fontClasses} bg-canvas text-ink`}>
        {/*
          Noise texture overlay — fixed, pointer-events-none, lowest z-index.
          Adds the subtle grain that gives dark canvas its premium tactility.
          Defined in globals.css @layer components (.bg-noise).
        */}
        <div
          className="bg-noise fixed inset-0 pointer-events-none z-0"
          aria-hidden="true"
        />

        {/*
          Root content wrapper — sits above noise layer (z-10).
          All page content renders inside this shell.
        */}
        <div className="relative z-10 isolate">
          {children}
        </div>
      </body>
    </html>
  );
}
