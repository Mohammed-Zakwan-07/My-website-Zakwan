import { EDUCATION, CERTIFICATIONS, TIMELINE } from "../data/Content";

function TimelineSection({ items }) {
  return (
    <div className="timeline">
      <div className="timeline-label">The path so far</div>
      <ol className="timeline-list" aria-label="Timeline">
        {items.map((item, i) => (
          <li className="timeline-entry" key={i}>
            <span className="timeline-year">{item.year}</span>
            <div>
              <h4>{item.title}</h4>
              <p>{item.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Education() {
  return (
    <section id="background" aria-labelledby="education-heading">
      <div className="section">
        <hr className="section-rule" />

        <div style={{ marginTop: "56px" }}>
          {/* Header */}
          <header className="education-header">
            <p className="education-period">{EDUCATION.period}</p>
            <h2 className="education-degree" id="education-heading">
              {EDUCATION.degree}
            </h2>
            <p className="education-school">{EDUCATION.school}</p>
          </header>

          {/* Stats row */}
          <div className="education-stats">
            {/* CGPA */}
            <div>
              <div className="stat-block-label">CGPA</div>
              <div>
                <span className="cgpa-value">{EDUCATION.cgpa}</span>
                <span className="cgpa-denominator">/ {EDUCATION.cgpaOutOf}</span>
              </div>
            </div>

            {/* Semester breakdown */}
            <div>
              <div className="stat-block-label">Semester breakdown</div>
              <ul className="semester-list">
                {EDUCATION.semesters.map((sem) => (
                  <li key={sem.label} className="semester-item">
                    {sem.label}
                    <span className="semester-score">{sem.score}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Coursework */}
          <div className="coursework-section">
            <div className="coursework-label">Coursework</div>
            <div className="course-list" role="list" aria-label="Coursework">
              {EDUCATION.coursework.map((course) => (
                <span key={course} role="listitem">{course}</span>
              ))}
            </div>
          </div>

          {/* Certifications */}
          {CERTIFICATIONS.map((cert) => (
            <div key={cert.title} className="certification-block">
              <div className="stat-block-label">Certification</div>
              <h3 className="certification-title">{cert.title}</h3>
              <p className="certification-issuer">{cert.issuer}</p>
              <p className="certification-note">{cert.note}</p>
            </div>
          ))}

          {/* Timeline */}
          <TimelineSection items={TIMELINE} />
        </div>
      </div>
    </section>
  );
}
