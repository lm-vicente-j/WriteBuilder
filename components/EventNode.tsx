'use client';

import { useState } from "react";

export type Node = {id: string, position: {x:number, y:number}, data:{text:string}};
export type Edge = {id: string, source: string, target: string};

interface EventNodeProps {
  node: Node;
  zoom: number;
  updateNodePosition: (id: string, x: number, y: number) => void;
  gridSize: number;
  nodeWidth: number;
  nodeHeight: number;
  snapToGrid: boolean;
  addNodeHandler: (xDirection: number, originNode: Node) => void;
  onPortDragStart: (nodeId: string, port: 'left' | 'right', clientX: number, clientY: number) => void;
}

const DRAG_THRESHOLD = 5;

export default function EventNode({
  node, zoom, updateNodePosition, gridSize, nodeWidth, nodeHeight,
  snapToGrid, addNodeHandler, onPortDragStart
}: EventNodeProps) {

  const [showPorts, setShowPorts] = useState(false);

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
      const snappedX = snapToGrid ? Math.round(rawX / gridSize) * gridSize : rawX;
      const snappedY = snapToGrid ? Math.round(rawY / gridSize) * gridSize : rawY;
      updateNodePosition(node.id, snappedX, snappedY);
    };

    const handlePointerUp = () => {
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerup', handlePointerUp);
    };

    document.addEventListener('pointermove', handlePointerMove);
    document.addEventListener('pointerup', handlePointerUp);
  };

  const handlePortPointerDown = (port: 'left' | 'right', e: React.PointerEvent) => {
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
        if (port === 'right') addNodeHandler(1, node);
        else addNodeHandler(-1, node);
      }
      cleanup();
    };

    const cleanup = () => {
      document.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerup', handleUp);
    };

    document.addEventListener('pointermove', handleMove);
    document.addEventListener('pointerup', handleUp);
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerEnter={() => setShowPorts(true)}
      onPointerLeave={() => setShowPorts(false)}
      style={{
        position: 'absolute',
        transform: `translate(${node.position.x}px, ${node.position.y}px)`,
        width: `${nodeWidth}px`,
        height: `${nodeHeight}px`,
        overflow: 'visible',
      }}
      className="group cursor-grab active:cursor-grabbing select-none"
    >
      <div className="w-full h-full bg-[#101c2d] hover:bg-[#162438] border border-[#344052] border-t-[3px] border-t-[var(--kilyxe-action)] rounded-[8px] shadow-[0_10px_24px_-8px_rgba(0,0,0,0.65)] p-4 flex items-center justify-center transition-colors">
        <span className="font-semibold text-sm tracking-[-0.02em] text-[#f5f7fa]">
          {node.data.text}
        </span>
      </div>

      {/* Left port */}
      <div
        role="button"
        tabIndex={0}
        aria-label={`Add or connect previous event from ${node.data.text}`}
        data-node-id={node.id}
        data-port="left"
        onPointerDown={(e) => handlePortPointerDown('left', e)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.stopPropagation();
            addNodeHandler(-1, node);
          }
        }}
        className={`cursor-crosshair z-10 flex justify-center items-center absolute -left-2.5 top-1/2 -translate-y-1/2 w-5 h-5 bg-[#162438] text-[#7cdbd2] rounded-full border border-[#526075] shadow-sm hover:bg-[var(--kilyxe-action)] hover:text-white focus-visible:bg-[var(--kilyxe-action)] focus-visible:text-white active:bg-[var(--kilyxe-action-hover)] transition-opacity transition-colors ${
          showPorts ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none group-focus-within:opacity-100 group-focus-within:pointer-events-auto'
        }`}
      >
        <span className="text-current leading-none mb-0.5 pointer-events-none">+</span>
      </div>

      {/* Right port */}
      <div
        role="button"
        tabIndex={0}
        aria-label={`Add or connect next event from ${node.data.text}`}
        data-node-id={node.id}
        data-port="right"
        onPointerDown={(e) => handlePortPointerDown('right', e)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.stopPropagation();
            addNodeHandler(1, node);
          }
        }}
        className={`cursor-crosshair z-10 flex justify-center items-center absolute -right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 bg-[#162438] text-[#7cdbd2] rounded-full border border-[#526075] shadow-sm hover:bg-[var(--kilyxe-action)] hover:text-white focus-visible:bg-[var(--kilyxe-action)] focus-visible:text-white active:bg-[var(--kilyxe-action-hover)] transition-opacity transition-colors ${
          showPorts ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none group-focus-within:opacity-100 group-focus-within:pointer-events-auto'
        }`}
      >
        <span className="text-current leading-none mb-0.5 pointer-events-none">+</span>
      </div>
    </div>
  );
}
