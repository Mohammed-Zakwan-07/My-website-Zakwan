import { CONTACT } from "../data/Content";

export default function Hero() {
  return (
    <>
      {/* Skip to main content — accessibility */}
      <a
        href="#work"
        className="skip-link"
      >
        Skip to content
      </a>

      <section id="hero" aria-label="Introduction">
        <div className="hero">
          <div className="hero-topline">
            <span>Mohammed Zakwan</span>
            <span className="sep" aria-hidden="true">/</span>
            <span>Developer</span>
            <span className="sep" aria-hidden="true">/</span>
            <span>Bengaluru, India</span>
          </div>

          <h1>I build software. I study how it works.</h1>

          <p className="hero-description">
            I'm a BCA student exploring software engineering and data
            through practical projects and problem-solving.
          </p>

          <nav aria-label="Quick navigation" className="hero-links">
            <a href="#work">View selected work</a>
            <a href={`mailto:${CONTACT.email}`}>Get in touch</a>
          </nav>
        </div>
      </section>
    </>
  );
}
