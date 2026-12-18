import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { asset, metrics, profile } from '../data';
import { scrollToTarget } from '../lib/scroll';

export default function Hero({ reduced }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = profile.typewriterRoles || ['Full-Stack Developer'];

  useEffect(() => {
    if (reduced) return undefined;
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [roles.length, reduced]);

  return (
    <section id="home" className="hero" style={{ paddingBottom: 'clamp(40px, 5vw, 68px)' }}>
      <div className="container">
        <div className="hero__grid" style={{ paddingBottom: 0 }}>
          <div>
            <div className="hero__status-pill">
              <span className="pulse-dot" />
              <span>{profile.status} · Prayagraj, IN</span>
              <span className="hero__deva-tag deva" lang="hi">शिल्पसेतु</span>
            </div>

            <h1 className="hero__title">
              <span className="hero__title-row">
                <span>ROHIT</span>
                <span className="hero__title-outline">PAL</span>
              </span>
              <span className="hero__title-serif">builds reliable software.</span>
            </h1>

            <p className="hero__lede">
              Full-Stack Developer &amp; AI Builder from Prayagraj, India — shipping production interfaces at{' '}
              <strong>Heisyn</strong>, leading <strong>ShilpSetu</strong>, and maintaining upstream open source at <strong>Wikimedia</strong>.
            </p>

            <div className="hero__role-line">
              <span className="hero__role-prefix">Focus —</span>
              <span className="hero__role-value" key={roles[roleIndex]}>
                {roles[roleIndex]}
              </span>
            </div>

            <div className="hero__actions">
              <a
                href="#work"
                className="btn btn--primary"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget('#work');
                }}
              >
                Explore Projects ↘
              </a>
              <Link className="btn btn--ghost" to="/resume">
                Full Résumé ↗
              </Link>
              <a
                className="btn btn--ghost"
                href={asset(profile.resume)}
                target="_blank"
                rel="noreferrer"
              >
                PDF Résumé ↘
              </a>
            </div>

            {/* Single Canonical Top-Level Telemetry Bar */}
            <div className="hero__telemetry" aria-label="Key verified metrics">
              <div className="telemetry-cell">
                <strong>{metrics.projectsCount}</strong>
                <span>Products Shipped</span>
              </div>
              <div className="telemetry-cell">
                <strong>{metrics.gerritMerges}</strong>
                <span>Gerrit Merges (41 Repos)</span>
              </div>
              <div className="telemetry-cell">
                <strong>{metrics.hackathonsFinalist}</strong>
                <span>National Finalist</span>
              </div>
              <div className="telemetry-cell">
                <strong>{metrics.policeFellowshipDays}</strong>
                <span>UP Police Cyber Fellow</span>
              </div>
            </div>
          </div>

          <aside className="specimen-card" aria-label="Rohit Pal portrait specimen">
            <div className="specimen-card__head">
              <span>SPECIMEN // RP-08</span>
              <span>UIT · B.TECH CSE</span>
            </div>

            <div className="specimen-card__frame">
              <img
                src={asset(profile.avatar)}
                alt="Rohit Pal — Full-Stack Developer, AI Builder & Wikimedia Open Source Contributor"
                width="652"
                height="800"
                fetchPriority="high"
              />
              <div className="specimen-card__badge">
                <span>ShilpSetu · Team CyberEye</span>
                <span style={{ opacity: 0.78 }}>WikiClub Tech #1</span>
              </div>
            </div>

            <div className="specimen-card__foot">
              <div className="specimen-card__socials">
                <a href={profile.socials.github} target="_blank" rel="noreferrer">GitHub ↗</a>
                <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
                <a href={profile.socials.gerritIt} target="_blank" rel="noreferrer">Gerrit-It ↗</a>
                <a href={profile.socials.meta} target="_blank" rel="noreferrer">Meta-Wiki ↗</a>
              </div>
              <a
                href={`mailto:${profile.email}`}
                style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent)', fontWeight: 600 }}
              >
                Email ↗
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
