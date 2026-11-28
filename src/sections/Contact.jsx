import { createElement } from "react";
import {
  ArrowUpRight,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  MapPin,
} from "@phosphor-icons/react";
import SectionHeader from "../components/SectionHeader";
import { CONTACT, IDENTITY } from "../data/Content";

const CHANNELS = [
  {
    name: "Email",
    handle: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    Icon: EnvelopeSimple,
  },
  {
    name: "GitHub",
    handle: "/Mohammed-Zakwan-07",
    href: CONTACT.github,
    Icon: GithubLogo,
  },
  {
    name: "LinkedIn",
    handle: "/in/mohammed-zakwan-c67",
    href: CONTACT.linkedin,
    Icon: LinkedinLogo,
  },
];

export default function Contact() {
  return (
    <section className="section" aria-labelledby="contact-title">
      <SectionHeader
        id="contact"
        index="04"
        meta="Channel"
        title="Contact"
        lede="One channel, no forms. Email is the fastest route; GitHub and LinkedIn are open too."
      />

      <div className="contact-grid">
        <div className="hud-panel terminal-panel">
          <div className="terminal-bar">
            <span className="terminal-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="mono terminal-path">channel / secure</span>
            <span className="mono terminal-state">awaiting input</span>
          </div>

          <div className="terminal-body">
            <p className="term-line">
              <span className="term-prompt">$</span>
              <span>open channel --operator zakwan</span>
            </p>
            <p className="term-line">
              <span className="term-prompt">&gt;</span>
              <span>status</span>
              <span className="term-dots" aria-hidden="true" />
              <strong>available</strong>
            </p>
            <p className="term-line">
              <span className="term-prompt">&gt;</span>
              <span>focus</span>
              <span className="term-dots" aria-hidden="true" />
              <strong>ML / AI internship</strong>
            </p>
            <p className="term-line">
              <span className="term-prompt">&gt;</span>
              <span>response</span>
              <span className="term-dots" aria-hidden="true" />
              <strong>within 24h</strong>
            </p>

            <div className="terminal-cta">
              <p className="mono terminal-label">Direct line</p>
              <a className="contact-email" href={`mailto:${CONTACT.email}`}>
                {CONTACT.email}
              </a>
            </div>
          </div>
        </div>

        <div className="contact-side">
          <div className="hud-panel channel-list">
            {CHANNELS.map(({ name, handle, href, Icon }) => {
              const external = href.startsWith("http");
              return (
                <a
                  key={name}
                  className="channel"
                  href={href}
                  {...(external
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                >
                  <span className="channel-icon" aria-hidden="true">
                    {createElement(Icon, { size: 18, weight: "bold" })}
                  </span>
                  <span className="channel-meta">
                    <span className="channel-name">{name}</span>
                    <span className="channel-handle mono">{handle}</span>
                  </span>
                  <ArrowUpRight
                    size={15}
                    weight="bold"
                    className="channel-arrow"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>

          <div className="hud-panel location-panel">
            <span className="location-icon" aria-hidden="true">
              <MapPin size={18} weight="bold" />
            </span>
            <div>
              <p className="location-city">{IDENTITY.location}</p>
              <p className="mono location-coords">{IDENTITY.coordinates}</p>
              <p className="mono location-zone">IST / UTC+5:30</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
