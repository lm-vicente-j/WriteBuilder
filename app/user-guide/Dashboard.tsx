import Link from "next/link";

export default function Dashboard() {
  return (
    <p>
      Open the <Link href="/app">dashboard</Link> to choose a workspace. Use the
      studio navigation to switch tools or adjust preferences. On small screens,
      the navigation runs along the bottom.
    </p>
  );
}
