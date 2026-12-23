import type { Metadata } from "next";
import "../globals.css";
import MenuBar from "@/components/MenuBar";
import TopToolbar from "@/components/TopToolBar/TopToolBar";

export const metadata: Metadata = {
  title: "Studio · WriteBuilder",
  description: "Plan events and draft your story in WriteBuilder.",
};

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="h-screen overflow-hidden flex flex-col bg-[#0b1420] text-[#f5f7fa]">
      <MenuBar />
      <TopToolbar />
      <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
        {children}
      </div>
    </div>
  );
}
