import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookMarked,
  GitFork,
  PenLine,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import StoryPreview from "@/components/StoryPreview";
import "./landing.css";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="landing">
        <div className="wrap">
          <section className="hero">
            <a className="eyebrow" href="https://kilyxe.com">
              Open source by Kilyxe <ArrowUpRight size={14} aria-hidden />
            </a>
            <h1>
              Plot the story. <em>Write the scene.</em>
            </h1>
            <p>
              Map the events of your story on a visual timeline, then give each
              scene a voice in a quiet writing space.
            </p>
            <div className="hero-actions">
              <Link className="button primary" href="/app/write">
                Start writing <ArrowRight size={18} aria-hidden />
              </Link>
              <Link className="button" href="/user-guide">
                <BookMarked size={17} aria-hidden /> User guide
              </Link>
            </div>
          </section>
          <StoryPreview />
          <section className="module-links" aria-label="Explore the studio">
            <Link href="/app/timeline">
              <GitFork aria-hidden />
              <div>
                <h2>
                  Timeline <ArrowUpRight size={16} aria-hidden />
                </h2>
                <p>
                  Move events on the canvas and connect them to trace a subplot
                  or explore a different ending.
                </p>
              </div>
            </Link>
            <Link href="/app/write">
              <PenLine aria-hidden />
              <div>
                <h2>
                  Write <ArrowUpRight size={16} aria-hidden />
                </h2>
                <p>
                  Draft in a readable serif typeface. Toggle line numbers and
                  watch the word count as you type.
                </p>
              </div>
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
