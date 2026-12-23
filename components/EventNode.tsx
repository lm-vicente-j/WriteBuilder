"use client";

import { Plus } from "lucide-react";
import type { StoryEvent as Node } from "@/store/uiStore";

interface EventNodeProps {
  node: Node;
  zoom: number;
  updateNodePosition: (id: string, x: number, y: number) => void;
  gridSize: number;
  nodeWidth: number;
  nodeHeight: number;
  snapToGrid: boolean;
  addNodeHandler: (xDirection: number, originNode: Node) => void;
  onPortDragStart: (
    nodeId: string,
    port: "left" | "right",
    clientX: number,
    clientY: number,
  ) => void;
}

const DRAG_THRESHOLD = 5;

export default function EventNode({
  node,
  zoom,
  updateNodePosition,
  gridSize,
  nodeWidth,
  nodeHeight,
  snapToGrid,
  addNodeHandler,
  onPortDragStart,
}: EventNodeProps) {
  const handlePointerDown = (e: React.PointerEvent) => {
    e.stopPropagation();

    const startX = e.clientX;
    const startY = e.clientY;
    const initialNodeX = node.position.x;
    const initialNodeY = node.position.y;

    const handlePointerMove = (moveEvent: PointerEvent) => {
      const deltaX = (moveEvent.clientX - startX) / zoom;
      const deltaY = (moveEvent.clientY - startY) / zoom;
      const rawX = initialNodeX + deltaX;
      const rawY = initialNodeY + deltaY;
      const snappedX = snapToGrid
        ? Math.round(rawX / gridSize) * gridSize
        : rawX;
      const snappedY = snapToGrid
        ? Math.round(rawY / gridSize) * gridSize
        : rawY;
      updateNodePosition(node.id, snappedX, snappedY);
    };

    const handlePointerUp = () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("pointercancel", handlePointerUp);
    };

    document.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("pointerup", handlePointerUp);
    document.addEventListener("pointercancel", handlePointerUp);
  };

  const handlePortPointerDown = (
    port: "left" | "right",
    e: React.PointerEvent,
  ) => {
    e.stopPropagation();

    const startX = e.clientX;
    const startY = e.clientY;
    let dragCommitted = false;

    const handleMove = (moveEvent: PointerEvent) => {
      if (dragCommitted) return;
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      if (Math.sqrt(dx * dx + dy * dy) > DRAG_THRESHOLD) {
        dragCommitted = true;
        onPortDragStart(node.id, port, moveEvent.clientX, moveEvent.clientY);
        cleanup();
      }
    };

    const handleUp = () => {
      if (!dragCommitted) {
        if (port === "right") addNodeHandler(1, node);
        else addNodeHandler(-1, node);
      }
      cleanup();
    };

    const cleanup = () => {
      document.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerup", handleUp);
      document.removeEventListener("pointercancel", cleanup);
    };

    document.addEventListener("pointermove", handleMove);
    document.addEventListener("pointerup", handleUp);
    document.addEventListener("pointercancel", cleanup);
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      style={{
        position: "absolute",
        transform: `translate(${node.position.x}px, ${node.position.y}px)`,
        width: `${nodeWidth}px`,
        height: `${nodeHeight}px`,
        overflow: "visible",
      }}
      className="cursor-grab active:cursor-grabbing select-none"
    >
      <div className="story-event">
        <span>Event {node.id.split("-").pop()?.padStart(2, "0")}</span>
        <strong>{node.data.text}</strong>
      </div>
      {(["left", "right"] as const).map((port) => {
        const label =
          "Add event " +
          (port === "left" ? "before " : "after ") +
          node.data.text;
        return (
          <button
            type="button"
            className="event-port"
            key={port}
            data-node-id={node.id}
            data-port={port}
            title={label}
            aria-label={label}
            onPointerDown={(e) => handlePortPointerDown(port, e)}
            onClick={(e) => {
              if (e.detail === 0)
                addNodeHandler(port === "right" ? 1 : -1, node);
            }}
          >
            <Plus size={14} aria-hidden />
          </button>
        );
      })}
    </div>
  );
}
