import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Source_Serif_4 } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { profile } from "@/content/profile";
import { Backdrop } from "@/components/site/backdrop";
import { BackToTop } from "@/components/site/back-to-top";
import { Chat } from "@/components/site/chat";

/**
 * The three families the source site self-hosts:
 *   Inter          — UI + headings
 *   JetBrains Mono — labels, metrics, terminal surfaces
 *   Source Serif 4 — long-form essay body
 * next/font self-hosts these at build time (no runtime CDN request).
 */
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const description = `${profile.name} — ${profile.role}.`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  alternates: { canonical: "/" },
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s · ${profile.name}`,
  },
  description,
  icons: { icon: "/favicon.svg" },
  openGraph: {
    locale: "en_US",
    type: "website",
    siteName: profile.name,
    title: `${profile.name} — ${profile.role}`,
    description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.role}`,
    description,
  },
};

/** Dark is the design's default, so the browser chrome matches it. */
export const viewport: Viewport = {
  themeColor: "#030303",
};

/**
 * Applies a stored light-theme preference before first paint. Without this the
 * page would render dark and then flip, since the class lives on <html>.
 * Dark is the default: we only ever ADD the class, never remove it.
 */
const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.add("light")}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${sourceSerif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-toast focus:border focus:border-line/20 focus:bg-surface focus:px-4 focus:py-2 focus:text-small"
        >
          Skip to content
        </a>
        <Backdrop />
        {children}
        <Chat />
        <BackToTop />
        <Analytics />
      </body>
    </html>
  );
}
