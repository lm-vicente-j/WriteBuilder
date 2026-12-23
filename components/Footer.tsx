import Link from "next/link";
import { repository } from "./SiteHeader";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <span>
          WriteBuilder · Open source by <a href="https://kilyxe.com">Kilyxe</a>
        </span>
        <nav aria-label="Resources">
          <Link href="/user-guide#faq">FAQ</Link>
          <a href={repository}>GitHub</a>
          <a href={repository + "/blob/main/LICENSE"}>MIT License</a>
        </nav>
      </div>
    </footer>
  );
}
