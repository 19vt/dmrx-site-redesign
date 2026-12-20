import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, BookOpen, ShieldCheck, Radio, Users } from "lucide-react";
import type { ReactNode } from "react";
import content from "@/lib/public-content.json";
import { PricingCards, FaqAnswers } from "@/components/public-sections";

export function PublicPage({
  eyebrow,
  title,
  accent,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="container public-page">
      <header className="public-heading">
        <span className="eyebrow">{eyebrow}</span>
        <h1>
          {title} <span>{accent}</span>
        </h1>
        <p>{description}</p>
      </header>
      {children}
    </main>
  );
}
export function PricingPage() {
  return (
    <PublicPage
      eyebrow="YOUR RACK. YOUR WAY."
      title="Find your"
      accent="orbit."
      description="Start free. Unlock more when you need it. One-off payments, no automatic renewals."
    >
      <PricingCards />
      <div className="public-callout">
        <ShieldCheck />
        <div>
          <h2>30 days. Your choice.</h2>
          <p>
            Paid access ends after 30 days. Your account returns to Standard unless you choose to
            buy again. Check the live checkout before paying.
          </p>
        </div>
        <Link className="text-link" to="/refund">
          Read the refund policy <ArrowRight size={16} />
        </Link>
      </div>
      <div className="public-related">
        <Link to="/faq">
          Questions about tiers <ArrowRight size={16} />
        </Link>
        <Link to="/modules">
          Explore the services <ArrowRight size={16} />
        </Link>
      </div>
    </PublicPage>
  );
}
export function FaqPage() {
  return (
    <PublicPage
      eyebrow="A FEW THINGS TO KNOW"
      title="Good questions."
      accent="Straight answers."
      description="Everything you need to know before joining the orbit."
    >
      <FaqAnswers />
      <div className="public-callout">
        <BookOpen />
        <div>
          <h2>A little more detail?</h2>
          <p>Read the guides for accounts, module runs, cooldowns and tools.</p>
        </div>
        <Link className="button secondary" to="/docs">
          Read the docs <ArrowRight size={16} />
        </Link>
      </div>
    </PublicPage>
  );
}
export function DocumentPage({ page }: { page: keyof typeof content }) {
  const document = content[page];
  return (
    <PublicPage
      eyebrow={page === "docs" ? "THE DMRX HANDBOOK" : "THE IMPORTANT DETAILS"}
      title={document.title}
      accent=""
      description={
        page === "docs"
          ? "One system. Clear guides. Everything within reach."
          : "The current dmrx policy, in a clearer reading space."
      }
    >
      <div className="document-layout">
        <aside className="document-toc">
          <span className="eyebrow">ON THIS PAGE</span>
          {document.sections.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {section.title}
            </a>
          ))}
          <div className="document-toc-bottom">
            <Link to="/docs">Documentation</Link>
            <Link to="/terms">Terms of service</Link>
            <Link to="/privacy">Privacy policy</Link>
            <Link to="/refund">Refund policy</Link>
          </div>
        </aside>
        <article className="document-body">
          {document.intro.map((block, index) => (
            <div key={index} dangerouslySetInnerHTML={{ __html: block }} />
          ))}
          {document.sections.map((section) => (
            <section id={section.id} key={section.id}>
              <h2>{section.title}</h2>
              {section.blocks.map((block, index) => (
                <div key={index} dangerouslySetInnerHTML={{ __html: block }} />
              ))}
            </section>
          ))}
          <a className="text-link" href={`https://dmrx.lol/${page}`}>
            View original on dmrx <ArrowUpRight size={15} />
          </a>
        </article>
      </div>
    </PublicPage>
  );
}
export function StatusPage() {
  return (
    <PublicPage
      eyebrow="AVAILABILITY"
      title="Check the rack."
      accent="Before you run."
      description="Stock changes as modules generate and accounts become ready. The live counts stay on your existing dmrx site."
    >
      <div className="status-panel">
        <Radio size={34} />
        <span className="category-label">LIVE DATA ON DMRX</span>
        <h2>Your next module starts here.</h2>
        <p>
          This redesign does not connect to live stock yet. Open the current stock page for accurate
          counts, ageing accounts and restocking activity.
        </p>
        <a className="button primary" href="https://dmrx.lol/status">
          Open live availability <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="state-grid">
        {[
          ["Ready", "Aged past the module’s requirement and available to serve."],
          ["Ageing", "In the rack, but still too young to serve."],
          ["Empty", "The batch needs a restock run."],
        ].map(([title, body]) => (
          <article key={title}>
            <span className="eyebrow">STOCK STATE</span>
            <h2>{title}</h2>
            <p>{body}</p>
          </article>
        ))}
      </div>
      <div className="public-related">
        <Link to="/modules">
          Browse services <ArrowRight size={16} />
        </Link>
        <Link to="/docs">
          Understand stock and cooldowns <ArrowRight size={16} />
        </Link>
      </div>
    </PublicPage>
  );
}
export function CommunityPage() {
  return (
    <PublicPage
      eyebrow="BETTER TOGETHER"
      title="Your people."
      accent="Your orbit."
      description="Updates, support and a place to talk. Meet the dmrx community on Discord."
    >
      <div className="community-page-panel">
        <div className="community-mark">
          <span>dmrx.</span>
          <i />
          <i />
        </div>
        <div>
          <h2>There’s a place for you.</h2>
          <p>
            Join the server to follow updates, get help and stay connected to the tools you use.
          </p>
          <a
            className="button primary"
            href="https://discord.gg/dmrx"
            target="_blank"
            rel="noreferrer"
          >
            Join dmrx on Discord <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
      <div className="state-grid">
        {[
          ["Stay in the loop", "Follow community updates in the dmrx server."],
          ["Get support", "Open a ticket for account or purchase questions."],
          [
            "Keep it private",
            "Never post passwords, private codes or payment details in public channels.",
          ],
        ].map(([title, body]) => (
          <article key={title}>
            <Users size={22} />
            <h2>{title}</h2>
            <p>{body}</p>
          </article>
        ))}
      </div>
      <div className="public-related">
        <Link to="/faq">
          Start with the FAQ <ArrowRight size={16} />
        </Link>
        <Link to="/docs">
          Read the guides <ArrowRight size={16} />
        </Link>
      </div>
    </PublicPage>
  );
}
