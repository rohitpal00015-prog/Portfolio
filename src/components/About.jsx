import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  aboutHighlights,
  aboutRich,
  belief,
  education,
  focusAreas,
  metrics,
  profile
} from '../data';

function Counter({ value, reduced }) {
  const ref = useRef(null);

  useEffect(() => {
    if (reduced) return undefined;
    const match = String(value).match(/^(.*?)(\d[\d,]*)(.*)$/);
    if (!match) return undefined;
    const prefix = match[1];
    const end = Number(match[2].replace(/,/g, ''));
    const suffix = match[3];
    const state = { number: 0 };
    const node = ref.current;
    if (!node) return undefined;

    const trigger = ScrollTrigger.create({
      trigger: node,
      start: 'top 95%',
      once: true,
      onEnter: () => {
        gsap.to(state, {
          number: end,
          duration: 1.2,
          ease: 'power2.out',
          onUpdate: () => {
            node.textContent = prefix + Math.round(state.number).toLocaleString('en-US') + suffix;
          }
        });
      }
    });

    return () => trigger.kill();
  }, [value, reduced]);

  return <span ref={ref}>{value}</span>;
}

export default function About({ reduced }) {
  const stats = [
    {
      value: metrics.projectsCount,
      label: 'Products built & shipped',
      theme: 'emerald',
      meaning: 'Shipping & Growth'
    },
    {
      value: metrics.hackathonsFinalist,
      label: 'Hackathon finals',
      theme: 'amber',
      meaning: 'Podiums & Victory'
    },
    {
      value: metrics.ambassadorPool,
      label: 'Developer community reach',
      theme: 'blue',
      meaning: 'Scale & Community'
    },
    {
      value: metrics.gerritMerges,
      label: 'Merged Gerrit patches',
      theme: 'rose',
      meaning: '41 Repos Impacted'
    }
  ];

  return (
    <section id="about" className="band">
      <div className="container">
        <div className="band-head">
          <div>
            <p className="spec-kicker">
              <span className="spec-kicker__num">01</span>
              <span>About &amp; Principles</span>
            </p>
            <h2 className="band-title">
              Engineer by <em>craft</em>,<br />builder by instinct.
            </h2>
          </div>
          <p className="band-note">
            Rooted in Prayagraj, Uttar Pradesh — shipping production React, Python &amp; AI systems alongside upstream open source and state cyber forensics.
          </p>
        </div>

        <div className="about-layout">
          <aside className="about-aside">
            <figure className="about-quote-box">
              <blockquote>“{belief.quote}”</blockquote>
              <figcaption>— {belief.caption}</figcaption>
            </figure>

            <div className="edu-mini">
              <span className="edu-mini__tag">{education.period} · {education.status}</span>
              <h3>{education.degree} in {education.field}</h3>
              <p>{education.institution} — {education.location}</p>
              <div className="edu-mini__chips">
                {education.focusAreas.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          </aside>

          <div className="about-main">
            <p className="about-lede">{profile.aboutShort}</p>

            <p className="about-body">
              {aboutRich.map((part, partIndex) =>
                part.tone ? (
                  <strong className={`hl hl--${part.tone}`} key={partIndex}>{part.text}</strong>
                ) : (
                  <span key={partIndex}>{part.text}</span>
                )
              )}
            </p>

            <div className="about-now">
              <span className="pulse-dot" style={{ marginTop: '6px' }} />
              <p>
                <strong>Currently —</strong> building ShilpSetu and full-stack AI systems while shipping
                production interfaces at Heisyn. In parallel, authoring MediaWiki, Pywikibot &amp; Codex patches (47+ merged),
                expanding Hindi Wikipedia (53+ edits), and documenting Prayagraj's heritage on Wikimedia Commons.
              </p>
            </div>

            <div className="about-stats-grid">
              {stats.map((stat) => (
                <div className={`stat-tile stat-tile--${stat.theme}`} key={stat.label}>
                  <span className="stat-tile__kicker">{stat.meaning}</span>
                  <span className="stat-tile__val">
                    <Counter value={stat.value} reduced={reduced} />
                  </span>
                  <span className="stat-tile__label">{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="pillars-grid">
              {aboutHighlights.map((item, itemIndex) => {
                const internal = item.href?.startsWith('/');
                const CardTag = internal ? Link : item.href ? 'a' : 'article';
                const linkProps = internal
                  ? { to: item.href }
                  : item.href
                    ? { href: item.href, ...(item.external ? { target: '_blank', rel: 'noreferrer' } : {}) }
                    : {};
                return (
                  <CardTag
                    className={`pillar-card pillar-card--${item.tone}`}
                    key={item.title}
                    {...linkProps}
                  >
                    <div className="pillar-card__head">
                      <span className="pillar-card__kicker">
                        {String(itemIndex + 1).padStart(2, '0')} · {item.kicker}
                      </span>
                      {item.stat && <span className="pillar-card__stat">{item.stat}</span>}
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    {item.href && (
                      <span className="pillar-card__cta">{item.action} ↗</span>
                    )}
                  </CardTag>
                );
              })}
            </div>

            <div className="focus-ledger" aria-label="Core engineering focus areas">
              {focusAreas.map((area) => (
                <article className="focus-item" key={area.id}>
                  <span className="focus-item__num">{area.id}</span>
                  <div>
                    <h3>{area.title}</h3>
                    <p>{area.description}</p>
                  </div>
                  <div className="focus-item__tags">
                    {area.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
