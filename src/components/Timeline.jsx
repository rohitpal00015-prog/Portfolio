import { useState } from 'react';
import { Link } from 'react-router-dom';
import { experience, timeline } from '../data';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'work', label: 'Roles' },
  { id: 'hackathon', label: 'Hackathons' },
  { id: 'opensource', label: 'Open Source & Police' }
];

export default function Timeline() {
  const [view, setView] = useState('experience');
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredItems =
    activeFilter === 'all'
      ? timeline
      : timeline.filter((item) => item.category === activeFilter);

  return (
    <section id="timeline" className="band">
      <div className="container">
        <div className="band-head">
          <div>
            <p className="spec-kicker">
              <span className="spec-kicker__num">04</span>
              <span>Experience &amp; Milestones</span>
            </p>
            <h2 className="band-title">
              Where the work<br /><em>shipped.</em>
            </h2>
          </div>
          <p className="band-note">
            Switch cleanly between active engineering roles, leadership positions, and verified hackathon/fellowship milestones.
          </p>
        </div>

        <div className="ledger-controls">
          <div className="mode-switch" role="tablist" aria-label="Ledger view mode">
            <button
              type="button"
              role="tab"
              aria-selected={view === 'experience'}
              className={view === 'experience' ? 'is-active' : ''}
              onClick={() => setView('experience')}
            >
              Experience &amp; Roles ({experience.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === 'milestones'}
              className={view === 'milestones' ? 'is-active' : ''}
              onClick={() => setView('milestones')}
            >
              Milestones ({timeline.length})
            </button>
          </div>

          {view === 'milestones' && (
            <div className="filter-pills" role="group" aria-label="Filter milestones">
              {FILTERS.map((f) => {
                const count =
                  f.id === 'all'
                    ? timeline.length
                    : timeline.filter((i) => i.category === f.id).length;
                return (
                  <button
                    key={f.id}
                    type="button"
                    className={`filter-pill ${activeFilter === f.id ? 'is-active' : ''}`}
                    aria-pressed={activeFilter === f.id}
                    onClick={() => setActiveFilter(f.id)}
                  >
                    <span>{f.label}</span>
                    <span>({count})</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {view === 'experience' ? (
          <div className="ledger-list">
            {experience.map((role) => (
              <article className="ledger-row" key={role.id}>
                <div className="ledger-row__date">
                  <span>{role.period}</span>
                  <span className="ledger-row__badge">{role.status}</span>
                </div>

                <div className="ledger-row__main">
                  <h3>{role.role}</h3>
                  <p className="ledger-row__org">
                    {role.company} · {role.location}
                  </p>
                  <p className="ledger-row__desc">{role.description}</p>
                  <div className="ledger-row__tags">
                    {role.techChips.map((chip) => (
                      <span key={chip}>{chip}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <Link className="btn btn--sm btn--ghost" to="/resume">
                    Full CV ↗
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="ledger-list">
            {filteredItems.map((item) => {
              const isExternal = item.link && !item.link.startsWith('/');
              return (
                <article className="ledger-row" key={item.id}>
                  <div className="ledger-row__date">
                    <span>{item.date}</span>
                    <span className="ledger-row__badge">{item.type}</span>
                  </div>

                  <div className="ledger-row__main">
                    <h3>{item.title}</h3>
                    <p className="ledger-row__org">{item.org}</p>
                    <p className="ledger-row__desc">{item.summary}</p>
                    <div className="ledger-row__tags">
                      {item.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>

                  <div>
                    {item.link &&
                      (isExternal ? (
                        <a
                          className="btn btn--sm btn--ghost"
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Open ↗
                        </a>
                      ) : (
                        <Link className="btn btn--sm btn--ghost" to={item.link}>
                          Dossier ↗
                        </Link>
                      ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
          <Link className="btn btn--ghost btn--sm" to="/hackathons">
            View All 22+ Hackathons &amp; Events ↗
          </Link>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
            2024 — 2026 Verified Timeline
          </span>
        </div>
      </div>
    </section>
  );
}
