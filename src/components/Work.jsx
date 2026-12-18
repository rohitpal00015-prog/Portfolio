import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  archiveProjects,
  asset,
  categoryLabel,
  featuredProjects,
  initials,
  profile
} from '../data';
import { lockScroll, unlockScroll } from '../lib/scroll';

const containIds = ['palbasket', 'zynoq', 'apcsip-portal'];

const filters = [
  { id: 'all', label: 'All Builds' },
  { id: 'python-ai', label: 'AI / Python' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'community-tools', label: 'Community' },
  { id: 'cybersecurity', label: 'Security' }
];

function ProjectVisual({ project }) {
  const image = asset(project.image);
  if (image) {
    return (
      <img
        src={image}
        alt={`${project.title} preview`}
        className={containIds.includes(project.id) ? 'is-contain' : ''}
        loading="lazy"
        decoding="async"
      />
    );
  }
  return (
    <div className="work-blueprint-cover">
      <div className="work-blueprint-cover__top">
        <span>{categoryLabel[project.category] || 'Build'}</span>
        <span>{project.badge}</span>
      </div>
      <div className="work-blueprint-cover__initials">{initials(project.title)}</div>
      <div className="work-blueprint-cover__chips">
        {project.techStack.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>
    </div>
  );
}

export default function Work() {
  const [spotIndex, setSpotIndex] = useState(0);
  const [filter, setFilter] = useState('all');
  const [modalProject, setModalProject] = useState(null);

  const activeSpot = featuredProjects[spotIndex] || featuredProjects[0];

  const visibleArchive =
    filter === 'all'
      ? archiveProjects
      : archiveProjects.filter((project) => project.category === filter);

  useEffect(() => {
    if (!modalProject) return undefined;
    lockScroll();
    const onKey = (e) => {
      if (e.key === 'Escape') setModalProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      unlockScroll();
    };
  }, [modalProject]);

  return (
    <section id="work" className="band">
      <div className="container">
        <div className="band-head">
          <div>
            <p className="spec-kicker">
              <span className="spec-kicker__num">02</span>
              <span>Selected Builds &amp; Full Lab</span>
            </p>
            <h2 className="band-title">
              Proof, not <em>promises</em>.
            </h2>
          </div>
          <p className="band-note">
            Interactive spotlight on 8 flagship systems, followed by the complete filterable catalog of all {archiveProjects.length} shipped projects across AI, full-stack, Wikimedia tooling, and security.
          </p>
        </div>

        {/* Interactive Featured Case-Study Stage */}
        {activeSpot && (
          <div className="work-spotlight" aria-label="Featured project spotlight">
            <div className="work-spotlight__visual">
              <ProjectVisual project={activeSpot} />
            </div>

            <div className="work-spotlight__body">
              <div className="work-spotlight__meta">
                <span>
                  {String(spotIndex + 1).padStart(2, '0')} / {String(featuredProjects.length).padStart(2, '0')} · {categoryLabel[activeSpot.category]}
                </span>
                <span className="work-spotlight__badge">{activeSpot.badge}</span>
              </div>

              <h3>{activeSpot.title}</h3>
              <p className="work-spotlight__desc">{activeSpot.description}</p>

              {activeSpot.highlights && (
                <ul className="work-spotlight__highlights">
                  {activeSpot.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}

              <div className="work-spotlight__stack">
                {activeSpot.techStack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="work-spotlight__actions">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  {activeSpot.demo &&
                    (activeSpot.demo.startsWith('/') ? (
                      <Link className="btn btn--primary btn--sm" to={activeSpot.demo}>
                        Open dossier ↗
                      </Link>
                    ) : (
                      <a
                        className="btn btn--primary btn--sm"
                        href={activeSpot.demo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live site ↗
                      </a>
                    ))}
                  {activeSpot.github && (
                    <a
                      className="btn btn--ghost btn--sm"
                      href={activeSpot.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Source code ↗
                    </a>
                  )}
                </div>

                <div className="work-spotlight__nav">
                  <button
                    type="button"
                    className="btn btn--sm btn--ghost"
                    onClick={() =>
                      setSpotIndex((i) => (i - 1 + featuredProjects.length) % featuredProjects.length)
                    }
                    aria-label="Previous featured project"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    className="btn btn--sm btn--ghost"
                    onClick={() => setSpotIndex((i) => (i + 1) % featuredProjects.length)}
                    aria-label="Next featured project"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Featured Switcher Tabs */}
        <div className="work-tabs" role="tablist" aria-label="Featured projects">
          {featuredProjects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-selected={spotIndex === idx}
              className={`work-tab ${spotIndex === idx ? 'is-active' : ''}`}
              onClick={() => setSpotIndex(idx)}
            >
              <span className="work-tab__idx">
                {String(idx + 1).padStart(2, '0')} · {project.badge}
              </span>
              <span className="work-tab__name">{project.title}</span>
            </button>
          ))}
        </div>

        {/* Complete 16-Project Archive */}
        <div className="archive-bar">
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 700 }}>
              Complete Project Archive ({visibleArchive.length})
            </h3>
          </div>

          <div className="filter-pills" role="group" aria-label="Filter projects by category">
            {filters.map((f) => {
              const count =
                f.id === 'all'
                  ? archiveProjects.length
                  : archiveProjects.filter((p) => p.category === f.id).length;
              return (
                <button
                  key={f.id}
                  type="button"
                  className={`filter-pill ${filter === f.id ? 'is-active' : ''}`}
                  aria-pressed={filter === f.id}
                  onClick={() => setFilter(f.id)}
                >
                  <span>{f.label}</span>
                  <span>({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="archive-grid">
          {visibleArchive.map((project) => (
            <article className="proj-card" key={project.id}>
              <div className="proj-card__top">
                <span className="proj-card__cat">
                  {categoryLabel[project.category]} · {project.badge}
                </span>
                {project.isLive && (
                  <span className="proj-card__live">
                    <span className="tone-dot tone-dot--green" /> Live
                  </span>
                )}
              </div>

              <h4>{project.title}</h4>
              <p>{project.description}</p>

              <div className="proj-card__stack">
                {project.techStack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="proj-card__foot">
                <div className="proj-card__links">
                  {project.demo &&
                    (project.demo.startsWith('/') ? (
                      <Link to={project.demo}>Dossier ↗</Link>
                    ) : (
                      <a href={project.demo} target="_blank" rel="noreferrer">Live ↗</a>
                    ))}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>
                  )}
                </div>
                <button
                  type="button"
                  className="proj-card__inspect"
                  onClick={() => setModalProject(project)}
                >
                  Spec Sheet →
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="github-strip">
          <div>
            <h4>Looking for deeper commits, experimental CLI tools &amp; forks?</h4>
            <p>All active development, upstream Gerrit patches, and research code are versioned publicly.</p>
          </div>
          <a
            className="btn btn--primary"
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer"
          >
            Explore GitHub Repositories ↗
          </a>
        </div>
      </div>

      {/* Spec Sheet Modal */}
      {modalProject && (
        <div
          className="proj-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={modalProject.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalProject(null);
          }}
        >
          <div className="proj-modal">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
              <span className="work-spotlight__badge">
                {categoryLabel[modalProject.category]} · {modalProject.badge}
              </span>
              <button
                type="button"
                className="btn btn--sm btn--ghost"
                onClick={() => setModalProject(null)}
              >
                Close ×
              </button>
            </div>

            <div className="work-spotlight__visual">
              <ProjectVisual project={modalProject} />
            </div>

            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '26px', fontWeight: 800 }}>
              {modalProject.title}
            </h3>
            <p style={{ color: 'var(--text-soft)', lineHeight: 1.65 }}>
              {modalProject.description}
            </p>

            {modalProject.highlights && (
              <ul className="work-spotlight__highlights">
                {modalProject.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}

            <div className="work-spotlight__stack">
              {modalProject.techStack.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', paddingTop: '8px' }}>
              {modalProject.demo &&
                (modalProject.demo.startsWith('/') ? (
                  <Link
                    className="btn btn--primary"
                    to={modalProject.demo}
                    onClick={() => setModalProject(null)}
                  >
                    Open Full Dossier ↗
                  </Link>
                ) : (
                  <a
                    className="btn btn--primary"
                    href={modalProject.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit Live Deployment ↗
                  </a>
                ))}
              {modalProject.github && (
                <a
                  className="btn btn--ghost"
                  href={modalProject.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  View GitHub Source ↗
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
