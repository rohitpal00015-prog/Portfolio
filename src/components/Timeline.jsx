import { useState } from 'react';
import { Link } from 'react-router-dom';
import { experience, metrics, timeline } from '../data';

const FILTERS = [
  { id: 'all', label: 'All Milestones' },
  { id: 'work', label: 'Roles & Leadership' },
  { id: 'hackathon', label: 'Hackathons & Podiums' },
  { id: 'opensource', label: 'Open Source & Fellowships' }
];

export default function Timeline() {
  const [view, setView] = useState('milestones');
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
              <span>Track Record &amp; Career Ledger</span>
            </p>
            <h2 className="band-title">
              Experience &amp;<br /><em>Milestones.</em>
            </h2>
          </div>
          <p className="band-note">
            Verified internships, campus leadership at UIT Coding Club (UCC), national hackathon podiums, government cyber fellowship, and {metrics.gerritMerges} merged Wikimedia patches.
          </p>
        </div>

        <div className="about-stats-grid" style={{ marginBottom: '28px' }}>
          <div className="stat-tile stat-tile--blue">
            <span className="stat-tile__kicker">Campus Leadership</span>
            <span className="stat-tile__val">500+</span>
            <span className="stat-tile__label">Coders Led &amp; Mentored in UCC</span>
          </div>
          <div className="stat-tile stat-tile--emerald">
            <span className="stat-tile__kicker">Upstream Open Source</span>
            <span className="stat-tile__val">{metrics.gerritMerges}</span>
            <span className="stat-tile__label">Merged Gerrit Patches (41 Repos)</span>
          </div>
          <div className="stat-tile stat-tile--amber">
            <span className="stat-tile__kicker">National Circuits</span>
            <span className="stat-tile__val">Top 10</span>
            <span className="stat-tile__label">National Hackathon Podiums</span>
          </div>
          <div className="stat-tile stat-tile--rose">
            <span className="stat-tile__kicker">Law Enforcement</span>
            <span className="stat-tile__val">{metrics.policeFellowshipDays}</span>
            <span className="stat-tile__label">UP Police Cyber Security Fellow</span>
          </div>
        </div>

        <div className="ledger-controls">
          <div className="mode-switch" role="tablist" aria-label="Ledger view mode">
            <button
              type="button"
              role="tab"
              aria-selected={view === 'milestones'}
              className={view === 'milestones' ? 'is-active' : ''}
              onClick={() => setView('milestones')}
            >
              Milestones ({timeline.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === 'experience'}
              className={view === 'experience' ? 'is-active' : ''}
              onClick={() => setView('experience')}
            >
              Roles &amp; Experience ({experience.length})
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

        {view === 'milestones' ? (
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
        ) : (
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
        )}

        <div style={{ marginTop: '22px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
          <Link className="btn btn--ghost" to="/hackathons">
            View All 22+ Hackathons &amp; Events ↗
          </Link>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-muted)' }}>
            10 Featured Milestones · 8 Career &amp; Leadership Roles · 2024 — 2026
          </span>
        </div>
      </div>
    </section>
  );
}
