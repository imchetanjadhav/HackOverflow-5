import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import { EVENT_CONFIG } from "@/config/event";
import "./globals.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: EVENT_CONFIG.name,
  description: `${EVENT_CONFIG.name} — ${EVENT_CONFIG.duration} ${EVENT_CONFIG.mode} hackathon in ${EVENT_CONFIG.venue} (${EVENT_CONFIG.dates}).`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${inter.variable}`}>
      <body className="min-h-screen antialiased selection:bg-[var(--pink)] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-[var(--cyan)] focus:px-4 focus:py-2 focus:font-semibold focus:text-[#0a0614]"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
