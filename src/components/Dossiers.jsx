import { Link } from 'react-router-dom';
import { dossiers } from '../data';

export default function Dossiers() {
  return (
    <section id="dossiers" className="contrast-band">
      <div className="container">
        <div className="band-head">
          <div>
            <p className="spec-kicker">
              <span className="spec-kicker__num">03</span>
              <span>Primary Case Files</span>
            </p>
            <h2 className="band-title">
              Go deeper than<br />the <em>feed.</em>
            </h2>
          </div>
          <p className="band-note">
            Three complete evidentiary dossiers documenting merged upstream code, state cyber-cell field operations, and campus engineering leadership.
          </p>
        </div>

        <div className="dossier-monoliths">
          {dossiers.map((item) => (
            <Link
              className={`monolith-card monolith-card--${item.tone}`}
              key={item.id}
              to={item.href}
            >
              <div className="monolith-card__top">
                <span>CASE FILE // {item.index}</span>
                <span>Open dossier ↗</span>
              </div>

              <p className="monolith-card__eyebrow">{item.eyebrow}</p>
              <h3>{item.title}</h3>
              <p className="monolith-card__sub">{item.subtitle}</p>
              <p className="monolith-card__desc">{item.summary}</p>

              <div className="monolith-card__stats">
                {item.stats.map((stat) => (
                  <div key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>

              <ul className="monolith-card__tags">
                {item.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </Link>
          ))}
        </div>

        <div className="contrast-band__foot">
          <Link className="contrast-pill-link" to="/certificates">
            All 8 Verified Certificates ↗
          </Link>
          <Link className="contrast-pill-link" to="/resume">
            Full One-Page Résumé ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
