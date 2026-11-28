import { IDENTITY } from "../data/Content";
import useClock from "../hooks/useClock";

const READOUT = {
  overview: ["OPERATOR", "Identity / manifest"],
  projects: ["REGISTRY", "04 supervised builds"],
  profile: ["RECORD", "Education / skills"],
  contact: ["CHANNEL", "Open / async"],
};

const SIGNAL_BARS = [14, 24, 34, 20, 38, 28, 18, 30, 22];

export default function TelemetryRail({ section }) {
  const { time, date } = useClock();
  const readout = READOUT[section] ?? READOUT.overview;

  return (
    <aside className="rail rail--right" aria-label="System telemetry">
      <div className="tele-head">
        <span className="mono">Telemetry</span>
        <span className="tele-live mono">
          <span className="status-dot" aria-hidden="true" />
          LIVE
        </span>
      </div>

      <div className="tele-block">
        <span className="tele-key mono">Coordinates</span>
        <span className="tele-val mono">{IDENTITY.coordinates}</span>
        <span className="tele-sub mono">Bengaluru / IN</span>
      </div>

      <div className="tele-block">
        <span className="tele-key mono">Local time / IST</span>
        <span className="tele-clock mono">{time}</span>
        <span className="tele-sub mono">{date}</span>
      </div>

      <div className="tele-block">
        <span className="tele-key mono">Active readout</span>
        <span className="tele-val">{readout[0]}</span>
        <span className="tele-sub mono">{readout[1]}</span>
      </div>

      <div className="tele-block">
        <span className="tele-key mono">Signal</span>
        <div className="signal" aria-hidden="true">
          {SIGNAL_BARS.map((height, index) => (
            <span
              key={`${height}-${index}`}
              className="signal-bar"
              style={{
                "--h": `${height}px`,
                "--d": `${index * 0.16}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="tele-block">
        <span className="tele-key mono">Focus</span>
        <span className="tele-val">{IDENTITY.focus}</span>
      </div>

      <div className="tele-block">
        <span className="tele-key mono">Session</span>
        <span className="tele-val mono">#/{section}</span>
        <span className="tele-sub mono">Console / persistent</span>
      </div>

      <div className="tele-block tele-stack">
        <span className="tele-key mono">Core stack</span>
        <div className="tele-tags">
          {["Python", "sklearn", "XGBoost"].map((tag) => (
            <span key={tag} className="tele-tag mono">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <p className="tele-foot mono">BUILD 2026.11 / REACT</p>
    </aside>
  );
}
