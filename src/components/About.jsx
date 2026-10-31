import { SKILLS } from "../data/Content";

export default function About() {
  return (
    <section id="about" className="section section--bone" aria-labelledby="about-heading">
      <div className="section-inner">
        <header className="section-head">
          <p className="section-label section-label--ink">
            <span className="section-label-num">03</span>
            About
          </p>

          <div className="about-lead">
            <h2 className="about-title" id="about-heading">
              I learn by building,
              <br /> <em>then taking it apart.</em>
            </h2>

            <div className="about-copy">
              <p>
                I&apos;m a BCA student at St. Joseph&apos;s University, Bengaluru.
                My work centres on machine learning — cleaning a dataset,
                choosing a baseline, comparing models, and reading the metrics
                until I can explain what the model actually learned.
              </p>
              <p>
                I&apos;m early in that path and deliberate about it. I&apos;d
                rather understand why one model beats another on a shared
                holdout than collect tools I can&apos;t defend. Most of what I
                know has come from building, breaking, and rebuilding small
                projects.
              </p>
            </div>
          </div>
        </header>

        <dl className="about-facts">
          <div>
            <dt className="mono">Currently</dt>
            <dd>BCA, St. Joseph&apos;s University</dd>
          </div>
          <div>
            <dt className="mono">Focus</dt>
            <dd>Machine learning &amp; data</dd>
          </div>
          <div>
            <dt className="mono">Open to</dt>
            <dd>ML / AI internships</dd>
          </div>
        </dl>

        <div className="capabilities">
          <div className="capabilities-head">
            <h3>Technical capabilities</h3>
            <p>Tools and languages I&apos;ve used in coursework and projects.</p>
          </div>

          <div className="capability-grid">
            {SKILLS.map((group) => (
              <div className="capability" key={group.category}>
                <h4 className="mono">{group.category}</h4>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
