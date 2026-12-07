/* eslint-disable @next/next/no-img-element */
import { bio, brex, chapters, highlights, links, principles, services, site, vori, type Highlight, type Summary } from "@/content/site";
import LogoMarquee from "./components/LogoMarquee";
import Placeholder from "./components/Placeholder";
import WebsiteStack from "./components/WebsiteStack";
import { VideoGrid, VideoLink, WebinarCards } from "./components/VideoModal";
import { youtubeId } from "@/lib/youtube";
import QuoteSlider from "./components/QuoteSlider";
import SmartLink from "./components/SmartLink";
import CardRail from "./components/CardRail";
import FloatingContact from "./components/FloatingContact";
import Collapsible from "./components/Collapsible";
import BeforeAfter from "./components/BeforeAfter";
import { companyId } from "@/lib/ids";
import { icons } from "@/lib/icons";
import Motion from "./components/Motion";
import CountUp from "./components/CountUp";
import ChipArt from "./components/ChipArt";
import ScreenCarousel from "./components/ScreenCarousel";
import TypeTitle from "./components/TypeTitle";
import MobileMenu from "./components/MobileMenu";
import ContactForm from "./components/ContactForm";
import Magazine from "./components/Magazine";
import BenefitExplorer from "./components/BenefitExplorer";
import BrexTabs from "./components/BrexTabs";
import ImageZoom from "./components/ImageZoom";
import AnchorFix from "./components/AnchorFix";
import StickyHeader from "./components/StickyHeader";
import PricingToggle from "./components/PricingToggle";
import ArticleWindow from "./components/ArticleWindow";
import { imgDims } from "@/lib/dims";

const pad = (n: number) => String(n).padStart(2, "0");

function SocialLinks({ className }: { className?: string }) {
  return (
    <div className={className}>
      <SmartLink href={links.linkedin}>LinkedIn ↗</SmartLink>
      <SmartLink href={links.sharebird}>Sharebird ↗</SmartLink>
      <SmartLink href={links.twitter}>X / Twitter ↗</SmartLink>
      {links.email ? <a href={`mailto:${links.email}`}>{links.email}</a> : null}
    </div>
  );
}

const deepDives = [
  { id: "deep-square-invoices", company: "Square", label: "2× revenue for Square Invoices" },
  { id: "deep-brex", company: "Brex", label: "0→1 software platform that took Brex upmarket" },
  { id: "deep-dandy", company: "Dandy", label: "3× acquisition through full-funnel marketing" },
  { id: "deep-vori", company: "Vori", label: "1 marketer scaling a full-funnel engine" },
];

const deepFor: Record<string, string> = Object.fromEntries(deepDives.map((d) => [d.company, d.id]));

/** Challenge / What I did / Result recap under each deep dive's title. */
const DeepSummary = ({ s }: { s?: Summary }) =>
  s ? (
    <dl className="dsum" data-reveal>
      <div>
        <dt>Challenge</dt>
        <dd>{s.challenge}</dd>
      </div>
      <div>
        <dt>What I did</dt>
        <dd>{s.did}</dd>
      </div>
      <div className="dsum-result">
        <dt>Result</dt>
        <dd>{s.result}</dd>
      </div>
    </dl>
  ) : null;

/** Turns **bold** markers in short copy into <strong>. */
const rich = (t: string) => t.split(/\*\*(.+?)\*\*/).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

