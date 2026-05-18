import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SupabaseEnvBanner } from "@/components/SupabaseEnvBanner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ShortScript — YouTubeショート AI台本",
  description:
    "テーマ・ジャンルから30秒台本、タイトル、CTAを生成。Next.js + Supabase + OpenAI + Stripe。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth`}
    >
      <body className="flex min-h-full flex-col bg-zinc-950 text-zinc-50 antialiased">
        <SiteHeader />
        <SupabaseEnvBanner />
        <main className="flex flex-1 flex-col">{children}</main>
        <footer className="border-t border-zinc-900 py-8 text-center text-xs text-zinc-600">
          © {new Date().getFullYear()} ShortScript · 最小構成スターター
        </footer>
      </body>
    </html>
  );
}
