import { SKILLS } from "../data/Content";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading">
      <div className="section">
        <hr className="section-rule" />

        <div style={{ marginTop: "56px" }}>
          <h2 className="about-heading" id="about-heading">
            About
          </h2>

          <div className="about-body">
            <p>
              I'm a BCA student at St. Joseph's University, Bengaluru,
              interested in building useful software and understanding the
              data behind it. My work moves between frontend development,
              machine learning, databases, and problem-solving.
            </p>
            <p>
              I learn best by building things rather than keeping
              everything inside tutorials — which is why most of what I
              know came from shipping actual projects.
            </p>
          </div>

          {/* Capabilities — grouped, compact */}
          <div className="skills-grid" role="list" aria-label="Capabilities">
            {SKILLS.map((group) => (
              <div className="skill-row" key={group.category} role="listitem">
                <div className="skill-category">{group.category}</div>
                <div className="skill-items">{group.items.join(", ")}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
