"use client";

import { ArrowDown, Check, Menu, Pause, Play, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { siteConfig } from "@/data/site";
import { capabilities, concepts, conceptCategories, packages, principles, processStages, type ConceptCategory } from "@/data/content";

type RevealProps = { children: React.ReactNode; className?: string; delay?: number };

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("is-visible");
          observer.unobserve(node);
        }
      },
      { threshold: 0.14 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const links = [
    ["The film", "#film"],
    ["Work", "#work"],
    ["Services", "#services"],
    ["Process", "#process"],
    ["Pricing", "#pricing"],
  ];

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#top" aria-label="Creative Growth Studio home">
          <span className="brand-mark">cg<span>.</span></span>
          <span className="brand-name">Creative<br />Growth Studio</span>
        </a>
        <nav className={`primary-nav ${menuOpen ? "is-open" : ""}`} id="primary-navigation" aria-label="Main navigation">
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-mobile-cta" href="#contact" onClick={() => setMenuOpen(false)}>Request a creative audit</a>
        </nav>
        <a className="button button-small button-outline header-cta" href="#contact">Start a conversation</a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
        </button>
      </div>
    </header>
  );
}

function ConceptArt({ kind }: { kind: string }) {
  return (
    <div className={`concept-art concept-art-${kind}`} aria-hidden="true">
      <div className="concept-grain" />
      {kind === "skin" && <><div className="skin-disc" /><div className="skin-jar"><span /></div><div className="skin-glint" /></>}
      {kind === "object" && <><div className="object-frame" /><div className="object-device"><span /><i /></div><div className="object-light" /></>}
      {kind === "scent" && <><div className="scent-orb" /><div className="scent-bottle"><span /><i /></div><div className="scent-shadow" /></>}
      {kind === "ritual" && <><div className="ritual-window" /><div className="ritual-vase"><span /></div><div className="ritual-leaf ritual-leaf-one" /><div className="ritual-leaf ritual-leaf-two" /></>}
    </div>
  );
}

