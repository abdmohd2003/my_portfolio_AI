import type { Metadata } from "next";
import { Exo_2, Orbitron, Share_Tech_Mono } from "next/font/google";
import { BootScreen } from "@/components/y2k/boot-screen";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  display: "swap",
});

const exo2 = Exo_2({
  variable: "--font-exo",
  subsets: ["latin"],
  display: "swap",
});

const shareTechMono = Share_Tech_Mono({
  variable: "--font-lcd",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Abdullah Muhammed | AI & Full Stack Developer",
    template: "%s | Abdullah Muhammed",
  },
  description:
    "Portfolio and product engineering showcase for Abdullah Muhammed, an AI & Full Stack Developer building modern web applications and AI-powered products.",
  openGraph: {
    title: "Abdullah Muhammed | AI & Full Stack Developer",
    description:
      "Portfolio and product engineering showcase for Abdullah Muhammed, an AI & Full Stack Developer building modern web applications and AI-powered products.",
    url: siteUrl,
    siteName: "Abdullah Muhammed",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdullah Muhammed | AI & Full Stack Developer",
    description:
      "Portfolio and product engineering showcase for Abdullah Muhammed, an AI & Full Stack Developer building modern web applications and AI-powered products.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${exo2.variable} ${shareTechMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ice font-sans text-ink">
        <BootScreen />

        {/* Fixed Y2K backdrop: floating glossy orbs + perspective grid floor */}
        <div className="y2k-bg" aria-hidden="true">
          <span className="y2k-orb y2k-orb--1" />
          <span className="y2k-orb y2k-orb--2" />
          <span className="y2k-orb y2k-orb--3" />
          <span className="y2k-grid" />
        </div>

        {children}
      </body>
    </html>
  );
}
