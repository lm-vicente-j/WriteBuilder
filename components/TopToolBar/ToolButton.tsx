import type { ReactNode } from "react";

const BASE_BTN =
  "inline-flex items-center gap-1.5 h-7 px-2.5 rounded-[2px] text-[11px] font-medium tracking-wide transition-all duration-150 border outline-none cursor-pointer pointer-events-auto focus-visible:ring-2 focus-visible:ring-[#78c5ff]";

const INACTIVE_BTN = `${BASE_BTN} bg-transparent border-[#344052] text-[#c5d0df] hover:text-white hover:border-[#7c899c] hover:bg-[#26364c]`;
const ACTIVE_BTN = `${BASE_BTN} bg-[#0753f5] border-[#0753f5] text-white`;

export function ToolButton({
  title,
  active = false,
  onClick,
  children,
}: {
  title: string;
  active?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className={active ? ACTIVE_BTN : INACTIVE_BTN}
    >
      {children}
    </button>
  );
}
