"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CircleHelp } from "lucide-react";
import { Brand } from "../SiteHeader";
import { WriteTools } from "./WriteTools";
import { TimelineTools } from "./TimelineTools";

export default function TopToolbar() {
  const pathname = usePathname();
  const section = pathname.split("/")[2] || "dashboard";

  return (
    <header className="studio-header">
      <Brand />
      <span className="section-name">{section}</span>
      <div className="studio-tools">
        {section === "write" && <WriteTools />}
        {section === "timeline" && <TimelineTools />}
        <Link
          className="text-link"
          title="User guide"
          aria-label="User guide"
          href={"/user-guide#" + section}
        >
          <CircleHelp size={18} aria-hidden />
        </Link>
      </div>
    </header>
  );
}
