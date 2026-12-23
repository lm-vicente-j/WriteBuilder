import type { ReactNode } from "react";

const BASE_BTN =
  "inline-flex items-center gap-2 h-8 px-3 rounded-[5px] text-xs font-medium tracking-normal transition-colors duration-150 border outline-none cursor-pointer pointer-events-auto";

const INACTIVE_BTN = `${BASE_BTN} bg-transparent border-[#344052] text-[#c5d0df] hover:bg-[#162438] hover:text-white focus-visible:bg-[var(--kilyxe-focus-surface)] focus-visible:text-white active:bg-[#26364c]`;
const ACTIVE_BTN = `${BASE_BTN} bg-[var(--kilyxe-action)] border-transparent text-white hover:bg-[var(--kilyxe-action-hover)] focus-visible:bg-[var(--kilyxe-action-hover)] active:bg-[#053aa8]`;

export function ToolButton({
  title,
  active = false,
  toggle = false,
  onClick,
  children,
}: {
  title: string;
  active?: boolean;
  toggle?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      title={title}
      aria-pressed={toggle ? active : undefined}
      onClick={onClick}
      className={active ? ACTIVE_BTN : INACTIVE_BTN}
    >
      {children}
    </button>
  );
}
