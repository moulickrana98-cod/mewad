"use client";
import { useState } from "react";
import { menu } from "@/lib/site";

export default function MenuSection() {
  const [active, setActive] = useState<string>("all");
  const cats = active === "all" ? menu : menu.filter((c) => c.id === active);

  return (
    <>
      <div className="tabs" role="tablist" aria-label="Menu categories">
        <button role="tab" aria-selected={active === "all"} className={active === "all" ? "tab active" : "tab"} onClick={() => setActive("all")}>
          All
        </button>
        {menu.map((c) => (
          <button key={c.id} role="tab" aria-selected={active === c.id} className={active === c.id ? "tab active" : "tab"} onClick={() => setActive(c.id)}>
            {c.title}
          </button>
        ))}
      </div>

      <div className="menu-grid">
        {cats.map((c) => (
          <article key={c.id} className="menu-card">
            <h3>{c.title}</h3>
            <p className="menu-blurb">{c.blurb}</p>
            <ul>
              {c.items.map((i) => (
                <li key={i.name}>
                  <div className="item-line">
                    <span className="item-name">{i.name}</span>
                    {i.popular && <span className="badge">Popular</span>}
                    <span className="dots" aria-hidden />
                    {i.price !== undefined && <span className="price">₹{i.price}</span>}
                  </div>
                  {i.note && <p className="item-note">{i.note}</p>}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </>
  );
}
