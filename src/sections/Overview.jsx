import {
  ArrowRight,
  ArrowUpRight,
  Crosshair,
  Pulse,
} from "@phosphor-icons/react";
import NeuralGraph from "../components/NeuralGraph";
import SectionHeader from "../components/SectionHeader";
import {
  CERTIFICATIONS,
  CONTACT,
  EDUCATION,
  IDENTITY,
  PROJECTS,
} from "../data/Content";

const STATS = [
  {
    value: String(PROJECTS.length).padStart(2, "0"),
    label: "Projects shipped",
    note: "Supervised ML",
  },
  {
    value: EDUCATION.cgpa,
    label: "CGPA",
    note: `out of ${EDUCATION.cgpaOutOf}`,
  },
  {
    value: "2027",
    label: "Graduating",
    note: "BCA",
  },
  {
    value: String(CERTIFICATIONS.length).padStart(2, "0"),
    label: "Certification",
    note: "ML course",
  },
];

const MANIFEST = [
  ["Role", "ML / data practitioner"],
  ["Base", "Bengaluru, India"],
  ["Status", IDENTITY.availability],
  ["Degree", "BCA, 2024 – 2027"],
];

export default function Overview({ onNavigate }) {
  return (
    <section className="section" aria-labelledby="overview-title">
      <SectionHeader
        id="overview"
        index="01"
        meta="Operator"
        title={IDENTITY.name}
        lede="I build machine learning systems end to end — cleaning the data, setting a baseline, training competing models, and reading the metrics honestly. BCA candidate at St. Joseph's University, Bengaluru."
      />

      <div className="overview-grid">
        <div className="hud-panel graph-panel">
          <div className="graph-meta mono">
            <span>Neural map</span>
            <span className="graph-live">
              <span className="status-dot" aria-hidden="true" />
              live
            </span>
          </div>
          <NeuralGraph />
          <div className="graph-foot mono" aria-hidden="true">
            <span>Input / Prep / Model</span>
            <span>Eval / Ship</span>
          </div>
        </div>

        <div className="hud-panel manifest-panel">
          <p className="panel-eyebrow mono">Manifest</p>
          <dl className="manifest">
            {MANIFEST.map(([key, value]) => (
              <div className="manifest-row" key={key}>
                <dt className="mono">{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="manifest-signal">
            <Crosshair size={15} weight="bold" aria-hidden="true" />
            <span className="mono">{IDENTITY.coordinates}</span>
          </div>
          <button
            type="button"
            className="btn manifest-cta"
            onClick={() => onNavigate("contact")}
          >
            Open channel
            <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="stat-row">
        {STATS.map((stat) => (
          <div className="stat" key={stat.label}>
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
            <span className="stat-note mono">{stat.note}</span>
          </div>
        ))}
      </div>

      <div className="overview-lower">
        <div className="hud-panel focus-panel">
          <p className="panel-eyebrow mono">
            <Pulse size={13} weight="bold" aria-hidden="true" />
            Current focus
          </p>
          <h2 className="panel-title">Evaluation over decoration.</h2>
          <p className="panel-body">
            Tuning XGBoost, comparing models on shared holdouts, and learning to
            read precision, recall, and residuals properly.
          </p>
          <div className="tag-row">
            {["Classification", "Regression", "Model evaluation"].map((tag) => (
              <span className="chip" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="hud-panel principle-panel">
          <p className="panel-eyebrow mono">Operating principle</p>
          <blockquote className="principle-quote">
            If the metric looks too good, check the split.
          </blockquote>
          <p className="panel-body">
            Every project below is scored on a held-out set and judged on more
            than accuracy alone.
          </p>
        </div>
      </div>

      <div className="overview-actions">
        <button
          type="button"
          className="btn"
          onClick={() => onNavigate("projects")}
        >
          Project registry
          <ArrowRight size={15} weight="bold" aria-hidden="true" />
        </button>
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => onNavigate("contact")}
        >
          Open channel
          <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
        </button>
        <a className="overview-mail mono" href={`mailto:${CONTACT.email}`}>
          {CONTACT.email}
        </a>
      </div>
    </section>
  );
}
