import Link from "next/link";

export default function Migrate() {
  return (
    <p>
      Copy plain text from another editor and paste it into{" "}
      <Link href="/app/write">Write</Link>. Keep the original document for
      formatting, images and comments.
    </p>
  );
}
