import ScrambleText from "./ScrambleText";

export default function SectionHeader({ id, index, meta, title, lede }) {
  return (
    <header className="section-head">
      <p className="section-eyebrow mono">
        <span className="eyebrow-index">{index}</span>
        <span className="eyebrow-sep" aria-hidden="true">
          /
        </span>
        <span>{meta}</span>
        <span className="eyebrow-line" aria-hidden="true" />
      </p>
      <h1 className="section-title" id={`${id}-title`} tabIndex={-1}>
        <ScrambleText text={title} />
      </h1>
      {lede ? <p className="section-lede">{lede}</p> : null}
    </header>
  );
}
