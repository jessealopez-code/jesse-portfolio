"use client";
/* eslint-disable @next/next/no-img-element */

import { useRef, useState } from "react";
import { imgDims } from "@/lib/dims";
import { icons } from "@/lib/icons";
import CardRail from "./CardRail";

export type BrexTab = { title: string; icon?: string; text?: string; image: string; phoneCards?: string[]; alt?: string };

/**
 * "rows": icon + title tabs on the left, the chosen use case (copy + visual) on the right — Brex's own row layout.
 * "shots": pill tabs on top, the chosen section screenshot below.
 */
export default function BrexTabs({ items, label, variant }: { items: BrexTab[]; label: string; variant: "rows" | "shots" }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = label.toLowerCase().replace(/[^a-z]+/g, "-");

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const n = (i + dir + items.length) % items.length;
    setActive(n);
    tabs.current[n]?.focus();
  };

  return (
    <div className={`btabs btabs--${variant}`} data-reveal>
      <div className="btabs-list" role="tablist" aria-label={label}>
        {items.map((t, i) => (
          <button
            key={t.title}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${uid}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${uid}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            className={`btabs-tab${i === active ? " on" : ""}`}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {t.icon ? (
              <svg
                className="btabs-icon"
                viewBox="0 0 256 256"
                fill="currentColor"
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: icons[t.icon] ?? "" }}
              />
            ) : null}
            {t.title}
          </button>
        ))}
      </div>
      <div className="btabs-panels">
        {items.map((t, i) => (
          <div
            key={t.title}
            role="tabpanel"
            id={`${uid}-panel-${i}`}
            aria-labelledby={`${uid}-tab-${i}`}
            className={`btabs-panel${i === active ? " on" : ""}`}
            hidden={i !== active}
          >
            {variant === "rows" ? (
              <div className="btabs-copy">
                <h4>{t.title}</h4>
                <p>{t.text}</p>
              </div>
            ) : null}
            <div className="btabs-media">
              <img
                className={t.phoneCards ? "btabs-desk" : undefined}
                src={t.image}
                alt={t.alt ?? t.title}
                loading="lazy"
                data-zoom
                {...imgDims(t.image)}
              />
              {t.phoneCards ? (
                <CardRail className="btabs-cards" label={`${t.title}: Brex AI`}>
                  {t.phoneCards.map((src) => (
                    <img key={src} src={src} alt="" loading="lazy" {...imgDims(src)} />
                  ))}
                </CardRail>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
