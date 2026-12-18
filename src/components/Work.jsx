import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  archiveProjects,
  asset,
  categoryLabel,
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
        {project.techStack.slice(0, 4).map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>
    </div>
  );
}

export default function Work() {
  const [filter, setFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(archiveProjects[0]?.id);
  const [modalProject, setModalProject] = useState(null);
  const mobileTrackRef = useRef(null);

  const visibleProjects = useMemo(
    () =>
      filter === 'all'
        ? archiveProjects
        : archiveProjects.filter((project) => project.category === filter),
    [filter]
  );

  useEffect(() => {
    if (!visibleProjects.some((p) => p.id === selectedId)) {
      setSelectedId(visibleProjects[0]?.id || null);
    }
  }, [selectedId, visibleProjects]);

  const activeIndex = Math.max(
    0,
    visibleProjects.findIndex((p) => p.id === selectedId)
  );
  const activeProject = visibleProjects[activeIndex] || visibleProjects[0];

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

  const stepProject = (dir) => {
    if (!visibleProjects.length) return;
    const nextIdx = (activeIndex + dir + visibleProjects.length) % visibleProjects.length;
    setSelectedId(visibleProjects[nextIdx].id);
  };

  const scrollMobileTrack = (dir) => {
    const el = mobileTrackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section id="work" className="band">
      <div className="container">
        <div className="band-head">
          <div>
            <p className="spec-kicker">
              <span className="spec-kicker__num">02</span>
              <span>Selected &amp; Complete Projects ({archiveProjects.length})</span>
            </p>
            <h2 className="band-title">
              Proof, not <em>promises</em>.
            </h2>
          </div>
          <p className="band-note">
            Scroll inside the compact directory to inspect all {archiveProjects.length} shipped products across AI, full-stack systems, community platforms, and cybersecurity.
          </p>
        </div>

        <div className="archive-bar">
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
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
            Scroll list to browse · {visibleProjects.length} shown
          </span>
        </div>

        {/* Desktop Compact Bounded Master-Detail Workbench */}
        {activeProject && (
          <div className="work-workbench" aria-label="Interactive project explorer">
            <div className="work-rail" role="listbox" aria-label="Project list">
              {visibleProjects.map((project, idx) => {
                const isActive = project.id === activeProject.id;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    className={`work-rail__item ${isActive ? 'is-active' : ''}`}
                    onClick={() => setSelectedId(project.id)}
                  >
                    <div className="work-rail__meta">
                      <span>{String(idx + 1).padStart(2, '0')} · {project.badge}</span>
                      {project.isLive && <span>● Live</span>}
                    </div>
                    <div className="work-rail__title">{project.title}</div>
                    <div className="work-rail__stack">
                      {project.techStack.slice(0, 3).join(' · ')}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="work-stage">
              <div className="work-spotlight__meta">
                <span>
                  {String(activeIndex + 1).padStart(2, '0')} / {String(visibleProjects.length).padStart(2, '0')} · {categoryLabel[activeProject.category]}
                </span>
                <span className="work-spotlight__badge">{activeProject.badge}</span>
              </div>

              <div className="work-stage__top">
                <div className="work-spotlight__visual">
                  <ProjectVisual project={activeProject} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <h3>{activeProject.title}</h3>
                  <p className="work-spotlight__desc">{activeProject.description}</p>
                </div>
              </div>

              {activeProject.highlights && (
                <ul className="work-spotlight__highlights">
                  {activeProject.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}

              <div className="work-spotlight__stack">
                {activeProject.techStack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="work-spotlight__actions">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  {activeProject.demo &&
                    (activeProject.demo.startsWith('/') ? (
                      <Link className="btn btn--primary btn--sm" to={activeProject.demo}>
                        Open dossier ↗
                      </Link>
                    ) : (
                      <a
                        className="btn btn--primary btn--sm"
                        href={activeProject.demo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live site ↗
                      </a>
                    ))}
                  {activeProject.github && (
                    <a
                      className="btn btn--ghost btn--sm"
                      href={activeProject.github}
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
                    onClick={() => stepProject(-1)}
                    aria-label="Previous project"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    className="btn btn--sm btn--ghost"
                    onClick={() => stepProject(1)}
                    aria-label="Next project"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Compact Horizontal Snap Carousel */}
        <div className="work-mobile-carousel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
              Swipe horizontally ({visibleProjects.length} projects)
            </span>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button type="button" className="btn btn--sm btn--ghost" onClick={() => scrollMobileTrack(-1)} aria-label="Scroll left">
                ←
              </button>
              <button type="button" className="btn btn--sm btn--ghost" onClick={() => scrollMobileTrack(1)} aria-label="Scroll right">
                →
              </button>
            </div>
          </div>

          <div className="work-mobile-track" ref={mobileTrackRef}>
            {visibleProjects.map((project) => (
              <article className="work-mobile-card" key={project.id}>
                <div className="work-spotlight__visual">
                  <ProjectVisual project={project} />
                </div>
                <div className="work-spotlight__meta">
                  <span>{categoryLabel[project.category]}</span>
                  <span className="work-spotlight__badge">{project.badge}</span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '17px', fontWeight: 700 }}>
                  {project.title}
                </h3>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{project.description}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '8px', borderTop: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', gap: '10px', fontFamily: 'var(--font-mono)', fontSize: '11px' }}>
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
                    style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 600, color: 'var(--accent)' }}
                    onClick={() => setModalProject(project)}
                  >
                    Details →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="github-strip">
          <div>
            <h4>Looking for deeper commits, CLI tools &amp; forks?</h4>
            <p>All repositories, research code, and Wikimedia patchsets are versioned publicly.</p>
          </div>
          <a
            className="btn btn--primary btn--sm"
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer"
          >
            Explore GitHub ↗
          </a>
        </div>
      </div>

      {/* Mobile / Search Quick Spec Modal */}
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

            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 800 }}>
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
