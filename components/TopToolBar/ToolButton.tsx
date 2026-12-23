import type { ReactNode } from "react";

export function ToolButton({
  title,
  active,
  onClick,
  children,
}: {
  title: string;
  active?: boolean;
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      aria-pressed={active}
      disabled={!onClick}
      onClick={onClick}
      className="button tool"
    >
      {children}
    </button>
  );
}
