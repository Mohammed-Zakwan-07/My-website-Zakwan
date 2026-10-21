import { PROJECTS } from "../data/Content";

function FeaturedProject({ project, index }) {
  if (!project) return null;
  const tech = project.tech || [];
  return (
    <article className="project-featured" aria-label={`Featured project: ${project.name}`}>
      {/* Left column — name and context */}
      <div className="project-featured-header">
        <span className="project-index" aria-hidden="true">
          {String(index).padStart(2, "0")}
        </span>
        <span className="project-context">{project.kicker}</span>
        <h3>{project.name}</h3>
      </div>

      {/* Right column — description, detail, and links */}
      <div className="project-featured-body">
        <p>{project.description}</p>
        {project.detail && (
          <p className="project-detail">{project.detail}</p>
        )}

        <div className="project-footer">
          <div className="project-tags" aria-label="Technologies">
            {tech.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <div className="project-actions">
            {project.code && (
              <a href={project.code} target="_blank" rel="noreferrer">
                View source
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function WideProject({ project, index }) {
  if (!project) return null;
  const tech = project.tech || [];
  return (
    <article className="project-wide" aria-label={project.name}>
      <div className="project-wide-header">
        <span className="project-index" aria-hidden="true">
          {String(index).padStart(2, "0")}
        </span>
        <span className="project-context">{project.kicker}</span>
        <h3>{project.name}</h3>
      </div>

      <div className="project-wide-body">
        <div>
          <p>{project.description}</p>
          {project.detail && (
            <p className="project-detail">{project.detail}</p>
          )}
        </div>
        <div>
          <div className="project-footer">
            <div className="project-tags" aria-label="Technologies">
              {tech.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="project-actions">
              {project.code && (
                <a href={project.code} target="_blank" rel="noreferrer">
                  View source
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function CompactProject({ project, index }) {
  if (!project) return null;
  const tech = project.tech || [];
  return (
    <article className="project-compact">
      <div className="project-compact-header">
        <span className="project-index" aria-hidden="true">
          {String(index).padStart(2, "0")}
        </span>
        <span className="project-context">{project.kicker}</span>
        <h3>{project.name}</h3>
      </div>

      <div className="project-compact-body">
        <p>{project.description}</p>

        <div className="project-footer" style={{ marginTop: "8px" }}>
          <div className="project-tags" aria-label="Technologies">
            {tech.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <div className="project-actions">
            {project.code && (
              <a href={project.code} target="_blank" rel="noreferrer">
                View source
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  // Sort projects into layout categories
  const featured = PROJECTS.find((p) => p.layout === "featured");
  const wide = PROJECTS.filter((p) => p.layout === "wide");
  const compact = PROJECTS.filter((p) => p.layout === "compact");

  // Global index counter for numbered indices
  let idx = 0;
  const featuredIdx = featured ? ++idx : 0;

  return (
    <section id="work" aria-labelledby="work-heading">
      <div className="section">
        <hr className="section-rule" />

        <div style={{ marginTop: "56px" }}>
          <div className="work-intro">
            <h2 className="work-heading" id="work-heading">
              Selected work
            </h2>
            <p className="work-description">
              Projects spanning full-stack development, machine learning,
              and algorithmic problem-solving.
            </p>
          </div>

          {/* Featured project — RentIt gets the most visual space */}
          {featured && <FeaturedProject project={featured} index={featuredIdx} />}

          {/* Wide project — different composition */}
          {wide.map((project) => {
            idx++;
            return <WideProject key={project.name} project={project} index={idx} />;
          })}

          {/* Compact projects — side by side on desktop */}
          {compact.length > 0 && (
            <div className="project-compact-grid">
              {compact.map((project) => {
                idx++;
                return <CompactProject key={project.name} project={project} index={idx} />;
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
