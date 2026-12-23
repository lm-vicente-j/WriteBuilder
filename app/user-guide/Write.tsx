import Link from "next/link";

export default function Write() {
  return (
    <p>
      Type or paste text into <Link href="/app/write">Write</Link>. The status
      bar counts lines, words and characters. Use <strong>Line numbers</strong>{" "}
      to show or hide the gutter. A wrapped paragraph keeps its line number
      until you press Enter.
    </p>
  );
}