function ConceptSection() {
  const [activeCategory, setActiveCategory] = useState<ConceptCategory>("All concepts");
  const filtered = useMemo(
    () => activeCategory === "All concepts" ? concepts : concepts.filter((concept) => concept.category === activeCategory),
    [activeCategory],
  );

  return (
    <section className="section section-work" id="work">
      <div className="container">
        <Reveal className="section-heading-row">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> Selected directions</p>
            <h2 className="section-heading">A point of view<br /><em>in every frame.</em></h2>
          </div>
          <p className="section-intro">Every production starts with a clear idea. These self-initiated studies show the kinds of visual worlds we explore. They are speculative concepts, not commissioned client work.</p>
        </Reveal>
        <div className="filter-bar" role="group" aria-label="Filter speculative concepts">
          {conceptCategories.map((category) => (
            <button key={category} type="button" className={activeCategory === category ? "filter-button active" : "filter-button"} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>{category}</button>
          ))}
        </div>
        <div className="concept-grid">
          {filtered.map((concept, index) => (
            <Reveal key={concept.id} className={`concept-card concept-card-${concept.id}`} delay={index * 80}>
              <div className="concept-media"><ConceptArt kind={concept.id} /><span className="concept-tag">{concept.note}</span></div>
              <div className="concept-meta"><div><p className="micro-label">{concept.category} / {concept.format}</p><h3>{concept.title}</h3></div><span className="concept-index">0{concepts.findIndex((item) => item.id === concept.id) + 1}</span></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const filmChapters = [
  { start: 0, end: 6.08, label: "Find the idea", title: "Every film starts with a feeling.", body: "Choose the person, product and moment the audience should remember." },
  { start: 6.08, end: 12.16, label: "Make a world", title: "Give the idea a world of its own.", body: "Explore scenes, styles, motion and light before settling on a direction." },
  { start: 12.16, end: 16.72, label: "Direct the frame", title: "Keep shaping until it feels right.", body: "Refine the strongest moments, composition and detail with intention." },
  { start: 16.72, end: 21.5, label: "Build the cut", title: "Make every second earn its place.", body: "Edit the idea into a film that fits its format and where it will be seen." },
];

function FilmExperience() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(21.4);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsPlaying(false);
      return;
    }
    video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    return () => video.pause();
  }, []);

  function updateFilmTime(video: HTMLVideoElement) {
    const time = video.currentTime;
    setCurrentTime(time);
    const nextChapter = filmChapters.findIndex((chapter) => time >= chapter.start && time < chapter.end);
    setActiveChapter(Math.max(0, nextChapter));
  }

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => setIsPlaying(false));
    else video.pause();
  }

  function seekTo(time: number) {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = time;
    updateFilmTime(video);
    video.play().catch(() => setIsPlaying(false));
  }

  const chapter = filmChapters[activeChapter];

  return (
    <section className="film-experience" id="film" aria-label="A short film about the creative process">
      <video
        ref={videoRef}
        className="film-picture"
        src="/videos/studio-film.mp4"
        poster="/images/studio-film.webp"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onTimeUpdate={(event) => updateFilmTime(event.currentTarget)}
        aria-label="Cinematic montage of AI video creative work"
      />
      <div className="film-vignette" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />
      <div className="film-topline">
        <span>Creative Growth Studio <i>/</i> Original film</span>
        <span>AI video, directed with intent</span>
      </div>
      <div className="film-copy" key={activeChapter}>
        <p className="film-chapter-label"><span>{String(activeChapter + 1).padStart(2, "0")}</span> / {chapter.label}</p>
        <h1>{chapter.title}</h1>
        <p className="film-chapter-body">{chapter.body}</p>
      </div>
      <a className="film-scroll-cue" href="#approach"><span>Enter the studio</span><ArrowDown size={14} strokeWidth={1.5} /></a>
      <div className="film-controls" aria-label="Film controls">
        <div className="film-chapter-list" aria-label="Film chapters">
          {filmChapters.map((item, index) => (
            <button
              className={`film-chapter-button ${index === activeChapter ? "is-active" : ""}`}
              key={item.label}
              type="button"
              aria-current={index === activeChapter ? "step" : undefined}
              onClick={() => seekTo(item.start)}
            >
              <span className="film-chapter-marker" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
        <div className="film-control-row">
          <button className="film-play-button" type="button" onClick={togglePlayback} aria-label={isPlaying ? "Pause film" : "Play film"}>
            {isPlaying ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
          </button>
          <input
            className="film-scrubber"
            type="range"
            min={0}
            max={duration || 1}
            step={0.05}
            value={Math.min(currentTime, duration || 1)}
            aria-label="Seek through the film"
            style={{ "--film-progress": `${duration ? (currentTime / duration) * 100 : 0}%` } as React.CSSProperties}
            onChange={(event) => seekTo(Number(event.currentTarget.value))}
          />
          <span className="film-duration">{Math.floor(duration / 60)}:{String(Math.floor(duration % 60)).padStart(2, "0")}</span>
        </div>
      </div>
    </section>
  );
}

type ContactFormKind = "studio" | "billing" | "partnership";

const contactFormOptions: { id: ContactFormKind; label: string; recipient: string }[] = [
  { id: "studio", label: "Creative audit", recipient: "studio@zestai.in" },
  { id: "billing", label: "Billing", recipient: "billing@zestai.in" },
  { id: "partnership", label: "Partnerships", recipient: "partnerships@zestai.in" },
];

function ContactForm() {
  const [formKind, setFormKind] = useState<ContactFormKind>("studio");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "">("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const selectedForm = contactFormOptions.find((item) => item.id === formKind)!;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity() || isSubmitting) return;

    setIsSubmitting(true);
    setMessage("");
    setMessageType("");

    try {
      const fields = Object.fromEntries([...new FormData(form).entries()].filter(([key]) => key !== "website_confirm"));
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ kind: formKind, fields }),
      });
      const result = (await response.json().catch(() => ({}))) as { error?: string; useBrowserDelivery?: boolean };
      if (!response.ok) throw new Error(result.error || "We couldn't send your request. Please try again.");

      if (result.useBrowserDelivery) {
        const subjectContext = String(fields.brand || fields.company || fields.organization || fields.name || "New request")
          .replace(/[\r\n]+/g, " ")
          .slice(0, 120);
        const subject = `${formKind === "studio" ? "Creative audit request" : formKind === "billing" ? "Billing inquiry" : "Partnership inquiry"} — ${subjectContext}`;
        const delivery = await fetch(`https://formsubmit.co/ajax/${selectedForm.recipient}`, {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ ...fields, _replyto: fields.email, _subject: subject, _template: "table" }),
        });
        const deliveryResult = (await delivery.json().catch(() => ({}))) as { success?: unknown };
        if (!delivery.ok || deliveryResult.success === false || deliveryResult.success === "false") {
          throw new Error("We couldn't send your request right now. Please try again shortly.");
        }
      }

      setMessage(`Thanks — your message has been submitted to ${selectedForm.recipient}.`);
      setMessageType("success");
      form.reset();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "We couldn't send your request. Please try again.");
      setMessageType("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="contact-form-panel">
      <div className="contact-form-tabs" role="group" aria-label="Choose the right team">
        {contactFormOptions.map((item) => (
          <button
            className={`contact-form-tab ${item.id === formKind ? "is-active" : ""}`}
            key={item.id}
            type="button"
            aria-pressed={item.id === formKind}
            disabled={isSubmitting}
            onClick={() => {
              setFormKind(item.id);
              setMessage("");
              setMessageType("");
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className="inquiry-destination">Your message will go to <strong>{selectedForm.recipient}</strong>.</p>
      <form className="audit-form" onSubmit={handleSubmit}>
        <div className="form-honeypot" aria-hidden="true">
          <label>Leave this field empty<input name="website_confirm" tabIndex={-1} autoComplete="off" /></label>
        </div>

        {formKind === "studio" && (
          <div className="form-grid">
            <label className="field"><span>Full name</span><input name="name" autoComplete="name" placeholder="Your name" required /></label>
            <label className="field"><span>Work email</span><input name="email" type="email" autoComplete="email" placeholder="you@company.com" required /></label>
            <label className="field"><span>Brand or company</span><input name="brand" autoComplete="organization" placeholder="Company name" required /></label>
            <label className="field"><span>Website URL</span><input name="website" type="url" placeholder="https://" /></label>
            <label className="field"><span>Monthly advertising budget</span><select name="budget" defaultValue="" required><option value="" disabled>Select a range</option><option>Under $5,000</option><option>$5,000–$20,000</option><option>$20,000–$75,000</option><option>$75,000+</option><option>Prefer not to say</option></select></label>
            <label className="field"><span>Desired monthly video volume</span><select name="volume" defaultValue="" required><option value="" disabled>Select a range</option><option>1–4 videos</option><option>5–10 videos</option><option>11–20 videos</option><option>More than 20 videos</option><option>Not sure yet</option></select></label>
            <label className="field field-full"><span>Current advertising challenge</span><input name="challenge" placeholder="What would you like to improve?" required /></label>
            <label className="field field-full"><span>Creative requirements</span><textarea name="requirements" rows={4} placeholder="Tell us about the formats, products or audiences you have in mind." required /></label>
          </div>
        )}

        {formKind === "billing" && (
          <div className="form-grid">
            <label className="field"><span>Full name</span><input name="name" autoComplete="name" placeholder="Your name" required /></label>
            <label className="field"><span>Work email</span><input name="email" type="email" autoComplete="email" placeholder="you@company.com" required /></label>
            <label className="field"><span>Brand or company</span><input name="company" autoComplete="organization" placeholder="Company name" required /></label>
            <label className="field"><span>Invoice or project reference</span><input name="reference" placeholder="Optional reference number" /></label>
            <label className="field field-full"><span>Billing topic</span><select name="topic" defaultValue="" required><option value="" disabled>Select a topic</option><option>Invoice or receipt</option><option>Payment status</option><option>Update billing details</option><option>Refund or credit</option><option>Other billing question</option></select></label>
            <label className="field field-full"><span>How can we help?</span><textarea name="message" rows={4} placeholder="Describe the billing question. Please don't include card numbers or passwords." required /></label>
          </div>
        )}

        {formKind === "partnership" && (
          <div className="form-grid">
            <label className="field"><span>Full name</span><input name="name" autoComplete="name" placeholder="Your name" required /></label>
            <label className="field"><span>Work email</span><input name="email" type="email" autoComplete="email" placeholder="you@company.com" required /></label>
            <label className="field"><span>Organization</span><input name="organization" autoComplete="organization" placeholder="Company or organization" required /></label>
            <label className="field"><span>Website URL</span><input name="website" type="url" placeholder="https://" /></label>
            <label className="field field-full"><span>Partnership type</span><select name="partnershipType" defaultValue="" required><option value="" disabled>Select a collaboration type</option><option>Creator or UGC collaboration</option><option>Agency partnership</option><option>Brand collaboration</option><option>Production or technology partner</option><option>Other</option></select></label>
            <label className="field field-full"><span>Tell us about the opportunity</span><textarea name="message" rows={4} placeholder="Share the idea, audience and what a successful collaboration could look like." required /></label>
          </div>
        )}

        <div className="form-submit-row">
          <button type="submit" className="button button-light" disabled={isSubmitting}>
            {isSubmitting ? "Sending…" : formKind === "studio" ? "Request my creative audit" : formKind === "billing" ? "Send billing request" : "Send partnership inquiry"}
          </button>
          <p>{formKind === "studio" ? "We will use your answers to prepare a focused first conversation." : formKind === "billing" ? "We'll reply to the email address you provide." : "Tell us a little about the collaboration you have in mind."}</p>
        </div>
        {message && <p className={`form-message ${messageType}`} role="status" aria-live="polite">{message}</p>}
      </form>
    </div>
  );
}

export default function StudioSite() {
  useEffect(() => {
    document.documentElement.classList.add("reveal-ready");
    return () => document.documentElement.classList.remove("reveal-ready");
  }, []);

  return (
    <div className="site-shell" id="top">
      <Header />

      <main>
        <FilmExperience />
        <section className="intro-band" id="approach">
          <div className="container intro-band-inner">
            <p className="eyebrow">The studio model</p>
            <p className="intro-statement">We turn products into advertising campaigns.<br /><em>From creative intelligence to continuous iteration.</em></p>
            <span className="intro-mark">C / G</span>
          </div>
        </section>

        <ConceptSection />

        <section className="section section-services" id="services">
          <div className="container">
            <Reveal className="section-heading-row">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> The creative growth engine</p>
                <h2 className="section-heading">Your creative department.<br /><em>Without the overhead.</em></h2>
              </div>
              <p className="section-intro">A connected team and system for research, concepts, production and considered iteration. Strategy gives the work direction before production begins.</p>
            </Reveal>
            <div className="capability-list">
              {capabilities.map((capability, index) => (
                <Reveal className="capability-row" key={capability.title} delay={(index % 2) * 60}>
                  <span className="capability-index">{String(index + 1).padStart(2, "0")}</span>
                  <div className="capability-main"><h3>{capability.title}</h3><p>{capability.text}</p></div>
                  <span className="capability-tag">{capability.tag}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="process-section" id="process">
          <div className="container">
            <Reveal className="process-heading">
              <p className="eyebrow"><span className="eyebrow-line" /> How we work</p>
              <h2 className="section-heading">From product to campaign.<br /><em>Without the chaos.</em></h2>
            </Reveal>
            <div className="process-track">
              {processStages.map((stage, index) => (
                <Reveal className="process-step" key={stage.number} delay={index * 60}>
                  <span className="process-number">{stage.number}</span>
                  <span className="process-node" />
                  <h3>{stage.title}</h3>
                  <p>{stage.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-pricing" id="pricing">
          <div className="container">
            <Reveal className="section-heading-row">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> Monthly engagements</p>
                <h2 className="section-heading">A clear scope.<br /><em>A stronger rhythm.</em></h2>
              </div>
              <p className="section-intro">Defined monthly deliverables, direct communication and an organized production queue. Each engagement is scoped to the quantities and revision rounds listed below.</p>
            </Reveal>
            <div className="pricing-grid">
              {packages.map((packageItem) => (
                <article className={`price-card ${packageItem.featured ? "price-card-featured" : ""}`} key={packageItem.name}>
                  {packageItem.featured && <div className="recommended-label"><span /> Recommended</div>}
                  <div className="price-card-top">
                    <p className="micro-label">{packageItem.name}</p>
                    <h3>{packageItem.price}<span> / month</span></h3>
                    <p className="package-description">{packageItem.description}</p>
                  </div>
                  <ul className="package-features">
                    {packageItem.features.map((feature) => <li key={feature}><Check size={15} strokeWidth={1.6} /><span>{feature}</span></li>)}
                  </ul>
                  <a className={`button ${packageItem.featured ? "button-light" : "button-outline"}`} href="#contact">Discuss this package</a>
                </article>
              ))}
            </div>
            <div className="enterprise-note"><span>For larger teams</span><p>Need a different cadence or a wider production scope? <a href="#contact">Discuss an enterprise engagement.</a></p></div>
            <p className="pricing-disclaimer">Third-party licensing, media spend and production needs outside the listed scope are discussed before work begins. No package guarantees advertising results.</p>
          </div>
        </section>

        <section className="promise-section">
          <div className="container promise-layout">
            <Reveal className="promise-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> The partnership promise</p>
              <h2 className="section-heading">No agency games.<br /><em>No creative chaos.</em></h2>
              <p>Clear expectations make better work possible. We keep scope, timing, revisions and ownership in view throughout the engagement.</p>
              <div className="turnaround-note"><span className="turnaround-number">72</span><span><strong>Hour first-concept commitment</strong><small>For eligible standard projects after complete onboarding, briefing and asset receipt.</small></span></div>
            </Reveal>
            <div className="principle-list">
              {principles.map((principle, index) => <Reveal className="principle-item" key={principle} delay={index * 40}><span>{String(index + 1).padStart(2, "0")}</span><p>{principle}</p></Reveal>)}
            </div>
          </div>
        </section>

        <section className="about-section">
          <div className="container about-grid">
            <Reveal className="about-left"><p className="eyebrow"><span className="eyebrow-line" /> A point of view</p><h2 className="section-heading">Great advertising<br />starts <em>before the<br />camera rolls.</em></h2></Reveal>
            <Reveal className="about-right" delay={100}>
              <p className="about-lede">We bring advertising intelligence, creative direction, AI-native production and disciplined iteration into one working system.</p>
              <div className="belief-list">
                <p><span>01</span> Strategy before generation.</p>
                <p><span>02</span> Story before spectacle.</p>
                <p><span>03</span> Quality before quantity.</p>
                <p><span>04</span> Testing before assumptions.</p>
                <p><span>05</span> Transparency before promises.</p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-layout">
            <Reveal className="contact-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> Talk to our team</p>
              <h2 className="section-heading">What can we<br /><em>help you with?</em></h2>
              <p>Choose the right team and tell us what you need. Your message will be sent to the matching studio inbox.</p>
              <div className="contact-aside"><span className="contact-aside-mark">CGS</span><p>Studio inquiries, billing support and partnership proposals each go to the right team.</p></div>
            </Reveal>
            <Reveal className="contact-form-wrap" delay={100}><ContactForm /></Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-top">
          <a className="brand footer-brand" href="#top"><span className="brand-mark">cg<span>.</span></span><span className="brand-name">Creative<br />Growth Studio</span></a>
          <p>Creative intelligence.<br />Cinematic execution.</p>
          <a className="footer-top-link" href="#top">Back to top</a>
        </div>
        <div className="container footer-bottom"><span>© <span suppressHydrationWarning>{new Date().getFullYear()}</span> {siteConfig.name}</span><span>Strategy before generation. Story before spectacle.</span><span>Made for the next idea.</span></div>
      </footer>
    </div>
  );
}
