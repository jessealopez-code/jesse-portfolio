"use client";

import { useEffect, useRef, useState } from "react";
import { youtubeId } from "@/lib/youtube";
import { imgDims } from "@/lib/dims";
import CardRail from "./CardRail";

function Modal({ id, title, onClose }: { id: string; title: string; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      prev?.focus();
    };
  }, [onClose]);

  return (
    <div className="vmodal" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className="vmodal-inner" onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} type="button" className="vmodal-close" aria-label="Close video" onClick={onClose}>
          ✕
        </button>
        <div className="vmodal-frame">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}

/** Grid of video thumbnails; clicking one plays it in a pop-up over the page. */
export type VideoItem = { id: string; title: string; caption?: string; hd?: boolean };

export function VideoGrid({ items, label }: { items: VideoItem[]; label: string }) {
  const [open, setOpen] = useState<VideoItem | null>(null);
  return (
    <>
      <div className="vori-grid-3" data-reveal>
        {items.map((v) => (
          <figure key={v.id} className="vcard">
            <button type="button" className="vthumb" onClick={() => setOpen(v)} aria-label={`Play video: ${v.title}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://i.ytimg.com/vi/${v.id}/${v.hd ? "maxresdefault" : "hqdefault"}.jpg`}
                alt=""
                loading="lazy"
                width={v.hd ? 1280 : 480}
                height={v.hd ? 720 : 360}
                onError={(e) => {
                  const img = e.currentTarget;
                  if (v.hd && !img.src.includes("hqdefault")) img.src = `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`;
                }}
              />
              <span className="vthumb-play" aria-hidden="true">
                ▶
              </span>
            </button>
            <figcaption className="vcap">
              <strong>{v.title}</strong>
              {v.caption ? <span>{v.caption}</span> : null}
            </figcaption>
          </figure>
        ))}
      </div>
      {open ? <Modal id={open.id} title={`${label}: ${open.title}`} onClose={() => setOpen(null)} /> : null}
    </>
  );
}

/** A text link that opens a YouTube video in the pop-up player instead of leaving the page. */
export function VideoLink({ url, className, children }: { url: string; className?: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = youtubeId(url);
  if (!id) return null;
  return (
    <>
      <button type="button" className={`link-button ${className ?? ""}`} onClick={() => setOpen(true)}>
        {children}
      </button>
      {open ? <Modal id={id} title="Video" onClose={() => setOpen(false)} /> : null}
    </>
  );
}

/** Webinar-style cards: the thumbnail and the "Watch now" link both open the recording in the pop-up. */
export type WebinarItem = { id: string; image: string; tag: string; date?: string; title: string; text: string };

export function WebinarCards({ items, label }: { items: WebinarItem[]; label: string }) {
  const [open, setOpen] = useState<WebinarItem | null>(null);
  return (
    <>
      <CardRail className="vori-grid-3" label={label}>
        {items.map((w) => (
          <article key={w.id} className="card brx-card">
            <button type="button" className="brx-card-img brx-card-img--web brx-play" onClick={() => setOpen(w)} aria-label={`Play webinar: ${w.title}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={w.image} alt="" loading="lazy" {...imgDims(w.image)} />
              <span className="brx-play-btn" aria-hidden="true">
                ▶
              </span>
            </button>
            <div className="card-body">
              <span className="brx-meta">
                <span className="ad-tag">{w.tag}</span>
                {w.date ? <span>{w.date}</span> : null}
              </span>
              <h4>{w.title}</h4>
              <p>{w.text}</p>
              <button type="button" className="link-button highlight-link brx-card-cta" onClick={() => setOpen(w)}>
                Watch now →
              </button>
            </div>
          </article>
        ))}
      </CardRail>
      {open ? <Modal id={open.id} title={`${label}: ${open.title}`} onClose={() => setOpen(null)} /> : null}
    </>
  );
}
