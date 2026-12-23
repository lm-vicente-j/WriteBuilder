import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import GettingStarted from "./GettingStarted";
import Dashboard from "./Dashboard";
import Write from "./Write";
import Timeline from "./Timeline";
import Storyboard from "./Storyboard";
import Characters from "./Characters";
import Storage from "./Storage";
import Settings from "./Settings";
import Migrate from "./Migrate";
import Faq from "./Faq";
import "./guide.css";

export const metadata = { title: "User guide · WriteBuilder" };

const topics = [
  ["Getting started", "getting-started", GettingStarted],
  ["Dashboard", "dashboard", Dashboard],
  ["Write", "write", Write],
  ["Timeline", "timeline", Timeline],
  ["Storyboard", "storyboard", Storyboard],
  ["Characters", "characters", Characters],
  ["Settings", "settings", Settings],
  ["Moving a draft", "migrate", Migrate],
  ["Storage", "storage", Storage],
  ["FAQ", "faq", Faq],
] as const;

export default function UserGuide() {
  return (
    <>
      <SiteHeader />
      <main className="wrap guide">
        <nav aria-label="Guide topics">
          <p className="eyebrow">On this page</p>
          {topics.map(([label, id]) => (
            <a key={id} href={"#" + id}>
              {label}
            </a>
          ))}
        </nav>
        <article>
          <h1>User guide</h1>
          {topics.map(([label, id, Body]) => (
            <section key={id} id={id}>
              <h2>
                <a href={"#" + id}>{label}</a>
              </h2>
              <Body />
            </section>
          ))}
        </article>
      </main>
      <Footer />
    </>
  );
}
