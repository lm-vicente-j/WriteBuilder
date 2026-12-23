"use client";

import EditorCanvas from "@/components/EditorCanvas";
import { useUIStore } from "@/store/uiStore";

export default function Timeline() {
  const { gridColor, canvasColor, snapToGrid } = useUIStore();
  return (
    <EditorCanvas
      snapToGrid={snapToGrid}
      gridColor={gridColor}
      canvasColor={canvasColor}
    />
  );
}
