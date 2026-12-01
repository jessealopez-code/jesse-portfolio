"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import { imgDims } from "@/lib/dims";

type Props = { src: string; alt: string; host: string; href: string; source: string; title: string };

/**
 * A published article shown inside a browser window.
 * Desktop: scroll inside the window to read it. Phones: tap to open it full screen (via ImageZoom).
 */
export default function ArticleWindow({ src, alt, host, href, source, title }: Props) {
  const [scrolled, setScrolled] = useState(false);
  return (
    <article className="aw">
      <div className="aw-win">
        <div className="aw-bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>{host}</span>
        </div>
        <div
          className="aw-scroll"
          tabIndex={0}
          role="region"
          aria-label={`${title}, scroll to read`}
          onScroll={(e) => !scrolled && e.currentTarget.scrollTop > 8 && setScrolled(true)}
        >
          <img src={src} alt={alt} loading="lazy" data-zoom {...imgDims(src)} />
        </div>
        <span className={`aw-hint${scrolled ? " is-hidden" : ""}`} aria-hidden="true">
          <span className="aw-hint-desk">Scroll to read ↓</span>
          <span className="aw-hint-tap">Tap to read</span>
        </span>
      </div>
      <a className="highlight-link aw-cap" href={href} target="_blank" rel="noopener noreferrer" aria-label={`${title}, read on ${source}`}>
        Read on {source} →
      </a>
    </article>
  );
}
