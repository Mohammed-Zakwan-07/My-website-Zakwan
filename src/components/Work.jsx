import { PRACTICE, PROJECTS } from "../data/Content";

function TechList({ items }) {
  return (
    <ul className="tech-list" aria-label="Technologies used">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function ProjectLinks({ project }) {
  return (
    <div className="project-actions">
      {project.code && (
        <a
          href={project.code}
          target="_blank"
          rel="noreferrer"
          aria-label={`View the source for ${project.name}`}
        >
          View source
        </a>
      )}
    </div>
  );
}

function ModellingNote({ detail }) {
  if (!detail) return null;
  return (
    <div className="project-note">
      <span className="project-note-label">Modelling note</span>
      <p>{detail}</p>
    </div>
  );
}

function ProjectMeta({ project, index }) {
  return (
    <div className="project-meta">
      <span className="project-num">{String(index + 1).padStart(2, "0")}</span>
      <span className="project-kicker">{project.kicker}</span>
      <span className="project-meta-rule" aria-hidden="true" />
    </div>
  );
}

function ProjectBody({ project }) {
  return (
    <>
      <div className="project-copy">
        <p className="project-description">{project.description}</p>
        <ModellingNote detail={project.detail} />
      </div>
      <div className="project-foot">
        <TechList items={project.tech} />
        <ProjectLinks project={project} />
      </div>
    </>
  );
}

function LeadProject({ project, index }) {
  return (
    <article className="project project--lead" aria-labelledby={`project-${index}`}>
      <ProjectMeta project={project} index={index} />
      <div className="project-grid">
        <h3 className="project-title" id={`project-${index}`}>
          {project.name}
        </h3>
        <div className="project-body">
          <ProjectBody project={project} />
        </div>
      </div>
    </article>
  );
}

function CompactProject({ project, index }) {
  return (
    <article className="project project--compact" aria-labelledby={`project-${index}`}>
      <ProjectMeta project={project} index={index} />
      <h3 className="project-title" id={`project-${index}`}>
        {project.name}
      </h3>
      <ProjectBody project={project} />
    </article>
  );
}

export default function Work() {
  const lead = PROJECTS.find((project) => project.layout === "lead");
  const compact = PROJECTS.filter((project) => project.layout === "compact");

  let index = 0;

  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      <div className="section-inner">
        <header className="section-head">
          <p className="section-label">
            <span className="section-label-num">02</span>
            Selected work
          </p>
          <div className="section-head-grid">
            <h2 className="section-title" id="work-heading">
              Models I&apos;ve trained.
            </h2>
            <p className="section-lede">
              Four machine learning projects spanning classification, regression,
              and model comparison — each with the decisions behind the result.
            </p>
          </div>
        </header>

        <div className="work-list">
          {lead && <LeadProject project={lead} index={index++} />}

          {compact.length > 0 && (
            <div className="project-trio">
              {compact.map((project) => (
                <CompactProject key={project.name} project={project} index={index++} />
              ))}
            </div>
          )}

          <article className="practice" aria-labelledby="practice-heading">
            <div className="practice-label">
              <span className="mono">Ongoing</span>
              <span className="mono">DSA practice</span>
            </div>
            <div className="practice-body">
              <h3 id="practice-heading">{PRACTICE.name}</h3>
              <p>{PRACTICE.description}</p>
            </div>
            <a
              href={PRACTICE.code}
              target="_blank"
              rel="noreferrer"
              aria-label="View the LeetCode log on GitHub"
            >
              View repository
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
