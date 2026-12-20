import { ArrowRight, ArrowUpRight, Check, Layers, Zap, Sparkles, Plus } from "lucide-react";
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
export function PricingCards() {
  return (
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
  );
}
export function FaqAnswers() {
  return (
    <>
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
    </>
  );
}