const renderHighlight = (h: Highlight) => (
              <div key={h.title} className="highlight" id={`deep-${companyId(h.company).slice(3)}`}>
                <div className="highlight-head">
                  <span className="highlight-stat">{h.stat}</span>
                  <h2 className="highlight-title">{h.title}</h2>
                </div>
                <DeepSummary s={h.summary} />
                {h.headline ? (
                  <h3 className="vori-subhead highlight-headline">
                    <span className="vori-num">01</span>
                    {h.headline}
                  </h3>
                ) : null}
                <BeforeAfter before={h.before} after={h.after} />
                <Collapsible>
                {h.points.length ? (
                  <div className="highlight-points" data-reveal>
                    {h.points.map((pt) => (
                      <p key={pt.slice(0, 24)}>{pt}</p>
                    ))}
                  </div>
                ) : null}
                {h.link ? (
                  <SmartLink href={h.link.href} className="highlight-link">
                    {h.link.label} →
                  </SmartLink>
                ) : null}
                {h.quote ? (
                  <figure className="pq" data-reveal>
                    <div className="pq-stat">
                      <span className="pq-num">{h.quote.stat}</span>
                      <span className="pq-label">{h.quote.statLabel}</span>
                    </div>
                    <div className="pq-body">
                      <span className="pq-mark" aria-hidden="true">“</span>
                      <blockquote>{h.quote.text}</blockquote>
                      <figcaption>
                        <span>
                          {h.quote.source} · {h.quote.date}
                        </span>
                        <SmartLink href={h.quote.href} className="highlight-link pq-link">
                          Read the letter →
                        </SmartLink>
                      </figcaption>
                    </div>
                  </figure>
                ) : null}
                {(() => {
                  // Numbered story blocks; the App Store screens block can sit anywhere in the sequence (screensAfter).
                  const base = h.headline ? 1 : 0;
                  const moreCount = h.more?.length ?? 0;
                  const sAt = h.screens ? Math.min(h.screensAfter ?? 0, moreCount) : -1;
                  const screensNum = base + sAt + 1;
                  const screensBlock = h.screens ? (

                  <div className="vori-block">
                    <h3 className="vori-subhead">
                      <span className="vori-num">{pad(screensNum)}</span>
                      {h.screens.heading}
                    </h3>
                    <p className="launch-text screens-text">{h.screens.text}</p>
                    <ScreenCarousel screens={h.screens.images} label="Square Invoices App Store screens" />
                  </div>
                
                  ) : null;
                  const blocks = h.more?.map((blk, bi) => {
                  const num = base + bi + 1 + (sAt >= 0 && bi >= sAt ? 1 : 0);
                  const fig = (im: { src: string; alt: string; caption: string }) => (
                    <figure key={im.src} className={blk.layout === "single" ? "sq-shot" : "sq-card"}>
                      <div className={blk.layout === "single" ? "sq-frame" : "sq-card-img"}>
                        <img src={im.src} alt={im.alt} loading="lazy" data-zoom {...imgDims(im.src)} />
                      </div>
                      <figcaption>{im.caption}</figcaption>
                    </figure>
                  );
                  return (
                    <div key={blk.heading} className="vori-block sq-block">
                      <h3 className="vori-subhead">
                        <span className="vori-num">{pad(num)}</span>
                        {blk.heading}
                      </h3>
                      <p className="launch-text">{blk.text}</p>
                      {blk.layout === "pricing" && blk.pricing ? (
                        <PricingToggle story={blk.pricing} />
                      ) : blk.layout === "emails" ? (
                        <CardRail
                          className={`sq-rail sq-rail--emails sq-rail--n${blk.images.length}`}
                          label={blk.heading}
                        >
                          {blk.images.map((im) => (
                            <figure key={im.src} className="email-card">
                              <div className="email-screen">
                                <div className="email-bar">
                                  <span className="email-dots" aria-hidden="true">
                                    <i />
                                    <i />
                                    <i />
                                  </span>
                                  <span className="email-subject">{im.subject}</span>
                                </div>
                                <div className="email-body">
                                  <img src={im.src} alt={im.alt} loading="lazy" data-zoom {...imgDims(im.src)} />
                                  <span className="zoom-hint" aria-hidden="true">⤢ Expand</span>
                                </div>
                              </div>
                              <figcaption>{im.caption}</figcaption>
                            </figure>
                          ))}
                        </CardRail>
                      ) : blk.layout === "proof" && blk.proof ? (
                        <div className="proof">
                          <div className="proof-stats" data-reveal>
                            <p className="proof-stats-title">{blk.proof.statsTitle}</p>
                            <div className="proof-stats-row">
                              {blk.proof.stats.map((st) => (
                                <div key={st.value} className="proof-stat">
                                  <span className="proof-stat-value">{st.value}</span>
                                  <span className="proof-stat-label">{st.label}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                          <p className="proof-label">Customer stories</p>
                          <CardRail className="proof-row proof-row--3" label="Customer testimonials">
                            {blk.proof.testimonials.map((t) => (
                              <figure key={t.name} className="proof-quote">
                                <img src={t.image} alt={t.name} loading="lazy" {...imgDims(t.image)} />
                                <blockquote>“{t.quote}”</blockquote>
                                <figcaption>
                                  <strong>{t.name}</strong>
                                  <span>{t.meta}</span>
                                </figcaption>
                              </figure>
                            ))}
                          </CardRail>
                          <p className="proof-label">G2 reviews</p>
                          <CardRail className="proof-row proof-row--4" label="G2 reviews">
                            {blk.proof.reviews.map((r) => (
                              <figure key={r.name} className="proof-review">
                                <p className="proof-review-title">“{r.title}”</p>
                                <span className="proof-stars" aria-label="5 out of 5 stars">
                                  ★★★★★
                                </span>
                                <blockquote>“{r.quote}”</blockquote>
                                <figcaption>
                                  <strong>{r.name}</strong>
                                  <span>{r.role}</span>
                                </figcaption>
                              </figure>
                            ))}
                          </CardRail>
                        </div>
                      ) : blk.layout === "plus" && blk.plus ? (
                        <CardRail className="sq-rail sq-rail--emails sq-rail--n2" label={blk.heading}>
                          {[blk.plus.hero, blk.plus.features].map((_, k) => (
                            <figure key={k} className="email-card">
                              <div className="email-screen">
                                <div className="email-bar">
                                  <span className="email-dots" aria-hidden="true">
                                    <i />
                                    <i />
                                    <i />
                                  </span>
                                  <span className="email-subject">{blk.plus!.subject}</span>
                                </div>
                                {k === 0 ? (
                                  <div className="pe pe--hero">
                                    <span className="pe-logo" aria-hidden="true" />
                                    <p className="pe-brand">{blk.plus!.hero.brand}</p>
                                    <h4 className="pe-title">{blk.plus!.hero.title}</h4>
                                    <span className="bx-plus pe-pill">⚡ Plus</span>
                                    <img className="pe-img" src={blk.plus!.hero.image} alt="Square Invoices Plus on desktop and mobile" loading="lazy" {...imgDims(blk.plus!.hero.image)} />
                                    {blk.plus!.hero.body.map((t) => (
                                      <p key={t.slice(0, 20)} className="pe-text">{rich(t)}</p>
                                    ))}
                                    <span className="pe-btn">{blk.plus!.hero.cta}</span>
                                  </div>
                                ) : (
                                  <div className="pe pe--feats">
                                    <h4 className="pe-h">{blk.plus!.features.title}</h4>
                                    <p className="pe-text">{rich(blk.plus!.features.intro)}</p>
                                    {blk.plus!.features.items.map((f) => (
                                      <div key={f.title} className="pe-feat">
                                        <h5>
                                          <span className="bx-plus">⚡ Plus</span> {f.title}
                                        </h5>
                                        <p>
                                          {f.text} <span className="pe-more">Learn more ›</span>
                                        </p>
                                      </div>
                                    ))}
                                    <p className="pe-note">{blk.plus!.features.note}</p>
                                  </div>
                                )}
                              </div>
                              <figcaption>{k === 0 ? blk.plus!.hero.caption : blk.plus!.features.caption}</figcaption>
                            </figure>
                          ))}
                        </CardRail>
                      ) : blk.layout === "benefits" && blk.benefits ? (
                        <BenefitExplorer items={blk.benefits} label={blk.heading} />
                      ) : blk.layout === "verticals" && blk.verticals ? (
                        <CardRail className="sq-rail sq-rail--verticals" label={blk.heading}>
                          {blk.verticals.map((v) => (
                            <article key={v.title} className="vert-card">
                              <img className="vert-photo" src={v.image} alt="" loading="lazy" {...imgDims(v.image)} />
                              <div className="vert-body">
                                <h4>{v.title}</h4>
                                <p className="vert-sub">{v.subtitle}</p>
                                <ul>
                                  {v.points.map((pt) => (
                                    <li key={pt}>
                                      {pt.split(/\[\[(.+?)\]\]/).map((part, k) =>
                                        k % 2 ? (
                                          <span key={k} className="vert-link">
                                            {part}
                                          </span>
                                        ) : (
                                          part
                                        )
                                      )}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </article>
                          ))}
                        </CardRail>
                      ) : blk.layout === "single" ? (
                        <div className="sq-shots" data-reveal>
                          {blk.images.map(fig)}
                        </div>
                      ) : (
                        <CardRail className={`sq-rail sq-rail--${blk.layout}`} label={blk.heading}>
                          {blk.images.map(fig)}
                        </CardRail>
                      )}
                    </div>
                  );
                });
                  return (
                    <>
                      {blocks?.slice(0, Math.max(sAt, 0))}
                      {screensBlock}
                      {blocks?.slice(Math.max(sAt, 0))}
                    </>
                  );
                })()}
                {h.extra ? (
                  <div className="vori-block">
                    <h3 className="vori-subhead">
                      <span className="vori-num">{pad((h.headline ? 1 : 0) + (h.screens ? 1 : 0) + (h.more?.length ?? 0) + 1)}</span>
                      {h.extra.heading}
                    </h3>
                    <CardRail className="vori-grid-3" label="Credibility projects">
                      {h.extra.items.map((item) => (
                        <article key={item.title} className="card">
                          <Placeholder src={item.image} alt={item.title} label="Image" />
                          <div className="card-body">
                            <h4>{item.title}</h4>
                            <p>{item.text}</p>
                            <SmartLink href={item.href} className="card-link">
                              {item.linkLabel} →
                            </SmartLink>
                          </div>
                        </article>
                      ))}
                    </CardRail>
                  </div>
                ) : null}
                </Collapsible>
              </div>
);

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <StickyHeader>
        <a href="#top" className="nav-logo">
          JL.
        </a>
        <nav className="nav-links" aria-label="Main">
          <a href="#about">Bio</a>
          <a href="#work">Experience</a>
          <div className="nav-dd">
            <a href="#deep" aria-haspopup="true">
              Deep dives
              <svg className="nav-dd-caret" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <div className="nav-dd-menu">
              {deepDives.map((d) => (
                <a key={d.id} href={`#${d.id}`} className="nav-dd-item">
                  <strong>{d.company}</strong>
                  <span>{d.label}</span>
                </a>
              ))}
            </div>
          </div>
          <a href="#services">Services</a>
          <a href="#words">Leadership</a>
          <a href="#contact" className="accent-link">
            Say hello →
          </a>
        </nav>
        <MobileMenu
          items={[
            { href: "#about", label: "Bio" },
            { href: "#work", label: "Experience" },
            { href: "#deep", label: "Deep dives", children: deepDives.map((d) => ({ href: `#${d.id}`, label: d.company })) },
            { href: "#services", label: "Services" },
            { href: "#words", label: "Leadership" },
            { href: "#contact", label: "Say hello →", accent: true },
          ]}
        />
      </StickyHeader>

      <main id="main">
        {/* Hero */}
        <section id="top" className="container hero">
          <div className="hero-glow" aria-hidden="true">
            <span className="glow glow--1" />
            <span className="glow glow--2" />
            <span className="glow glow--3" />
          </div>
          <div className="hero-text">
            <h1 className="muted hero-kicker">{site.h1}</h1>
            <TypeTitle
              className="hero-title"
              lines={[{ text: "Marketer." }, { text: "Strategist." }, { text: "Storyteller.", accent: true }]}
            />
            <p className="hero-intro">{site.heroIntro}</p>
            <div className="hero-social">
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Jesse Lopez on LinkedIn" title="LinkedIn">
                <svg className="hs-li" viewBox="0 0 24 24" aria-hidden="true">
                  <rect width="24" height="24" rx="4" fill="#0A66C2" />
                  <path
                    fill="#fff"
                    d="M5.3 9.2h2.9V19H5.3zM6.75 4.8a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4zM10.1 9.2h2.8v1.35h.04c.39-.74 1.34-1.52 2.76-1.52 2.95 0 3.5 1.94 3.5 4.47V19h-2.9v-4.85c0-1.16-.02-2.65-1.61-2.65-1.62 0-1.86 1.26-1.86 2.56V19h-2.9z"
                  />
                </svg>
              </a>
              <a href={links.sharebird} target="_blank" rel="noopener noreferrer" aria-label="Jesse Lopez on Sharebird" title="Sharebird">
                <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" dangerouslySetInnerHTML={{ __html: icons["bird"] }} />
              </a>
              <a href="#contact" aria-label="Email Jesse: go to the contact form" title="Email">
                <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" dangerouslySetInnerHTML={{ __html: icons["envelope-simple"] }} />
              </a>
            </div>
          </div>
          <div className="hero-photo">
            <img src="/images/hero.jpg" alt={`${site.name} seated on a wooden block, smiling`} />
          </div>
        </section>

        <LogoMarquee />

        {/* About */}
        <section id="about" className="container about">
          <div className="about-head">
            <img className="headshot" src="/images/headshot.jpg" alt={`Portrait of ${site.name}`} />
            <div>
              <p className="eyebrow sec-eyebrow about-eyebrow">Bio</p>
              <h2 className="h2">{bio.heading}</h2>
            </div>
          </div>
          <div className="about-body">
            {bio.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </section>

        {/* Principles */}
        <section className="principles">
          <div className="container">
            <p className="eyebrow sec-eyebrow">Marketing philosophy</p>
            <h2 className="principles-title">The best marketing is clear, compelling, and memorable.</h2>
            <div className="principles-grid" data-reveal>
              {principles.map((p, i) => (
                <div key={p.title} className="principle">
                  <div className="principle-top">
                    <svg
                      className="principle-icon"
                      viewBox="0 0 256 256"
                      fill="currentColor"
                      aria-hidden="true"
                      dangerouslySetInnerHTML={{ __html: icons[p.icon] ?? "" }}
                    />
                    <span className="principle-num">{pad(i + 1)}</span>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Work by company */}
        <section id="work" className="container work">
          <div className="work-head">
            <p className="eyebrow sec-eyebrow">Experience</p>
            <h2 className="work-title">
              Led impactful work
              <br />
              across <span className="accent">tech.</span>
            </h2>
          </div>
          {chapters.map((c, ci) => (
            <div key={c.company} className="chapter" id={companyId(c.company)} data-company={c.company}>
              <div className="chapter-head">
                <span className="eyebrow">{c.category}</span>
                <h3 className="chapter-company">{c.company}</h3>
                <p className="chapter-headline">{c.headline}</p>
                <p className="muted small">{c.note}</p>
                {deepFor[c.company] ? (
                  <a href={`#${deepFor[c.company]}`} className="highlight-link chapter-deep">
                    Read the deep dive →
                  </a>
                ) : null}
              </div>
              <CardRail className="chapter-cards" label={`${c.company} projects`}>
                {c.projects.map((p) => (
                  <article key={p.title} className="card">
                    {p.art === "chip" ? <ChipArt /> : <Placeholder src={p.image} alt={p.title} label={c.company} />}
                    <div className="card-body">
                      <h4>{p.title}</h4>
                      <p>{p.text}</p>
                      {youtubeId(p.href) && p.href !== "#" ? (
                        <VideoLink url={p.href} className="card-link">
                          ▶ {p.linkLabel}
                        </VideoLink>
                      ) : (
                        <SmartLink href={p.href} className="card-link">
                          {p.linkLabel} →
                        </SmartLink>
                      )}
                    </div>
                  </article>
                ))}
              </CardRail>
            </div>
          ))}
        </section>

        {/* Highlights */}
        <div className="deep" id="deep">
          <div className="container deep-open">
            <p className="eyebrow">Deep dives</p>
            <h2>Go deeper.</h2>
            <p className="deep-sub">Selected stories that show how I approach positioning, go-to-market, and storytelling.</p>
            <div className="deep-rule" />
          </div>
          <section className="container highlights">
            {highlights.slice(0, 1).map(renderHighlight)}
          </section>

          {/* Brex deep dive */}
          <section className="container vori brx" id="deep-brex" aria-labelledby="brex-title">
            <div className="highlight-head">
              <span className="highlight-stat">{brex.stat}</span>
              <div className="vori-headline">
                <h2 id="brex-title" className="highlight-title">
                  {brex.title}
                </h2>
              </div>
            </div>
            <DeepSummary s={brex.summary} />

            <div className="vori-block">
              <h3 className="vori-subhead">
                <span className="vori-num">01</span>
                {brex.reposition.heading}
              </h3>
              <p className="launch-text screens-text">{brex.reposition.text}</p>
              <BeforeAfter before={brex.reposition.before} after={brex.reposition.after} hint={brex.reposition.hint} />
            </div>

            <Collapsible>
            <div className="vori-block brx-cont">
              <h4 className="brx-sub">{brex.reposition.propsHeading}</h4>
              <CardRail className="vori-grid-3 brx-props" label="Brex value props">
                {brex.reposition.props.map((v) => (
                  <article key={v.title} className="card brx-card">
                    <div className="brx-card-img">
                      <img src={v.image} alt="" loading="lazy" {...imgDims(v.image)} />
                    </div>
                    <div className="card-body">
                      <h4>{v.title}</h4>
                      <p>{v.text}</p>
                    </div>
                  </article>
                ))}
              </CardRail>
            </div>

            <div className="vori-block">
              <h3 className="vori-subhead">
                <span className="vori-num">02</span>
                {brex.budgets.heading}
              </h3>
              <p className="launch-text screens-text">{brex.budgets.text}</p>
              <div className="brx-frame" data-reveal>
                <img src={brex.budgets.hero.image} alt={brex.budgets.hero.alt} loading="lazy" {...imgDims(brex.budgets.hero.image)} />
              </div>

              <h4 className="brx-sub">
                <span className="brx-letter">a</span>
                {brex.budgets.magicHeading}
              </h4>
              <div className="brx-magic-head">
                <p className="brx-magic-title">{brex.budgets.magicTitle}</p>
                <p className="brx-magic-sub">{brex.budgets.magicSub}</p>
              </div>
              <CardRail className="brx-magic" label="The magic of budgets">
                {brex.budgets.magic.map((m) => (
                  <article key={m.title} className="brx-m">
                    <div className="brx-m-img">
                      <img src={m.image} alt="" loading="lazy" {...imgDims(m.image)} />
                    </div>
                    <h5>{m.title}</h5>
                    <p>{m.text}</p>
                  </article>
                ))}
              </CardRail>

              <h4 className="brx-sub">
                <span className="brx-letter">b</span>
                {brex.budgets.narrativeHeading}
              </h4>
              <p className="launch-text brx-subtext">{brex.budgets.narrativeText}</p>
              <div className="brx-narr">
                <figure className="brx-video">
                  <video
                    src={brex.budgets.video.src}
                    poster={brex.budgets.video.poster}
                    controls
                    playsInline
                    muted
                    loop
                    autoPlay
                    preload="metadata"
                  />
                  <figcaption>{brex.budgets.video.caption}</figcaption>
                </figure>
              </div>

              <h4 className="brx-sub">
                <span className="brx-letter">c</span>
                {brex.budgets.usesHeading}
              </h4>
              <BrexTabs items={brex.budgets.uses} label="Budgets use cases" variant="rows" />
            </div>

            <div className="vori-block">
              <h3 className="vori-subhead">
                <span className="vori-num">03</span>
                {brex.ai.heading}
              </h3>
              <p className="launch-text screens-text">{brex.ai.text}</p>

              <h4 className="brx-sub">
                <span className="brx-letter">a</span>
                {brex.ai.archHeading}
              </h4>
              <div className="brx-arch" data-reveal>
                <img src={brex.ai.arch.image} alt={brex.ai.arch.alt} loading="lazy" data-zoom {...imgDims(brex.ai.arch.image)} />
              </div>
              <div className="brx-princ" data-reveal>
                {brex.ai.principles.map((p) => (
                  <div key={p.title} className="brx-pr">
                    <svg
                      className="brx-pr-icon"
                      viewBox="0 0 256 256"
                      fill="currentColor"
                      aria-hidden="true"
                      dangerouslySetInnerHTML={{ __html: icons[p.icon] ?? "" }}
                    />
                    <h5>{p.title}</h5>
                    <p>{p.text}</p>
                  </div>
                ))}
              </div>

              <h4 className="brx-sub">
                <span className="brx-letter">b</span>
                {brex.ai.audienceHeading}
              </h4>
              <BrexTabs items={brex.ai.audiences} label="Brex AI by audience" variant="shots" />

              <h4 className="brx-sub">
                <span className="brx-letter">c</span>
                {brex.ai.statsHeading}
              </h4>
              <div className="brx-stats" data-reveal>
                <p className="brx-stats-title">{brex.ai.statsTitle}</p>
                <p className="brx-stats-sub">{brex.ai.statsSub}</p>
                <div className="brx-stats-row">
                  {brex.ai.stats.map((st) => (
                    <div key={st.label} className="brx-stat">
                      <span className="brx-stat-top">
                        <svg
                          viewBox="0 0 256 256"
                          fill="currentColor"
                          aria-hidden="true"
                          dangerouslySetInnerHTML={{ __html: icons[st.icon] ?? "" }}
                        />
                        {st.label}
                      </span>
                      <span className="brx-stat-value">{st.value}</span>
                      <span className="brx-stat-text">{st.text}</span>
                    </div>
                  ))}
                </div>
                <p className="brx-stats-note">{brex.ai.statsNote}</p>
              </div>
            </div>

            <div className="vori-block">
              <h3 className="vori-subhead">
                <span className="vori-num">04</span>
                {brex.ebooks.heading}
              </h3>
              <p className="launch-text screens-text">{brex.ebooks.text}</p>
              <CardRail className="vori-grid-3" label="Brex ebooks">
                {brex.ebooks.items.map((e) => (
                  <article key={e.title} className="card brx-card">
                    <div className="brx-card-img brx-card-img--ebook">
                      <img src={e.image} alt="" loading="lazy" {...imgDims(e.image)} />
                    </div>
                    <div className="card-body">
                      <span className="brx-meta">
                        <span className="ad-tag">Ebook</span>
                        <span>{e.date}</span>
                      </span>
                      <h4>{e.title}</h4>
                      <p>{e.text}</p>
                      <SmartLink href={e.href} className="highlight-link brx-card-cta">
                        Read the ebook →
                      </SmartLink>
                    </div>
                  </article>
                ))}
              </CardRail>
            </div>

            <div className="vori-block">
              <h3 className="vori-subhead">
                <span className="vori-num">05</span>
                {brex.webinars.heading}
              </h3>
              <p className="launch-text screens-text">{brex.webinars.text}</p>
              <WebinarCards items={brex.webinars.items.map((w) => ({ ...w, tag: "Webinar" }))} label="Brex webinar" />
            </div>

            <div className="vori-block">
              <h3 className="vori-subhead">
                <span className="vori-num">06</span>
                {brex.accounting.heading}
              </h3>
              <p className="launch-text screens-text">{brex.accounting.text}</p>
              <div className="brx-acct-video">
                <VideoGrid items={[brex.accounting.video]} label="Brex accounting automation video" />
              </div>
              <CardRail className="vori-grid-3" label="Accounting automation">
                {brex.accounting.items.map((a) => (
                  <article key={a.title} className="card brx-card">
                    <div className="brx-card-img">
                      <img src={a.image} alt="" loading="lazy" {...imgDims(a.image)} />
                    </div>
                    <div className="card-body">
                      <h4>{a.title}</h4>
                      <p>{a.text}</p>
                    </div>
                  </article>
                ))}
              </CardRail>
            </div>

            <div className="vori-block">
              <h3 className="vori-subhead">
                <span className="vori-num">07</span>
                {brex.cases.heading}
              </h3>
              <p className="launch-text screens-text">{brex.cases.text}</p>
              <CardRail className="brx-cases" label="Brex case studies">
                {brex.cases.items.map((c) => (
                  <article key={c.title} className="brx-case">
                    <img src={c.image} alt={`${c.company} logo`} loading="lazy" {...imgDims(c.image)} />
                    <span className="brx-date">{c.date}</span>
                    <h5>{c.title}</h5>
                    <p>{c.text}</p>
                    <SmartLink href={c.href} className="highlight-link">
                      Read the story →
                    </SmartLink>
                  </article>
                ))}
              </CardRail>
            </div>

            <div className="vori-block">
              <h3 className="vori-subhead">
                <span className="vori-num">08</span>
                {brex.pricing.heading}
              </h3>
              <p className="launch-text screens-text">{brex.pricing.text}</p>
              <div className="brx-frame" data-reveal>
                <img src={brex.pricing.image} alt={brex.pricing.alt} loading="lazy" data-zoom {...imgDims(brex.pricing.image)} />
              </div>
              <SmartLink href={brex.pricing.href} className="highlight-link">
                {brex.pricing.linkLabel} →
              </SmartLink>
            </div>
            </Collapsible>
          </section>

          <section className="container highlights highlights--after">
            {highlights.slice(1).map(renderHighlight)}
          </section>


          {/* Vori spotlight */}
          <section className="container vori" id="deep-vori" aria-labelledby="vori-title">
            <div className="highlight-head">
              <span className="highlight-stat">{vori.stat}</span>
              <div className="vori-headline">
                <h2 id="vori-title" className="highlight-title">
                  {vori.title}
                </h2>
                {vori.subtitle ? <p className="muted">{vori.subtitle}</p> : null}
              </div>
            </div>
            <DeepSummary s={vori.summary} />

            <div className="vori-block">
              <h3 className="vori-subhead">
                <span className="vori-num">01</span>
                {vori.website.heading}
              </h3>
              <WebsiteStack pages={vori.website.pages} />
            </div>

            <Collapsible>
            <div className="vori-block">
              <h3 className="vori-subhead">
                <span className="vori-num">02</span>
                {vori.ads.heading}
              </h3>
              <p className="launch-text screens-text">{vori.ads.text}</p>
              <ScreenCarousel screens={vori.ads.items} label="Vori Meta ads" variant="ads" />
            </div>

            <div className="vori-block">
              <h3 className="vori-subhead">
                <span className="vori-num">03</span>
                {vori.press.heading}
              </h3>
              <p className="launch-text screens-text">{vori.press.text}</p>
              <div className="aw-grid" data-reveal>
                {vori.press.items.map((a) => (
                  <ArticleWindow key={a.href} {...a} host="progressivegrocer.com" source="Progressive Grocer" />
                ))}
              </div>
            </div>

            <div className="vori-block">
              <h3 className="vori-subhead">
                <span className="vori-num">04</span>
                {vori.videos.heading}
              </h3>
              <VideoGrid items={vori.videos.items} label="Vori video" />
            </div>

            <div className="vori-block">
              <h3 className="vori-subhead">
                <span className="vori-num">05</span>
                {vori.blog.heading}
              </h3>
              <p className="launch-text screens-text">{vori.blog.text}</p>
              <div className="bp">
                <ArticleWindow
                  {...vori.blog.featured}
                  host="vori.com/blog/what-is-a-grocery-operating-system"
                  source="The Grocer’s Playbook"
                />
                <div className="bp-feats" data-reveal>
                  <p className="bp-label">{vori.blog.featuresLabel}</p>
                  {vori.blog.features.map((f) => (
                    <div key={f.title} className="bp-f">
                      <svg
                        viewBox="0 0 256 256"
                        fill="currentColor"
                        aria-hidden="true"
                        dangerouslySetInnerHTML={{ __html: icons[f.icon] ?? "" }}
                      />
                      <div>
                        <b>{f.title}</b>
                        <span>{f.text}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <p className="bp-label bp-label--row">Sample articles</p>
              <div className="bp-row">
                {vori.blog.articles.map((a) => (
                  <a key={a.href} className="bp-card" href={a.href} target="_blank" rel="noopener noreferrer">
                    <span className="bp-img">
                      <img src={a.image} alt="" loading="lazy" {...imgDims(a.image)} />
                    </span>
                    <span className="bp-cap">
                      <span className="bp-tag">{a.tag}</span>
                      {a.title}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="vori-block">
              <h3 className="vori-subhead">
                <span className="vori-num">06</span>
                {vori.content.heading}
              </h3>
              <div className="vori-grid-2" data-reveal>
                {vori.content.items.map((item) => (
                  <Magazine
                    key={item.title}
                    title={item.title}
                    text={item.text}
                    cover={item.cover}
                    dir={item.pagesDir}
                    count={item.pageCount}
                    href={item.href}
                    linkLabel={item.linkLabel}
                  />
                ))}
              </div>
            </div>

            <div className="vori-block">
              <h3 className="vori-subhead">
                <span className="vori-num">07</span>
                {vori.caseStudies.heading}
              </h3>
              <div className="cases-wrap">
                <div className="cases-text">
                  <p className="launch-text">{vori.caseStudies.intro}</p>
                  <ul className="cases-uses" data-reveal>
                    {vori.caseStudies.uses.map((u) => (
                      <li key={u.title}>
                        <h4>{u.title}</h4>
                        <p>{u.text}</p>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="vori-cases" data-reveal>
                  {vori.caseStudies.items.map((c) => (
                    <a key={c.image} href={c.href} target="_blank" rel="noopener noreferrer" className="vori-case-link">
                      <img src={c.image} alt={c.alt} loading="lazy" className="vori-case" {...imgDims(c.image)} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="vori-block">
              <h3 className="vori-subhead">
                <span className="vori-num">08</span>
                {vori.chip.heading}
              </h3>
              <div className="launch">
                <div className="launch-media chip-section-media">
                  <img src={vori.chip.image} alt={vori.chip.alt} loading="lazy" {...imgDims(vori.chip.image)} />
                </div>
                <div className="launch-body">
                  <ul className="cases-uses" data-reveal>
                    {vori.chip.points.map((pt) => (
                      <li key={pt.title}>
                        <h4>{pt.title}</h4>
                        <p>{pt.text}</p>
                      </li>
                    ))}
                  </ul>
                  <SmartLink href={vori.chip.href} className="highlight-link">
                    {vori.chip.linkLabel} →
                  </SmartLink>
                </div>
              </div>
            </div>

            <div className="vori-block">
              <h3 className="vori-subhead">
                <span className="vori-num">09</span>
                {vori.launches.heading}
              </h3>
              <div className="launch">
                <div className="launch-media">
                  <Placeholder src={vori.launches.image} alt="Vori 2026 releases page" label="2026 releases page" />
                </div>
                <div className="launch-body">
                  <p className="launch-text">{vori.launches.text}</p>
                  <div className="launch-stats">
                    {vori.launches.stats.map((s) => (
                      <div key={s.label} className="launch-stat">
                        <span className="launch-stat-value"><CountUp value={s.value} /></span>
                        <span className="muted small">{s.label}</span>
                      </div>
                    ))}
                  </div>
                  <SmartLink href={vori.launches.href} className="highlight-link">
                    {vori.launches.linkLabel} →
                  </SmartLink>
                </div>
              </div>
              <ol className="launch-steps" data-reveal>
                {vori.launches.steps.map((s, i) => (
                  <li key={s.title} className="launch-step">
                    <span className="launch-step-num">{pad(i + 1)}</span>
                    <h4>{s.title}</h4>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="vori-block">
              <h3 className="vori-subhead">
                <span className="vori-num">10</span>
                {vori.emails.heading}
              </h3>
              <p className="launch-text screens-text">{vori.emails.text}</p>
              <div className="ema">
                {vori.emails.items.map((e) => (
                  <figure key={e.src} className="emc">
                    <figcaption>
                      <span className="ad-tag">{e.tag}</span>
                      {e.caption}
                    </figcaption>
                    <div className="em-win">
                      <div className="em-bar">
                        <i className="em-av" aria-hidden="true">V</i>
                        <div>
                          <b>Vori</b>
                          <span>{e.subject}</span>
                        </div>
                      </div>
                      <div className="em-crop">
                        <img src={e.src} alt={e.alt} loading="lazy" {...imgDims(e.src)} />
                      </div>
                    </div>
                  </figure>
                ))}
              </div>
            </div>

            </Collapsible>
          </section>

        </div>

        {/* Services */}
        <section id="services" className="container svc">
          <div className="svc-head">
            <p className="eyebrow sec-eyebrow">{services.eyebrow}</p>
            <h2>{services.title}</h2>
            <p className="svc-sub">{services.sub}</p>
          </div>
          {(() => {
            let n = 0;
            return services.groups.map((g) => (
              <div key={g.label} className="svc-group">
                <div className="svc-act">
                  <span className="svc-act-label">{g.label}</span>
                  <span className="svc-act-rule" />
                </div>
                <CardRail className="svc-grid" label={`Services: ${g.label}`}>
                  {g.cards.map((c) => {
                    n += 1;
                    return (
                      <article key={c.name} className={`svc-card${c.tag ? " svc-card--ai" : ""}`}>
                        <div className="svc-top">
                          <svg
                            className="svc-icon"
                            viewBox="0 0 256 256"
                            fill="currentColor"
                            aria-hidden="true"
                            dangerouslySetInnerHTML={{ __html: icons[c.icon] ?? "" }}
                          />
                          <span className="svc-meta">
                            {c.tag && <span className="svc-tag">{c.tag}</span>}
                            <span className="svc-num">{String(n).padStart(2, "0")}</span>
                          </span>
                        </div>
                        <h3>{c.name}</h3>
                        <p className="svc-line">{c.line}</p>
                        <ul>
                          {c.items.map((it) => (
                            <li key={it}>{it}</li>
                          ))}
                        </ul>
                      </article>
                    );
                  })}
                </CardRail>
              </div>
            ));
          })()}
          <a href="#contact" className="svc-cta">
            {services.cta}
          </a>
        </section>

        {/* Testimonials */}
        <section id="words" className="words">
          <div className="words-inner">
            <div className="words-head">
              <p className="eyebrow">Leadership</p>
              <h2>In their words.</h2>
              <p className="words-sub">What the people I&apos;ve managed say about working together.</p>
              <div className="words-rule" />
            </div>
            <QuoteSlider />
            <SmartLink href={links.recommendations} className="accent-link">
              Read all recommendations →
            </SmartLink>
          </div>
        </section>
      </main>

      <FloatingContact linkedin={links.linkedin} />
      <Motion />
      <ImageZoom />
      <AnchorFix />

      <footer id="contact" className="footer">
        <div className="container footer-inner">
          <div className="contact">
            <div className="contact-intro">
              <p className="eyebrow sec-eyebrow contact-eyebrow">{site.contactEyebrow}</p>
              <h2 className="footer-line">{site.contactTitle}</h2>
              <p className="contact-text">{site.contactText}</p>
              <SocialLinks className="footer-links" />
            </div>
            <ContactForm
              email={links.email}
              topics={site.contactTopics}
            />
          </div>
          <div className="footer-bottom">
            <p className="footer-motto">{site.footerLine}</p>
            <p className="footer-copy">
              © {new Date().getFullYear()} {site.name}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
