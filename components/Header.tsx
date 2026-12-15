"use client";
import { useState } from "react";
import { site } from "@/lib/site";
import { PhoneIcon } from "./Icons";

const nav = [
  { href: "#menu", label: "Menu" },
  { href: "#about", label: "About" },
  { href: "#reviews", label: "Reviews" },
  { href: "#visit", label: "Visit" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden>M</span>
          <span className="brand-text">
            <strong>Mewad</strong>
            <small>Dabeli &amp; Snacks</small>
          </span>
        </a>
        <nav className={`nav ${open ? "is-open" : ""}`} aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>
          ))}
          <a href={site.phoneHref} className="btn btn-primary btn-sm">
            <PhoneIcon /> Call
          </a>
        </nav>
        <button
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
