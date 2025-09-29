import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { Analytics } from "@vercel/analytics/react";
import Head from "next/head";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://your-portfolio.com"),
  alternates: {
    canonical: "https://your-portfolio.com",
  },
  title: "Nikhil Ghind - Portfolio",
  description:
    "Nikhil Ghind is a software engineer & developer.",
  keywords:
    "Portfolio, Software Engineer, Developer, Java, Spring Boot, Backend Development, Web, Technology, Software Architecture, Microservices",
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    locale: "en_US",
    siteName: "Nikhil Ghind Portfolio",
    type: "website",
    title: "Nikhil Ghind Portfolio",
    description:
      "Nikhil Ghind is a software engineer & developer.",
    url: "https://your-portfolio.com",
    images: [
      {
        url: "./og-large-meik-2.jpg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nikhil Ghind Portfolio",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
