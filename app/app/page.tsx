import { ArrowRight, GitFork, PenLine, BookOpen } from "lucide-react";
import Link from "next/link";

const spaces = [
  {
    name: "Write",
    href: "/app/write",
    icon: PenLine,
    description:
      "Draft a scene with optional line numbers and live word counts.",
  },
  {
    name: "Timeline",
    href: "/app/timeline",
    icon: GitFork,
    description:
      "Map story events, draw connections and explore different paths.",
  },
];

export default function Dashboard() {
  return (
    <div className="studio-intro">
      <div>
        <p className="eyebrow">Writing studio</p>
        <h1>Where would you like to start?</h1>
        <div className="workspace-choices">
          {spaces.map(({ name, href, icon: Icon, description }) => (
            <Link key={href} href={href}>
              <Icon size={26} aria-hidden />
              <h2>
                {name} <ArrowRight size={18} aria-hidden />
              </h2>
              <p>{description}</p>
            </Link>
          ))}
        </div>
        <p className="session-note">
          Work stays in this session. Copy your draft before reloading or
          leaving the studio.
        </p>
        <Link href="/user-guide" className="text-link">
          <BookOpen size={16} aria-hidden /> Read the user guide
        </Link>
      </div>
    </div>
  );
}
