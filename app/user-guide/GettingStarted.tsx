import Link from "next/link";

export default function GettingStarted() {
  return (
    <>
      <p id="quick-start">
        Choose <Link href="/app/write">Write</Link> to start a draft or{" "}
        <Link href="/app/timeline">Timeline</Link> to arrange events. You can
        switch between them in the studio.
      </p>
      <p id="overview">
        Your work stays in memory while you navigate. Copy your draft to a file
        before you close or reload this tab.
      </p>
    </>
  );
}
