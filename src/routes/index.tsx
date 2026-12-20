import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Layers,
  ShieldCheck,
  Zap,
  Plus,
  Sparkles,
  ChevronRight,
  Mail,
  ShoppingBag,
} from "lucide-react";
import orbit from "@/assets/dmrx-orbit-purple.png.asset.json";
import { ServiceIcon } from "@/components/service-icon";
import { services } from "@/lib/catalogue";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "dmrx — Everything you need. One orbit." },
      {
        name: "description",
        content:
          "Discover the dmrx rack: modules, mail inboxes, SMS numbers and more. Six services, one account.",
      },
      { property: "og:title", content: "dmrx — Everything you need. One orbit." },
      {
        property: "og:description",
        content: "Your modules, tools and community. All in one place.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});
const faqs = [
  [
    "What is dmrx?",
    "dmrx brings generator modules, mail inboxes, SMS numbers, verification, orderers and referrals into one account. Browse the services here, then open your dashboard to use them.",
  ],
  [
    "How do I get started?",
    "Open the dashboard and create an account on dmrx.lol. From there, you can explore the modules and tools available to your tier.",
  ],
  [
    "What is included in each tier?",
    "Standard includes free modules. Pro unlocks every module, shorter cooldowns and orderer tools. Elite includes Pro features, custom themes and the shortest cooldowns.",
  ],
  [
    "Do plans renew automatically?",
    "No. Pro and Elite are one-off purchases covering 30 days. Nothing renews automatically.",
  ],
  [
    "Where can I check live stock?",
    "Use the live stock link to open the current stock page on dmrx.lol. Availability changes, so check the dashboard before using a module.",
  ],
  [
    "Where can I get help?",
    "Join the dmrx Discord community or read the documentation. Never share passwords or private verification codes in a public channel.",
  ],
];
function Home() {
  return (
    <main id="top">
      <section className="hero container">
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow">
            <i /> YOUR EVERYDAY TOOLKIT, UPGRADED <ChevronRight size={12} />
          </div>
          <h1>
            Everything you need.
            <br />
            <span>One orbit.</span>
          </h1>
          <p>
            Modules, mail, SMS and more. Your favourite tools,
            <br className="desktop-break" /> finally together — with one account that does it all.
          </p>
          <div className="hero-actions">
            <Link className="button primary" to="/modules">
              Explore the rack{" "}
              <span className="button-circle">
                <ArrowRight size={18} />
              </span>
            </Link>
            <Link className="button secondary" to="/" hash="pricing">
              Find your tier <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="hero-trust">
            <span>
              <ShieldCheck size={14} /> One secure account
            </span>
            <b>·</b>
            <span>No automatic renewals</span>
          </div>
        </div>
        <div className="hero-art">
          <div className="art-grid" />
          <img
            className="orbit-image"
            src={orbit.url}
            alt="Interlocking chrome rings with a violet purple orbit"
            fetchPriority="high"
          />
          <div className="orbit-label label-top">
            <span className="mini-icon">
              <Layers size={17} />
            </span>
            <div>
              <strong>Your whole rack</strong>
              <span>Connected. In one place.</span>
            </div>
            <i />
          </div>
          <div className="orbit-label label-bottom">
            <span className="mini-icon">
              <Zap size={17} />
            </span>
            <div>
              <strong>Less switching. More doing.</strong>
              <span>One account. Every tool.</span>
            </div>
          </div>
          <span className="orbit-coordinate">51° 30′ N &nbsp; / &nbsp; ALL SYSTEMS CONNECTED</span>
        </div>
      </section>
      <section className="brand-strip container" aria-label="Services at a glance">
        <span className="strip-caption">
          ONE ACCOUNT.
          <br />A WHOLE WORLD OF TOOLS.
        </span>
        {[
          ["zap", "Modules"],
          ["mail", "Mail inboxes"],
          ["phone", "SMS numbers"],
          ["shield", "Verification"],
          ["bag", "Orderers"],
        ].map(([icon, label]) => (
          <span className="strip-item" key={label}>
            <ServiceIcon name={icon ?? "zap"} size={18} />
            {label}
          </span>
        ))}
      </section>
      <section className="section container" id="services">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE DMRX ECOSYSTEM</span>
            <h2>
              Six services.
              <br />
              <span>Zero extra logins.</span>
            </h2>
          </div>
          <div className="heading-aside">
            <p>
              A little less tab-hopping. A lot more possibilities.
              <br />
              Everything you use, connected to one account.
            </p>
            <Link to="/modules" className="text-link">
              Meet your new toolkit <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
        <div className="service-grid">
          {services.map((service, index) => (
            <a
              className={`service-card service-${index}`}
              key={service.name}
              href={`https://dmrx.lol${service.path}`}
            >
              <div className="service-card-top">
                <span className="service-icon">
                  <ServiceIcon name={service.icon} />
                </span>
                <ArrowUpRight size={18} />
              </div>
              <div className="service-visual" aria-hidden="true">
                {index === 0 ? (
                  <div className="module-mini">
                    <span>
                      <i /> Food & drink <Check size={11} />
                    </span>
                    <span>
                      <i /> Retail modules <Check size={11} />
                    </span>
                    <span>
                      <i /> Ready when you are <Check size={11} />
                    </span>
                  </div>
                ) : index === 1 ? (
                  <div className="mail-mini">
                    <Mail size={19} />
                    <span>
                      hello@dmrx.lol<small>Your inbox. Your space.</small>
                    </span>
                    <i />
                  </div>
                ) : index === 2 ? (
                  <div className="code-mini">
                    <span>+44 •••• ••••••</span>
                    <div>8&nbsp; 2&nbsp; 4&nbsp; 0&nbsp; 6&nbsp; 1</div>
                  </div>
                ) : index === 3 ? (
                  <div className="shield-mini">
                    <ShieldCheck size={50} />
                    <span>You're connected</span>
                  </div>
                ) : index === 4 ? (
                  <div className="receipt-mini">
                    <ShoppingBag size={21} />
                    <span>
                      Your next order<small>All the details, together.</small>
                    </span>
                    <Check size={15} />
                  </div>
                ) : (
                  <div className="referral-mini">
                    <span>D</span>
                    <i />
                    <span>+</span>
                    <i />
                    <span>+</span>
                  </div>
                )}
              </div>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <span className="card-bottom">
                Explore service <ArrowRight size={14} />
              </span>
            </a>
          ))}
        </div>
      </section>
      <section className="rack-section container">
        <div className="rack-preview">
          <div className="preview-top">
            <span>
              <i />
              <i />
              <i />
            </span>
            <strong>
              dmrx<span>.</span>
            </strong>
            <small>YOUR RACK</small>
          </div>
          <div className="preview-body">
            <span className="eyebrow">GOOD TO SEE YOU.</span>
            <h3>Everything, within reach.</h3>
            <div className="preview-search">
              Your modules & tools <Layers size={13} />
            </div>
            <div className="preview-grid">
              {services.map((service) => (
                <div key={service.name}>
                  <ServiceIcon name={service.icon} size={18} />
                  <span>{service.name}</span>
                  <ArrowUpRight size={11} />
                </div>
              ))}
            </div>
            <div className="preview-foot">
              <span>
                <i /> One account. All your services.
              </span>
              <ShieldCheck size={14} />
            </div>
          </div>
        </div>
        <div className="rack-copy">
          <span className="eyebrow">LESS FRICTION. MORE FREEDOM.</span>
          <h2>
            Your entire toolkit.
            <br />
            <span>Not another tab.</span>
          </h2>
          <p>
            From your first module to your next inbox, it all lives in your dmrx dashboard. Simple
            to find. Easy to use.
          </p>
          <Link className="button primary" to="/modules">
            Take a look inside{" "}
            <span className="button-circle">
              <ArrowRight size={17} />
            </span>
          </Link>
          <a className="stock-link" href="https://dmrx.lol/status">
            <i /> Check current live stock <ArrowUpRight size={13} />
          </a>
        </div>
      </section>
      <section className="section container pricing-section" id="pricing">
        <div className="center-heading">
          <span className="eyebrow">YOUR RACK. YOUR WAY.</span>
          <h2>
            A tier for <span>every orbit.</span>
          </h2>
          <p>
            Start free. Go further when you're ready.
            <br />
            One-off payments. No surprises. No automatic renewals.
          </p>
        </div>
        <div className="pricing-grid">
          {[
            {
              name: "Standard",
              price: "0",
              sub: "Free, forever",
              icon: <Layers size={21} />,
              description: "Your first step into the orbit.",
              features: [
                "Access to free modules",
                "Standard cooldowns",
                "Deliveries saved to your account",
              ],
              cta: "Get started",
              path: "/signup",
            },
            {
              name: "Pro",
              price: "4.99",
              sub: "One-off · 30 days",
              icon: <Zap size={21} />,
              description: "More access. Less waiting.",
              features: [
                "Every generator module",
                "Shorter cooldowns",
                "Orderer tools included",
                "Everything in Standard",
              ],
              cta: "Choose Pro",
              path: "/buy#pro",
            },
            {
              name: "Elite",
              price: "7.99",
              sub: "One-off · 30 days",
              icon: <Sparkles size={21} />,
              description: "The full dmrx experience.",
              features: [
                "Everything in Pro",
                "The shortest cooldowns",
                "Custom themes",
                "Your rack, personalised",
              ],
              cta: "Go Elite",
              path: "/buy#elite",
            },
          ].map((tier) => (
            <article
              className={`pricing-card ${tier.name === "Pro" ? "featured" : ""}`}
              key={tier.name}
            >
              {tier.name === "Pro" && <span className="popular">THE SWEET SPOT</span>}
              <div className="tier-name">
                {tier.icon}
                <h3>{tier.name}</h3>
              </div>
              <p>{tier.description}</p>
              <div className="tier-price">£{tier.price}</div>
              <span className="tier-duration">{tier.sub}</span>
              <div className="tier-divider" />
              <ul>
                {tier.features.map((feature) => (
                  <li key={feature}>
                    <Check size={15} />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                className={`button ${tier.name === "Pro" ? "primary" : "secondary"}`}
                href={`https://dmrx.lol${tier.path}`}
              >
                {tier.cta}
                <ArrowRight size={16} />
              </a>
            </article>
          ))}
        </div>
      </section>
      <section className="community-banner container">
        <div className="community-mark">
          <span>dmrx.</span>
          <i />
          <i />
        </div>
        <div>
          <span className="eyebrow">BETTER TOGETHER</span>
          <h2>
            Find your people.
            <br />
            <span>Join the orbit.</span>
          </h2>
          <p>
            Updates, support and a community that gets it.
            <br />
            There's a place for you in the dmrx Discord.
          </p>
        </div>
        <a
          className="button primary"
          href="https://discord.gg/dmrx"
          target="_blank"
          rel="noreferrer"
        >
          Join the community <ArrowUpRight size={18} />
        </a>
      </section>
      <section className="section container faq-section" id="faq">
        <div className="section-heading">
          <div>
            <span className="eyebrow">A FEW THINGS TO KNOW</span>
            <h2>
              Good questions.
              <br />
              <span>Straight answers.</span>
            </h2>
          </div>
          <p>New to the orbit? Start here.</p>
        </div>
        <div className="faq-grid">
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <Plus size={19} />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
        <p className="faq-help">
          Still got a question?{" "}
          <a href="https://discord.gg/dmrx">
            Ask us on Discord <ArrowUpRight size={12} />
          </a>
        </p>
      </section>
    </main>
  );
}
