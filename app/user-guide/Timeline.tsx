import Link from "next/link";

export default function Timeline() {
  return (
    <>
      <p>
        In <Link href="/app/timeline">Timeline</Link>, drag the background to
        pan and use the wheel to zoom. Choose <strong>Fit</strong> to bring
        every event into view. Turn on <strong>Snap</strong> to align events to
        the grid.
      </p>
      <p>
        Click the plus on either side of an event to add a connected event. Drag
        a plus onto another event’s port to connect the two.{" "}
        <strong>Add event</strong> extends the last event in the sequence.
      </p>
    </>
  );
}
