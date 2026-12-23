import type { Metadata } from "next";
import MenuBar from "@/components/MenuBar";
import TopToolbar from "@/components/TopToolBar/TopToolBar";
import "./studio.css";

export const metadata: Metadata = {
  title: "Studio · WriteBuilder",
  description: "Plan events and draft your story in WriteBuilder.",
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="studio">
      <TopToolbar />
      <MenuBar />
      <main className="studio-content">{children}</main>
    </div>
  );
}
