import type { Metadata } from "next";
import { Caveat, Inter, Rock_Salt, Syncopate } from "next/font/google";
import { event } from "@/lib/event";
import "./globals.css";

const display = Rock_Salt({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const script = Caveat({
  weight: "600",
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

const label = Syncopate({
  weight: "700",
  subsets: ["latin"],
  variable: "--font-label",
  display: "swap",
});

const body = Inter({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${event.name} · Register`,
  description: `${event.tagline}. ${event.dateLabel} at ${event.venue}.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${script.variable} ${label.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
