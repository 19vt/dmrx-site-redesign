import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Search, ArrowRight } from "lucide-react";
import { filterServices } from "@/lib/catalogue";
import { ServiceIcon } from "@/components/service-icon";
export const Route = createFileRoute("/modules")({
  validateSearch: (search: Record<string, unknown>): { q?: string; category?: string } => ({
    ...(typeof search["q"] === "string" ? { q: search["q"] } : {}),
    ...(typeof search["category"] === "string" ? { category: search["category"] } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Explore the rack — dmrx" },
      {
        name: "description",
        content:
          "Browse dmrx modules and tools. Find mail, SMS, generators and community services in one place.",
      },
      { property: "og:title", content: "Explore the rack — dmrx" },
      { property: "og:description", content: "Six services, one account. Find your next tool." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Modules,
});
function Modules() {
  const { q = "", category = "All" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const selected = ["All", "Modules", "Tools", "Community"].includes(category) ? category : "All";
  const items = filterServices(q, selected);
  return (
    <main className="container catalogue-page">
      <span className="eyebrow">THE DMRX COLLECTION</span>
      <h1>
        Explore <span>the rack.</span>
      </h1>
      <p className="catalogue-lede">Your modules, tools and community. All within reach.</p>
      <div className="catalogue-controls">
        <div className="search-field">
          <Search size={19} />
          <input
            aria-label="Search services"
            placeholder="Find a module or tool…"
            value={q}
            onChange={(e) =>
              navigate({
                to: ".",
                search: (prev) => ({ ...prev, q: e.target.value }),
                replace: true,
              })
            }
          />
        </div>
        <div className="filter-pills">
          {["All", "Modules", "Tools", "Community"].map((value) => (
            <button
              className={value === selected ? "selected" : ""}
              key={value}
              onClick={() =>
                navigate({ to: ".", search: (prev) => ({ ...prev, category: value }) })
              }
            >
              {value}
            </button>
          ))}
        </div>
      </div>
      <div className="catalogue-note">
        <span>{items.length} services</span>
        <a href="https://dmrx.lol/status">
          <i /> Check live availability <ArrowUpRight size={13} />
        </a>
      </div>
      <div className="catalogue-grid">
        {items.map((service) => (
          <a className="catalogue-card" href={`https://dmrx.lol${service.path}`} key={service.name}>
            <div className="service-card-top">
              <span className="service-icon">
                <ServiceIcon name={service.icon} />
              </span>
              <span className="category-label">{service.category}</span>
            </div>
            <h2>{service.name}</h2>
            <p>{service.description}</p>
            <span className="card-bottom">
              Open on dmrx <ArrowRight size={15} />
            </span>
          </a>
        ))}
      </div>
      {items.length === 0 && (
        <div className="empty-state">
          <Search size={30} />
          <h2>No matching services</h2>
          <p>Try another search or choose a different category.</p>
          <button className="button secondary" onClick={() => navigate({ to: ".", search: {} })}>
            Clear filters
          </button>
        </div>
      )}
      <div className="catalogue-bottom">
        <ShieldNotice />
      </div>
    </main>
  );
}
function ShieldNotice() {
  return (
    <p>
      Services open in your existing dmrx dashboard. Sign in there to see your tier and current
      availability.
    </p>
  );
}
