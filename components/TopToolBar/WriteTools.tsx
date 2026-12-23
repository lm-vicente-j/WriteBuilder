import { ListOrdered, Tags } from "lucide-react";
import { useUIStore } from "@/store/uiStore";
import { ToolButton } from "./ToolButton";

export function WriteTools() {
  const show = useUIStore((s) => s.showNumbering);
  const setShow = useUIStore((s) => s.setShowNumbering);
  return (
    <>
      <ToolButton
        title="Line numbers"
        active={show}
        onClick={() => setShow(!show)}
      >
        <ListOrdered size={17} aria-hidden /> <span>Line numbers</span>
      </ToolButton>
      <ToolButton title="Tags are in development">
        <Tags size={17} aria-hidden /> <span>Tags</span>
      </ToolButton>
    </>
  );
}
