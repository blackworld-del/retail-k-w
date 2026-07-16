import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KeyDrop — Digital Keys, Zero Nonsense",
  description:
    "Grab genuine Windows & Office licenses at prices that won't make your wallet cry. Instant delivery, legit keys, no funny business.",
  keywords: [
    "Windows 11 key",
    "Office 2024",
    "digital license",
    "software keys",
    "cheap Windows",
    "Microsoft Office key",
  ],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🔑</text></svg>",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-cream text-ink`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}