import { CONTACT } from "../data/Content";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-top" aria-hidden="true">
        <span className="mono">Portfolio / 2026</span>
        <span className="mono">01 — Introduction</span>
        <span className="mono hero-top-coords">
          12.9716° N / 77.5946° E
        </span>
      </div>

      <div className="hero-main">
        <h1 className="hero-title" id="hero-heading">
          <span className="hero-line">I make</span>{" "}
          <span className="hero-line hero-line--one">things.</span>{" "}
          <span className="hero-line hero-line--two">Then question</span>{" "}
          <span className="hero-line hero-line--three">how they work.</span>
        </h1>

        <aside className="hero-aside" aria-label="Introduction">
          <p className="hero-identity">
            <span>Mohammed Zakwan</span>
            <span className="hero-identity-role">ML Engineer</span>
            <span>Bengaluru, IN</span>
          </p>

          <p className="hero-note">
            I&apos;m a BCA student building machine learning systems — training,
            evaluating, and interrogating models until the numbers make sense.
          </p>

          <div className="hero-links">
            <a href="#work" className="link-cta">
              Explore my work
            </a>
            <a href={`mailto:${CONTACT.email}`} className="link-quiet">
              Get in touch
            </a>
          </div>
        </aside>
      </div>

      <div className="hero-foot">
        <span className="mono">BCA — St. Joseph&apos;s University</span>
        <span className="hero-scroll">
          <span className="hero-scroll-line" aria-hidden="true" />
          Scroll
        </span>
      </div>
    </section>
  );
}
