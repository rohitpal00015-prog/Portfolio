import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SiteFooter from './SiteFooter';
import usePageReveal from '../lib/usePageReveal';
import { scrollToTarget } from '../lib/scroll';

export function DossierSection({ id, index, kicker, title, intro, children }) {
  return (
    <section id={id} className="dossier-section">
      <div className="container dossier-section__grid">
        <header className="dossier-section__head">
          <p className="spec-kicker">
            <span className="spec-kicker__num">{index}</span>
            <span>{kicker}</span>
          </p>
          <h2>{title}</h2>
          {intro && <p className="dossier-section__intro">{intro}</p>}
        </header>
        <div>{children}</div>
      </div>
    </section>
  );
}

export function StatStrip({ items }) {
  return (
    <div className="dossier-stats-row" data-reveal-group>
      {items.map((item) => (
        <div className="stat-tile" key={`${item.label}-${item.value}`}>
          <span className="stat-tile__val">{item.value}</span>
          <span className="stat-tile__label">{item.label}</span>
        </div>
      ))}
    </div>
  );
}

export function DossierLink({ href, children, className = 'btn btn--sm btn--ghost' }) {
  if (href.startsWith('/')) {
    return <Link className={className} to={href}>{children}</Link>;
  }
  return <a className={className} href={href} target="_blank" rel="noreferrer">{children}</a>;
}

function DossierToc({ sections }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach(({ id }) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav className="dossier-toc" aria-label="Dossier sections">
      <div className="container dossier-toc__inner">
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
          In this file
        </span>
        <div className="dossier-toc__links">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={active === section.id ? 'is-active' : ''}
              onClick={(event) => {
                event.preventDefault();
                scrollToTarget(`#${section.id}`);
              }}
            >
              {section.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default function DossierLayout({
  index,
  eyebrow,
  title,
  lede,
  tags = [],
  meta = [],
  sections = [],
  next,
  tone = 'green',
  reduced,
  children
}) {
  const rootRef = useRef(null);
  usePageReveal(rootRef, reduced);

  return (
    <article className={`dossier-page dossier--${tone}`} ref={rootRef}>
      <header className="dossier-hero">
        <div className="container">
          <div className="dossier-hero__top" data-hero-reveal>
            <Link className="btn btn--sm btn--ghost" to="/#dossiers">
              ← All case files
            </Link>
            <span>CASE FILE // {index}</span>
          </div>

          <div className="dossier-hero__grid">
            <div>
              <p className="spec-kicker" data-hero-reveal>
                <span className={`tone-dot tone-dot--${tone}`} />
                <span>{eyebrow}</span>
              </p>
              <h1 className="dossier-hero__title" data-hero-reveal>{title}</h1>
              <p className="dossier-hero__lede" data-hero-reveal>{lede}</p>
              {tags.length > 0 && (
                <ul className="dossier-tags" data-hero-reveal>
                  {tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              )}
            </div>

            <aside className="dossier-meta-card" data-hero-reveal>
              <span className="spec-kicker">Verified Dossier</span>
              {meta.map((item) => (
                <div className="dossier-meta-row" key={item.label}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
              <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                Compiled from primary records, merged upstream code, and official documents.
              </p>
            </aside>
          </div>
        </div>
      </header>

      {sections.length > 1 && <DossierToc sections={sections} />}

      <div>{children}</div>

      {next && (
        <Link className="dossier-next" to={next.href}>
          <div>
            <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', opacity: 0.65 }}>
              NEXT CASE FILE // {next.index}
            </span>
            <span>{next.title}</span>
          </div>
          <span aria-hidden="true">→</span>
        </Link>
      )}

      <SiteFooter />
    </article>
  );
}
