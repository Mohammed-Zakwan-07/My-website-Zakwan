import { CONTACT } from "../data/Content";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading">
      <div className="section">
        <hr className="section-rule" />

        <div style={{ marginTop: "56px" }}>
          <h2 className="contact-heading" id="contact-heading">
            Let's build something.
          </h2>

          <p className="contact-note">
            Open to internships, collaborations, and interesting conversations.
          </p>

          <a
            className="contact-email"
            href={`mailto:${CONTACT.email}`}
            aria-label={`Send email to ${CONTACT.email}`}
          >
            {CONTACT.email}
          </a>

          <nav className="contact-links-list" aria-label="Social links">
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
            >
              GitHub
            </a>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
            >
              LinkedIn
            </a>
            <a href={`tel:${CONTACT.phone}`} aria-label={`Call ${CONTACT.phone}`}>
              {CONTACT.phone}
            </a>
          </nav>
        </div>
      </div>
    </section>
  );
}
