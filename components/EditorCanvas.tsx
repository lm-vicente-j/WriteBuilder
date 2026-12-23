"use client";

import {
  useState,
  useCallback,
  useEffect,
  useRef,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Edge from "./Edge";
import EventNode from "./EventNode";
import { useUIStore, type StoryEvent as Node } from "@/store/uiStore";
import { Plus, Maximize } from "lucide-react";

interface EditorCanvasProps {
  snapToGrid: boolean;
  gridColor: string;
  canvasColor: string;
}

interface PendingEdge {
  sourceId: string;
  sourcePort: "left" | "right";
  currentX: number;
  currentY: number;
  snapTargetId: string | null;
  snapTargetPort: "left" | "right" | null;
}

const GRID_SIZE = 30;
const NODE_WIDTH = GRID_SIZE * 6;
const NODE_HEIGHT = GRID_SIZE * 3;

export default function EditorCanvas({
  snapToGrid,
  gridColor,
  canvasColor,
}: EditorCanvasProps) {
  const { nodes, edges, setNodes, setEdges } = useUIStore();
  const [transform, setTransform] = useState({ x: 0, y: 0, zoom: 1 });
  const transformRef = useRef(transform);
  useEffect(() => {
    transformRef.current = transform;
  }, [transform]);

  const containerRef = useRef<HTMLDivElement>(null);

  const fit = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const { width, height } = container.getBoundingClientRect();
    const points = useUIStore.getState().nodes.map((n) => n.position);
    const x1 = Math.min(...points.map((p) => p.x));
    const y1 = Math.min(...points.map((p) => p.y));
    const x2 = Math.max(...points.map((p) => p.x)) + NODE_WIDTH;
    const y2 = Math.max(...points.map((p) => p.y)) + NODE_HEIGHT;
    const zoom = Math.max(
      0.1,
      Math.min(1, (width - 56) / (x2 - x1), (height - 132) / (y2 - y1)),
    );
    setTransform({
      x: (width - (x1 + x2) * zoom) / 2,
      y: (height - (y1 + y2) * zoom) / 2,
      zoom,
    });
  }, []);

  useEffect(() => {
    const observer = new ResizeObserver(fit);
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [fit]);

  const [isDragging, setIsDragging] = useState(false);
  const [pendingEdge, setPendingEdge] = useState<PendingEdge | null>(null);

  const screenToCanvas = useCallback((screenX: number, screenY: number) => {
    const rect = containerRef.current!.getBoundingClientRect();
    const t = transformRef.current;
    return {
      x: (screenX - rect.left - t.x) / t.zoom,
      y: (screenY - rect.top - t.y) / t.zoom,
    };
  }, []);

  const portUnderPoint = (
    clientX: number,
    clientY: number,
  ): HTMLElement | null => {
    const el = document.elementFromPoint(clientX, clientY);
    if (!el) return null;
    // Resolve the button even when its icon is under the pointer.
    const port = (el as HTMLElement).closest(
      "[data-port]",
    ) as HTMLElement | null;
    return port;
  };

  const updateNodePosition = useCallback(
    (id: string, x: number, y: number) => {
      setNodes((prev) =>
        prev.map((node) =>
          node.id === id ? { ...node, position: { x, y } } : node,
        ),
      );
    },
    [setNodes],
  );

  const handlePointerDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (e.button !== 0 && e.button !== 1) return;
      // Only pan on the canvas background — never steal clicks from the toolbar or nodes.
      if (e.target !== e.currentTarget) return;
      setIsDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    [],
  );

  const handlePointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (!isDragging) return;
      setTransform((prev) => ({
        ...prev,
        x: prev.x + e.movementX,
        y: prev.y + e.movementY,
      }));
    },
    [isDragging],
  );

  const handlePointerUp = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      setIsDragging(false);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    },
    [],
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      setTransform((prev) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left,
          y = e.clientY - rect.top;
        const zoom = Math.max(
          0.1,
          Math.min(3, prev.zoom * Math.exp(-e.deltaY * 0.001)),
        );
        return {
          x: x - ((x - prev.x) * zoom) / prev.zoom,
          y: y - ((y - prev.y) * zoom) / prev.zoom,
          zoom,
        };
      });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const addNode = (direction: number, origin: Node) => {
    const id = "node-" + (nodes.length + 1);
    const position = {
      x: origin.position.x + (NODE_WIDTH + 4 * GRID_SIZE) * direction,
      y: origin.position.y,
    };
    while (
      nodes.some(
        (n) => n.position.x === position.x && n.position.y === position.y,
      )
    ) {
      position.y += NODE_HEIGHT + GRID_SIZE;
    }
    setNodes((prev) => [
      ...prev,
      { id, position, data: { text: "New event" } },
    ]);
    setEdges((prev) => [
      ...prev,
      {
        id: "edge-" + (prev.length + 1),
        source: direction > 0 ? origin.id : id,
        target: direction > 0 ? id : origin.id,
      },
    ]);
    fit();
  };

  const handlePortDragStart = useCallback(
    (
      nodeId: string,
      port: "left" | "right",
      clientX: number,
      clientY: number,
    ) => {
      const canvasPos = screenToCanvas(clientX, clientY);

      setPendingEdge({
        sourceId: nodeId,
        sourcePort: port,
        currentX: canvasPos.x,
        currentY: canvasPos.y,
        snapTargetId: null,
        snapTargetPort: null,
      });

      const handleMove = (moveEvent: PointerEvent) => {
        const c = screenToCanvas(moveEvent.clientX, moveEvent.clientY);
        const portEl = portUnderPoint(moveEvent.clientX, moveEvent.clientY);
        const hoveredNodeId = portEl?.getAttribute("data-node-id") ?? null;
        const hoveredPort = (portEl?.getAttribute("data-port") ?? null) as
          "left" | "right" | null;

        setPendingEdge((prev) =>
          prev
            ? {
                ...prev,
                currentX: c.x,
                currentY: c.y,
                snapTargetId:
                  hoveredNodeId !== prev.sourceId ? hoveredNodeId : null,
                snapTargetPort:
                  hoveredNodeId !== prev.sourceId ? hoveredPort : null,
              }
            : null,
        );
      };

      const cancel = () => {
        document.removeEventListener("pointermove", handleMove);
        document.removeEventListener("pointerup", handleUp);
        document.removeEventListener("pointercancel", cancel);
        setPendingEdge(null);
      };
      const handleUp = (upEvent: PointerEvent) => {
        cancel();

        const portEl = portUnderPoint(upEvent.clientX, upEvent.clientY);
        const targetNodeId = portEl?.getAttribute("data-node-id") ?? null;

        if (targetNodeId && targetNodeId !== nodeId) {
          // Determine edge direction: right-port is "out", left-port is "in"
          // Always store as source→target (left-to-right = outgoing→incoming)
          const sourceIsDragger = port === "right";
          const newEdge = {
            id: "edge-" + (useUIStore.getState().edges.length + 1),
            source: sourceIsDragger ? nodeId : targetNodeId,
            target: sourceIsDragger ? targetNodeId : nodeId,
          };
          setEdges((prev) => [...prev, newEdge]);
        }
      };

      document.addEventListener("pointercancel", cancel);
      document.addEventListener("pointermove", handleMove);
      document.addEventListener("pointerup", handleUp);
    },
    [screenToCanvas, setEdges],
  );

  const scaledGridSize = GRID_SIZE * transform.zoom;

  const getPendingEdgeGeometry = () => {
    if (!pendingEdge) return null;
    const sourceNode = nodes.find((n) => n.id === pendingEdge.sourceId);
    if (!sourceNode) return null;

    const startX =
      pendingEdge.sourcePort === "right"
        ? sourceNode.position.x + NODE_WIDTH
        : sourceNode.position.x;
    const startY = sourceNode.position.y + NODE_HEIGHT / 2;

    // Snap endpoint to target port if hovering over one
    let endX = pendingEdge.currentX;
    let endY = pendingEdge.currentY;
    if (pendingEdge.snapTargetId && pendingEdge.snapTargetPort) {
      const targetNode = nodes.find((n) => n.id === pendingEdge.snapTargetId);
      if (targetNode) {
        endX =
          pendingEdge.snapTargetPort === "right"
            ? targetNode.position.x + NODE_WIDTH
            : targetNode.position.x;
        endY = targetNode.position.y + NODE_HEIGHT / 2;
      }
    }

    return { startX, startY, endX, endY };
  };

  const pendingGeo = getPendingEdgeGeometry();

  return (
    <>
      <div className="canvas-actions">
        <button
          className="button primary"
          onClick={() => addNode(1, nodes[nodes.length - 1])}
        >
          <Plus size={16} aria-hidden />
          Add event
        </button>
        <button className="button" onClick={fit}>
          <Maximize size={16} aria-hidden />
          Fit
        </button>
        <output>{Math.round(transform.zoom * 100)}%</output>
      </div>
      <div
        ref={containerRef}
        className={`absolute inset-0 z-0 ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
        style={{
          overflow: "hidden",
          touchAction: "none",
          backgroundColor: canvasColor,
          backgroundImage: `radial-gradient(circle at 1px 1px, ${gridColor} 1px, transparent 1px)`,
          backgroundSize: `${scaledGridSize}px ${scaledGridSize}px`,
          backgroundPosition: `${transform.x}px ${transform.y}px`,
          cursor: pendingEdge ? "crosshair" : undefined,
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onLostPointerCapture={handlePointerUp}
      >
        <svg
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
            overflow: "visible",
          }}
        >
          <g
            transform={`translate(${transform.x}, ${transform.y}) scale(${transform.zoom})`}
          >
            {/* Committed edges */}
            {edges.map((edge) => {
              const sourceNode = nodes.find((n) => n.id === edge.source);
              const targetNode = nodes.find((n) => n.id === edge.target);
              if (!sourceNode || !targetNode) return null;

              const startX = sourceNode.position.x + NODE_WIDTH;
              const startY = sourceNode.position.y + NODE_HEIGHT / 2;
              const endX = targetNode.position.x;
              const endY = targetNode.position.y + NODE_HEIGHT / 2;

              return (
                <Edge
                  key={edge.id}
                  startX={startX}
                  startY={startY}
                  endX={endX}
                  endY={endY}
                />
              );
            })}

            {pendingGeo && (
              <Edge
                startX={pendingGeo.startX}
                startY={pendingGeo.startY}
                endX={pendingGeo.endX}
                endY={pendingGeo.endY}
                preview
              />
            )}
          </g>
        </svg>

        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 0,
            height: 0,
            overflow: "visible",
            pointerEvents: "none",
            transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.zoom})`,
            transformOrigin: "0 0",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: 0,
              height: 0,
              overflow: "visible",
              pointerEvents: "auto",
            }}
          >
            {nodes.map((node) => (
              <EventNode
                key={node.id}
                node={node}
                zoom={transform.zoom}
                updateNodePosition={updateNodePosition}
                gridSize={GRID_SIZE}
                nodeHeight={NODE_HEIGHT}
                nodeWidth={NODE_WIDTH}
                snapToGrid={snapToGrid}
                addNodeHandler={addNode}
                onPortDragStart={handlePortDragStart}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="canvas-help">
        Drag events to move them. Click a port to add an event or drag between
        ports to connect events.
      </div>
    </>
  );
}
