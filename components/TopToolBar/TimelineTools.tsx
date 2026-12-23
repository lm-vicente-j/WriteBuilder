import { Magnet, LayoutGrid, ListFilter } from "lucide-react";
import { useUIStore } from "@/store/uiStore";
import { ToolButton } from "./ToolButton";

export function TimelineTools() {
  const snap = useUIStore((s) => s.snapToGrid);
  const setSnap = useUIStore((s) => s.setSnapToGrid);
  return (
    <>
      <ToolButton title="Automatic layout is in development">
        <LayoutGrid size={16} aria-hidden /> <span>Auto layout</span>
      </ToolButton>
      <ToolButton title="Filters are in development">
        <ListFilter size={16} aria-hidden /> <span>Filters</span>
      </ToolButton>
      <ToolButton
        title="Snap to grid"
        active={snap}
        onClick={() => setSnap(!snap)}
      >
        <Magnet size={16} aria-hidden /> <span>Snap</span>
      </ToolButton>
    </>
  );
}
