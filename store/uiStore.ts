import { create } from "zustand";

export type StoryEvent = {
  id: string;
  position: { x: number; y: number };
  data: { text: string };
};
export type Connection = { id: string; source: string; target: string };

interface UIStore {
  draft: string;
  setDraft: (draft: string) => void;
  nodes: StoryEvent[];
  edges: Connection[];
  setNodes: (update: (nodes: StoryEvent[]) => StoryEvent[]) => void;
  setEdges: (update: (edges: Connection[]) => Connection[]) => void;

  // Node editor
  gridColor: string;
  canvasColor: string;
  snapToGrid: boolean;
  setCanvasColor: (val: string) => void;
  setGridColor: (val: string) => void;
  setSnapToGrid: (val: boolean) => void;

  // Writing editor
  showNumbering: boolean;
  setShowNumbering: (val: boolean) => void;
}

export const useUIStore = create<UIStore>((set) => ({
  draft: "",
  setDraft: (draft) => set({ draft }),
  nodes: [
    {
      id: "node-1",
      position: { x: -240, y: -60 },
      data: { text: "Opening scene" },
    },
    {
      id: "node-2",
      position: { x: 60, y: -60 },
      data: { text: "Turning point" },
    },
  ],
  edges: [{ id: "edge-1", source: "node-1", target: "node-2" }],
  setNodes: (update) => set(({ nodes }) => ({ nodes: update(nodes) })),
  setEdges: (update) => set(({ edges }) => ({ edges: update(edges) })),
  canvasColor: "#0b1420",
  gridColor: "#304058",
  showNumbering: false,
  snapToGrid: true,
  setCanvasColor: (val) => set({ canvasColor: val }),
  setGridColor: (val) => set({ gridColor: val }),
  setSnapToGrid: (val) => set({ snapToGrid: val }),
  setShowNumbering: (val) => set({ showNumbering: val }),
}));
