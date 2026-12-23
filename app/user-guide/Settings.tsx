import Link from "next/link";

export default function Settings() {
  return (
    <p>
      Use <Link href="/app/settings">Settings</Link> to toggle line numbers and
      grid snapping. These options also appear in the toolbar of their
      respective workspaces.
    </p>
  );
}
