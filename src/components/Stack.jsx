import { useState } from 'react';
import { stackGroups } from '../data';
import Marquee from './Marquee';

const marqueeItems = [
  'React 19', 'Next.js', 'TypeScript', 'Node.js', 'FastAPI', 'Flutter',
  'PostgreSQL', 'Gemini 2.5', 'Groq', 'GSAP', 'Lenis', 'Vue.js Codex', 'Pywikibot', 'Supabase'
];

export default function Stack() {
  const [activeId, setActiveId] = useState(stackGroups[0].id);
  const current = stackGroups.find((g) => g.id === activeId) || stackGroups[0];

  return (
    <section id="stack" className="band" style={{ paddingBottom: 0 }}>
      <div className="container" style={{ paddingBottom: 'clamp(48px, 6vw, 76px)' }}>
        <div className="band-head">
          <div>
            <p className="spec-kicker">
              <span className="spec-kicker__num">05</span>
              <span>Engineering Arsenal</span>
            </p>
            <h2 className="band-title">
              The stack behind<br />the <em>shipping.</em>
            </h2>
          </div>
          <p className="band-note">
            Chosen for leverage, not hype — spanning frontend interfaces, Python/Node backends, multimodal AI pipelines, upstream Wikimedia tooling, and cyber forensics.
          </p>
        </div>

        <div className="stack-layout">
          <div className="stack-nav" role="tablist" aria-label="Skill domains">
            {stackGroups.map((group, idx) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={activeId === group.id}
                className={`stack-nav__btn ${activeId === group.id ? 'is-active' : ''}`}
                onClick={() => setActiveId(group.id)}
              >
                <span>
                  0{idx + 1} · {group.label}
                </span>
                <span>{group.items.length}</span>
              </button>
            ))}
          </div>

          <div className="stack-panel" role="tabpanel" aria-label={current.label}>
            <div className="stack-panel__head">
              <div>
                <h3>{current.label}</h3>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {current.subtitle}
                </p>
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--accent)', fontWeight: 600 }}>
                {current.items.length} Capabilities
              </span>
            </div>

            <div className="stack-panel__items">
              {current.items.map((item, idx) => (
                <span className="stack-chip" key={item}>
                  <i>{String(idx + 1).padStart(2, '0')}</i>
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Marquee items={marqueeItems} speed={44} />
    </section>
  );
}
