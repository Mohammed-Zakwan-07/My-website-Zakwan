import { CONTACT } from "../data/Content";

export default function Contact() {
  return (
    <section id="contact" className="section section--contact" aria-labelledby="contact-heading">
      <div className="section-inner">
        <p className="section-label">
          <span className="section-label-num">05</span>
          Contact
        </p>

        <div className="contact-grid">
          <h2 className="contact-title" id="contact-heading">
            Have a problem
            <br /> <em>worth modelling?</em>
          </h2>

          <div className="contact-copy">
            <p>
              I&apos;m looking for ML / AI internships and collaborations. Email
              is the fastest way to reach me.
            </p>

            <a
              className="contact-email"
              href={`mailto:${CONTACT.email}`}
              aria-label={`Send an email to ${CONTACT.email}`}
            >
              {CONTACT.email}
            </a>

            <div className="contact-links">
              {CONTACT.github && (
                <a
                  href={CONTACT.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Mohammed Zakwan on GitHub"
                >
                  GitHub
                </a>
              )}
              {CONTACT.linkedin && (
                <a
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Mohammed Zakwan on LinkedIn"
                >
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="contact-foot">
          <span className="mono">Bengaluru, India</span>
          <span className="mono">Open to internships</span>
        </div>
      </div>
    </section>
  );
}
