import { Certificate, GraduationCap } from "@phosphor-icons/react";
import SectionHeader from "../components/SectionHeader";
import {
  CERTIFICATIONS,
  EDUCATION,
  SKILLS,
  TIMELINE,
} from "../data/Content";

export default function Profile() {
  return (
    <section className="section" aria-labelledby="profile-title">
      <SectionHeader
        id="profile"
        index="03"
        meta="Record"
        title="Profile"
        lede="The record behind the work — education, skills, and the path so far."
      />

      <div className="profile-grid">
        <div className="hud-panel about-panel">
          <p className="panel-eyebrow mono">Operator note</p>
          <h2 className="panel-title">Between the notebook and the metric.</h2>
          <div className="about-copy">
            <p>
              I&apos;m Mohammed Zakwan, a BCA student at St. Joseph&apos;s
              University in Bengaluru, focused on machine learning and data. My
              work sits between the notebook and the metric: cleaning messy
              columns, choosing a sensible baseline, then testing whether a more
              complex model actually earns its place.
            </p>
            <p>
              I care about evaluation. A high accuracy score means little when
              the class is imbalanced, so I read confusion matrices, per-class
              precision and recall, and residuals before trusting a result.
              Right now I&apos;m looking for an ML / AI internship where I can
              learn from a team that ships.
            </p>
          </div>
        </div>

        <div className="hud-panel edu-panel">
          <p className="panel-eyebrow mono">
            <GraduationCap size={14} weight="bold" aria-hidden="true" />
            Education
          </p>
          <h2 className="edu-degree">{EDUCATION.degree}</h2>
          <p className="edu-school">{EDUCATION.school}</p>
          <p className="edu-period mono">{EDUCATION.period}</p>

          <div className="edu-cgpa">
            <span className="cgpa-value">{EDUCATION.cgpa}</span>
            <span className="cgpa-max mono">
              / {EDUCATION.cgpaOutOf} CGPA
            </span>
          </div>

          <p className="edu-course">{EDUCATION.coursework}</p>
        </div>
      </div>

      <div className="skills-grid">
        {SKILLS.map((group, index) => (
          <div className="hud-panel skill-panel" key={group.category}>
            <div className="skill-head">
              <span className="mono skill-count">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="skill-category">{group.category}</h3>
            </div>
            <ul className="skill-list">
              {group.items.map((item) => (
                <li key={item}>
                  <span className="skill-dot" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="profile-lower">
        <div className="hud-panel timeline-panel">
          <p className="panel-eyebrow mono">Trajectory</p>
          <ol className="timeline">
            {TIMELINE.map((entry) => (
              <li className="timeline-item" key={entry.year}>
                <span className="timeline-year mono">{entry.year}</span>
                <span className="timeline-title">{entry.title}</span>
                <span className="timeline-note">{entry.note}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="cert-stack">
          {CERTIFICATIONS.map((cert) => (
            <div className="hud-panel cert-panel" key={cert.title}>
              <span className="cert-icon" aria-hidden="true">
                <Certificate size={22} weight="bold" />
              </span>
              <p className="panel-eyebrow mono">Certification</p>
              <h2 className="cert-title">{cert.title}</h2>
              <p className="cert-issuer mono">{cert.issuer}</p>
              <p className="cert-note">{cert.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
