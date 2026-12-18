import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { asset, certificates } from '../data';
import Lightbox from './Lightbox';

const certFilters = [
  { id: 'all', label: 'All Credentials' },
  { id: 'hackathon', label: 'Hackathons' },
  { id: 'gdg', label: 'Google / GDG' },
  { id: 'merit', label: 'Merit & Pitch' }
];

export default function Credentials() {
  const [filter, setFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visible = useMemo(() => {
    if (filter === 'all') return certificates;
    if (filter === 'hackathon') {
      return certificates.filter((c) => c.category.toLowerCase().includes('hackathon'));
    }
    if (filter === 'gdg') {
      return certificates.filter(
        (c) =>
          c.category.toLowerCase().includes('google') ||
          c.issuer.toLowerCase().includes('google')
      );
    }
    return certificates.filter(
      (c) =>
        c.category.toLowerCase().includes('merit') ||
        c.category.toLowerCase().includes('leadership')
    );
  }, [filter]);

  const lightboxItems = useMemo(
    () =>
      visible.map((c) => ({
        src: asset(c.image),
        alt: `${c.title} certificate`,
        title: c.title,
        category: `${c.category} · ${c.subCategory}`,
        meta: `${c.issuer} · ${c.date} — ${c.description}`
      })),
    [visible]
  );

  return (
    <section id="credentials" className="band">
      <div className="container">
        <div className="band-head">
          <div>
            <p className="spec-kicker">
              <span className="spec-kicker__num">06</span>
              <span>Verified Proof Vault</span>
            </p>
            <h2 className="band-title">
              Certified.<br /><em>Verified.</em>
            </h2>
          </div>
          <p className="band-note">
            Eight verified credentials across national hackathon finals, Google Developer Group circuits, and Google Student Ambassador programs — click any frame to inspect in high resolution.
          </p>
        </div>

        <div className="archive-bar">
          <div className="filter-pills" role="group" aria-label="Filter certificates">
            {certFilters.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`filter-pill ${filter === f.id ? 'is-active' : ''}`}
                aria-pressed={filter === f.id}
                onClick={() => {
                  setFilter(f.id);
                  setLightboxIndex(null);
                }}
              >
                {f.label}
              </button>
            ))}
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-muted)' }}>
            Showing {visible.length} of {certificates.length}
          </span>
        </div>

        <div className="cert-grid">
          {visible.map((cert, idx) => (
            <button
              type="button"
              className="cert-card"
              key={cert.id}
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Inspect ${cert.title} certificate`}
            >
              <div className="cert-card__media">
                <img
                  src={asset(cert.image)}
                  alt={`${cert.title} certificate`}
                  loading="lazy"
                  decoding="async"
                />
                <span className="cert-card__view">Inspect ↗</span>
              </div>
              <div className="cert-card__body">
                <span className="cert-card__cat">
                  {cert.subCategory} · {cert.date}
                </span>
                <span className="cert-card__title">{cert.title}</span>
                <span className="cert-card__issuer">{cert.issuer}</span>
              </div>
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          <Link className="btn btn--primary" to="/certificates">
            Open Full Certificate Vault ↗
          </Link>
          <Link className="btn btn--ghost" to="/hackathons">
            Hackathon Milestones ↗
          </Link>
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          items={lightboxItems}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChange={setLightboxIndex}
          label="Verified Certificates"
        />
      )}
    </section>
  );
}
