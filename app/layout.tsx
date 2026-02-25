import "./globals.css";
import type { Metadata } from "next";
import Header from "./_components/header";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata: Metadata = {
  title: "The Housing Strategist",
  description:
    "Understanding how housing works — and how to win intelligently. Calm, data-driven guidance for homebuyers.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        <Header />
        <main>{children}</main>
        <SpeedInsights />
      </body>
    </html>
  );
}