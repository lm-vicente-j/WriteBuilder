import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const repository = "https://github.com/lm-vicente-j/WriteBuilder";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="WriteBuilder home">
      <Image
        src="/writebuilder.svg"
        alt=""
        width={32}
        height={32}
        className="brand-mark"
        priority
      />
      WriteBuilder
    </Link>
  );
}

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-nav wrap">
        <Brand />
        <nav aria-label="Main">
          <Link href="/user-guide">
            <span className="guide-label">User </span>Guide
          </Link>
          <Link className="wide-link" href="/user-guide#faq">
            FAQ
          </Link>
          <a className="wide-link" href={repository}>
            GitHub
          </a>
          <Link href="/app" className="button primary">
            Open app <ArrowRight size={16} aria-hidden />
          </Link>
        </nav>
      </div>
    </header>
  );
}
