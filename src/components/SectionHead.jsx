// Shared section head. data-head-* hooks drive the "red thread" entrance in animations.js.
export default function SectionHead({ label, lines, link, sub }) {
  return (
    <div className="section-head">
      <span className="eyebrow-bar" aria-hidden="true" data-head-bar />
      <p className="eyebrow" data-head-fade>
        {label}
      </p>
      <h2 className="section-title">
        {lines.map((line, i) => (
          <span key={i} className="line">
            <span data-head-line>{line}</span>{" "}
          </span>
        ))}
      </h2>
      {link && (
        <a className="more-link" href="#" aria-disabled="true" data-head-fade>
          {link} <span aria-hidden="true">→</span>
        </a>
      )}
      {sub && (
        <p className="more-sub" data-head-fade>
          {sub} <span aria-hidden="true"></span>
        </p>
      )}
    </div>
  );
}
