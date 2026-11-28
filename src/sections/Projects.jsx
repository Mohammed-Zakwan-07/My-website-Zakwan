import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Code } from "@phosphor-icons/react";
import SectionHeader from "../components/SectionHeader";
import { PRACTICE, PROJECTS } from "../data/Content";

export default function Projects() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const project = PROJECTS[active];

  function select(index) {
    setActive(index);
    window.requestAnimationFrame(() => {
      tabRefs.current[index]?.focus();
    });
  }

  function onKeyDown(event) {
    let next = null;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = (active + 1) % PROJECTS.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = (active - 1 + PROJECTS.length) % PROJECTS.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = PROJECTS.length - 1;
    }

    if (next === null) return;
    event.preventDefault();
    select(next);
  }

  return (
    <section className="section" aria-labelledby="projects-title">
      <SectionHeader
        id="projects"
        index="02"
        meta="Registry"
        title="Projects"
        lede="Four supervised learning builds, each scored on a shared holdout. Select a record to inspect the approach behind it."
      />

      <div className="registry">
        <div className="hud-panel registry-panel">
          <div
            className="registry-list"
            role="tablist"
            aria-label="Project registry"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
          >
            {PROJECTS.map((item, index) => {
              const selected = active === index;
              return (
                <button
                  key={item.name}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`project-tab-${index}`}
                  aria-selected={selected}
                  aria-controls="project-detail"
                  tabIndex={selected ? 0 : -1}
                  className="registry-item"
                  onClick={() => setActive(index)}
                >
                  <span className="registry-index mono">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="registry-copy">
                    <span className="registry-name">{item.name}</span>
                    <span className="registry-kicker mono">{item.kicker}</span>
                  </span>
                  <span className="registry-arrow" aria-hidden="true">
                    <ArrowRight size={14} weight="bold" />
                  </span>
                </button>
              );
            })}
          </div>
          <p className="registry-foot mono">
            <span>{String(PROJECTS.length).padStart(2, "0")} records</span>
            <span className="registry-foot-status">all complete</span>
          </p>
        </div>

        <article
          className="hud-panel registry-detail"
          id="project-detail"
          role="tabpanel"
          aria-labelledby={`project-tab-${active}`}
          tabIndex={0}
        >
          <div className="detail-inner" key={project.name}>
            <div className="detail-top">
              <span className="mono detail-kicker">{project.kicker}</span>
              <a
                className="detail-link mono"
                href={project.code}
                target="_blank"
                rel="noreferrer"
              >
                Source
                <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
              </a>
            </div>

            <h2 className="detail-title">{project.name}</h2>
            <p className="detail-desc">{project.description}</p>
            <span className="detail-rule" aria-hidden="true" />
            <p className="detail-body">{project.detail}</p>

            <div className="tag-row detail-tech">
              {project.tech.map((tech) => (
                <span className="chip" key={tech}>
                  {tech}
                </span>
              ))}
            </div>

            <div className="detail-foot mono">
              <span>
                Record {String(active + 1).padStart(2, "0")} /{" "}
                {String(PROJECTS.length).padStart(2, "0")}
              </span>
              <span className="detail-status">Status / complete</span>
            </div>
          </div>
        </article>
      </div>

      <div className="hud-panel practice-panel">
        <span className="practice-icon" aria-hidden="true">
          <Code size={22} weight="bold" />
        </span>
        <div className="practice-copy">
          <p className="panel-eyebrow mono">Practice log</p>
          <h2 className="practice-title">{PRACTICE.name}</h2>
          <p className="panel-body">{PRACTICE.description}</p>
        </div>
        <a
          className="btn btn--ghost practice-link"
          href={PRACTICE.code}
          target="_blank"
          rel="noreferrer"
        >
          Open log
          <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
