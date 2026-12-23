import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ModulePreview({
  name,
  description,
}: {
  name: string;
  description: string;
}) {
  return (
    <div className="studio-intro">
      <div>
        <span className="status-label">In development</span>
        <h1>{name}</h1>
        <p>{description}</p>
        <Link className="button" href="/app">
          <ArrowLeft size={16} aria-hidden /> Back to dashboard
        </Link>
      </div>
    </div>
  );
}
