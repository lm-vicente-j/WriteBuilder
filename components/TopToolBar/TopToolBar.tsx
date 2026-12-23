"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";

import { useUIStore } from "@/store/uiStore";

import { WriteTools } from "./WriteTools";
import { TimelineTools } from "./TimelineTools";

export default function TopToolbar() {
  const pathname = usePathname();
  const showNumbering = useUIStore((s) => s.showNumbering);
  const setShowNumbering = useUIStore((s) => s.setShowNumbering);
  const snapToGrid = useUIStore((s) => s.snapToGrid);
  const setSnapToGrid = useUIStore((s) => s.setSnapToGrid);

  if (pathname === "/" || pathname === "/app/settings") return null;

  return (
    <div className="relative z-30 isolate flex h-11 w-full shrink-0 items-center justify-between border-b border-[#344052] bg-[#101c2d] px-4 pointer-events-auto">
      <div className="flex min-w-0 items-center gap-2.5">
        <Image
          src="/writebuilder.svg"
          alt="WriteBuilder"
          width={20}
          height={20}
          className="shrink-0 rounded-[4px] bg-white p-0.5"
          priority
        />
        <span className="truncate text-[12px] font-medium text-[#f5f7fa]">
          untitled
        </span>
        <span className="kilyxe-status-label">Draft</span>
      </div>

      <div className="relative z-30 flex items-center gap-2">
        {pathname === "/app/write" && (
          <WriteTools showNumbering={showNumbering} setShowNumbering={setShowNumbering} />
        )}

        {pathname === "/app/timeline" && (
          <TimelineTools snapToGrid={snapToGrid} setSnapToGrid={setSnapToGrid}/>
        )}
      </div>
    </div>
  );
}
