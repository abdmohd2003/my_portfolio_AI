import type { Metadata, Viewport } from "next";
import { Exo_2, Orbitron, Pixelify_Sans, Share_Tech_Mono, Silkscreen } from "next/font/google";
import { BootScreen } from "@/components/y2k/boot-screen";
import { AmbientStage } from "@/components/three/ambient-stage";
import { KittenCompanion } from "@/components/kitten/kitten-companion";
import { Dock } from "@/components/layout/dock";
import { ChatWidget } from "@/components/chat/chat-widget";
import { themeInitScript } from "@/components/theme/theme-preference";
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

// Pixel layer: soft pixel headings + blocky micro labels.
const pixelify = Pixelify_Sans({
  variable: "--font-pixel-sans",
  subsets: ["latin"],
  display: "swap",
});

const silkscreen = Silkscreen({
  variable: "--font-pixel-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// Tints the phone browser bar to match the page in each theme.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf4fd" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0914" },
  ],
};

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
      suppressHydrationWarning
      className={`${orbitron.variable} ${exo2.variable} ${shareTechMono.variable} ${pixelify.variable} ${silkscreen.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ice font-sans text-ink">
        {/* Applies the saved theme before paint, so there is no white flash. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />

        <BootScreen />

        {/* Fixed Y2K backdrop: WebGL depth field + glossy orbs */}
        <div className="y2k-bg" aria-hidden="true">
          <AmbientStage />
          <span className="y2k-orb y2k-orb--1" />
          <span className="y2k-orb y2k-orb--2" />
          <span className="y2k-orb y2k-orb--3" />
        </div>

        {children}

        {/* Persistent pixel cat: own sprite layer, never captures pointers */}
        <KittenCompanion />

        {/* Site-wide bottom dock + assistant, so every page keeps navigation */}
        <ChatWidget />
        <Dock />
      </body>
    </html>
  );
}
