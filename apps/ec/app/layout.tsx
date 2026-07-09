import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { JotaiProvider } from "./jotai-provider";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Harusame.dev Store",
  description: "Harusame.dev オフィシャルTシャツ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <JotaiProvider>
          <div className="relative flex min-h-screen flex-col bg-white text-zinc-900">
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 opacity-60"
              style={{
                backgroundImage:
                  "radial-gradient(circle, #d4d4d8 1px, transparent 1px)",
                backgroundSize: "28px 28px",
                maskImage: "linear-gradient(to bottom, black, transparent 70%)",
              }}
            />
            <SiteHeader />
            <main className="relative mx-auto w-full max-w-5xl flex-1 px-6 pb-24">
              {children}
            </main>
            <SiteFooter />
          </div>
        </JotaiProvider>
      </body>
    </html>
  );
}
