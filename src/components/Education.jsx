import { CERTIFICATIONS, EDUCATION, TIMELINE } from "../data/Content";

export default function Education() {
  return (
    <section id="background" className="section" aria-labelledby="background-heading">
      <div className="section-inner">
        <header className="section-head">
          <p className="section-label">
            <span className="section-label-num">04</span>
            Background
          </p>
          <div className="section-head-grid">
            <h2 className="section-title" id="background-heading">
              Background.
            </h2>
            <p className="section-lede">
              A degree in progress, a machine learning course, and the work
              that came out of both.
            </p>
          </div>
        </header>

        <div className="background-grid">
          <div className="education-block">
            <span className="mono">Education</span>
            <h3>{EDUCATION.degree}</h3>
            <p className="education-school">{EDUCATION.school}</p>

            <dl className="education-meta">
              <div>
                <dt className="mono">Period</dt>
                <dd>{EDUCATION.period}</dd>
              </div>
              <div>
                <dt className="mono">CGPA</dt>
                <dd>
                  {EDUCATION.cgpa}
                  <span> / {EDUCATION.cgpaOutOf}</span>
                </dd>
              </div>
            </dl>

            <p className="education-coursework">
              <span className="mono">Coursework</span>
              {EDUCATION.coursework}
            </p>
          </div>

          <div className="timeline">
            <span className="mono">Path</span>
            <ol className="timeline-list">
              {TIMELINE.map((item) => (
                <li key={item.title}>
                  <span className="timeline-year">{item.year}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {CERTIFICATIONS.map((certification) => (
          <div className="certification" key={certification.title}>
            <span className="mono">Certification</span>
            <div>
              <h3>{certification.title}</h3>
              <p className="certification-issuer">{certification.issuer}</p>
              <p>{certification.note}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
