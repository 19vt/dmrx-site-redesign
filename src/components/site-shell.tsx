import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/dmrx-logo.png.asset.json";

export function Brand() {
  return (
    <span className="brand">
      <img src={logo.url} alt="" />
      dmrx<span className="brand-dot">.</span>
    </span>
  );
}
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header-wrap">
      <nav className="site-nav" aria-label="Main navigation">
        <Link to="/" aria-label="dmrx home">
          <Brand />
        </Link>
        <div className={`nav-links ${open ? "is-open" : ""}`} onClick={() => setOpen(false)}>
          <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: "active" }}>
            Overview
          </Link>
          <Link to="/modules" activeProps={{ className: "active" }}>
            Modules
          </Link>
          <Link to="/" hash="pricing" activeProps={{ className: "" }}>
            Pricing
          </Link>
          <Link to="/" hash="faq" activeProps={{ className: "" }}>
            FAQ
          </Link>
          <a href="https://discord.gg/dmrx" target="_blank" rel="noreferrer">
            Community <ArrowUpRight size={12} />
          </a>
        </div>
        <a className="button primary nav-cta" href="https://dmrx.lol/account">
          Open dashboard{" "}
          <span className="button-circle">
            <ArrowRight size={16} />
          </span>
        </a>
        <button
          className="mobile-menu"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
    </header>
  );
}
export function SiteFooter() {
  return (
    <footer className="site-footer container">
      <div className="footer-top">
        <Link to="/">
          <Brand />
        </Link>
        <p>Everything you need. One orbit.</p>
        <Link to="/" hash="top">
          Back to top <ArrowUpRight size={14} />
        </Link>
      </div>
      <div className="footer-bottom">
        <span>© 2026 dmrx. All rights reserved.</span>
        <div>
          <a href="https://dmrx.lol/docs">Docs</a>
          <a href="https://dmrx.lol/terms">Terms</a>
          <a href="https://dmrx.lol/privacy">Privacy</a>
          <a href="https://dmrx.lol/refund">Refunds</a>
          <a href="https://discord.gg/dmrx">
            Discord <ArrowUpRight size={12} />
          </a>
        </div>
        <span className="footer-status">
          <i /> All in one place.
        </span>
      </div>
    </footer>
  );
}
