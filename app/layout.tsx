import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WriteBuilder — Plot and write your story",
  description:
    "Map story events on a visual timeline and draft your manuscript in an open-source writing studio by Kilyxe.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#0b1420] text-[#f5f7fa] flex flex-col antialiased selection:bg-[#0753f5]/35 selection:text-white">
        {children}
      </body>
    </html>
  );
}
