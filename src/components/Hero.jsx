import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { asset, metrics, profile } from '../data';
import { scrollToTarget } from '../lib/scroll';
import Marquee from './Marquee';

const LENSES = [
  {
    id: 'builder',
    tone: 'accent',
    tab: '01 / Full-Stack & AI',
    status: profile.status,
    titleSolid: 'ROHIT',
    titleOutline: 'PAL',
    serifTag: 'builds systems',
    devaTag: 'शिल्पसेतु',
    lede: (
      <>
        Full-Stack Developer &amp; AI Builder based in <strong>Prayagraj, India</strong> — shipping
        production interfaces at <strong>Heisyn</strong>, leading <strong>ShilpSetu (SIH 2026)</strong>,
        and engineering fast React, Next.js, Python &amp; FastAPI applications.
      </>
    ),
    roles: profile.typewriterRoles,
    rolePrefix: 'Active Role —',
    primaryCta: { label: 'Explore 16 Builds', href: '#work', scroll: true },
    secondaryCta: { label: 'Full Résumé', to: '/resume' },
    badgeLeft: 'SIH 2026 · Team CyberEye',
    badgeRight: 'React · FastAPI · Gemini',
    telemetry: [
      { value: metrics.projectsCount || '20+', label: 'Products Built' },
      { value: metrics.hackathonsFinalist || '3x', label: 'National Finalist' },
      { value: metrics.ambassadorPool || '1,000+', label: 'Community Reach' },
      { value: metrics.verifiedCredentials || '8+', label: 'Verified Awards' }
    ]
  },
  {
    id: 'wikimedia',
    tone: 'green',
    tab: '02 / Wikimedia #1',
    status: 'WikiClub Tech UIT · Core Team',
    titleSolid: 'ROHIT',
    titleOutline: 'PAL08',
    serifTag: 'ships upstream',
    devaTag: 'हिन्दी विकिपीडिया',
    lede: (
      <>
        Rank #1 upstream contributor on the <strong>WikiClub Tech – UIT</strong> ledger with{' '}
        <strong>47+ merged Gerrit patches across 41 Wikimedia repositories</strong> (MediaWiki Core,
        Parsoid, Pywikibot &amp; Codex), <strong>53+ Hindi Wikipedia edits</strong>, and Hacktoberfest 3.0 co-organizer.
      </>
    ),
    roles: [
      '47+ Merged Gerrit Patches',
      '41 Wikimedia Repositories',
      'MediaWiki Core & Parsoid',
      '14 Pywikibot Merges',
      '53+ Hindi Wikipedia Edits'
    ],
    rolePrefix: 'Upstream —',
    primaryCta: { label: 'Open Wikimedia Dossier', to: '/wikimedia' },
    secondaryCta: { label: 'Gerrit-It Report ↗', external: 'https://gerrit-it.toolforge.org/#/user/rohitpal08' },
    badgeLeft: 'WikiClub Tech UIT · #1',
    badgeRight: '47+ Merges · 41 Repos',
    telemetry: [
      { value: '47+', label: 'Merged Patches' },
      { value: '41', label: 'Repos Impacted' },
      { value: '53+', label: 'Hindi Wiki Edits' },
      { value: '150+', label: 'Hack Day 3.0' }
    ]
  },
  {
    id: 'fellowship',
    tone: 'amber',
    tab: '03 / Cyber Fellow',
    status: 'UP Police · APCSIP/2026/794',
    titleSolid: 'CYBER',
    titleOutline: 'FELLOW',
    serifTag: 'in the field',
    devaTag: 'उत्तर प्रदेश पुलिस',
    lede: (
      <>
        Selected for the official <strong>15-day UP Police Cyber Security Fellowship (APCSIP-2026)</strong>{' '}
        at Amroha Police Cyber Crime Cell under <strong>DSP Anjali Kataria</strong> — OSINT reconnaissance,
        CDR/IPDR analysis, malware forensics &amp; IT Act 2000 / DPDP Act compliance.
      </>
    ),
    roles: [
      'OSINT & Digital Footprints',
      'CDR / IPDR Cell Analysis',
      'Android APK & Malware Forensics',
      'IT Act 2000 & DPDP Act 2023'
    ],
    rolePrefix: 'Domain —',
    primaryCta: { label: 'Read Police Case File', to: '/fellowship' },
    secondaryCta: { label: 'Inspect Certificates', to: '/certificates' },
    badgeLeft: 'APCSIP/2026/794',
    badgeRight: 'OSINT · DFIR · Forensics',
    telemetry: [
      { value: '15', label: 'Days in Cyber Cell' },
      { value: '13', label: 'Field Ops Logged' },
      { value: '12', label: 'Officers & Experts' },
      { value: '8', label: 'Selection Gates' }
    ]
  }
];

const tickerItems = [
  'Wikimedia Gerrit · 47+ Merged Patches',
  'SIH 2026 · ShilpSetu (Team CyberEye)',
  'UP Police Cyber Fellow · APCSIP-2026',
  'Heisyn Pvt. Ltd. · Full-Stack Intern',
  'UIT Coding Club · Executive Council (500+ Coders)',
  'DevFest Prayagraj ’26 · Web Platform',
  'Hindi Wikipedia · 53+ Edits · 22 Articles',
  'Hacktoberfest Hack Day 3.0 · Co-Organizer'
];

export default function Hero({ reduced }) {
  const [lensIndex, setLensIndex] = useState(0);
  const [roleIndex, setRoleIndex] = useState(0);

  const lens = LENSES[lensIndex];

  useEffect(() => {
    setRoleIndex(0);
  }, [lensIndex]);

  useEffect(() => {
    if (reduced) return undefined;
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % lens.roles.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [lens.roles.length, reduced]);

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero__topbar">
          <div className="hero__coords">
            <span className="spec-kicker__num">00</span>
            <span>25.4358° N, 81.8463° E · Prayagraj, UP, India</span>
          </div>

          <div className="hero__lens-tabs" role="tablist" aria-label="Profile identity lens">
            {LENSES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={lensIndex === idx}
                data-tone={item.tone}
                className={`lens-tab ${lensIndex === idx ? 'is-active' : ''}`}
                onClick={() => setLensIndex(idx)}
              >
                <span className={`tone-dot tone-dot--${item.tone}`} />
                <span>{item.tab}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="hero__grid">
          <div>
            <div className="hero__status-pill">
              <span className="pulse-dot" />
              <span>{lens.status}</span>
              <span className="hero__deva-tag deva" lang="hi">{lens.devaTag}</span>
            </div>

            <h1 className="hero__title">
              <span className="hero__title-row">
                <span>{lens.titleSolid}</span>
                <span className="hero__title-outline">{lens.titleOutline}</span>
              </span>
              <span className="hero__title-serif">{lens.serifTag}.</span>
            </h1>

            <p className="hero__lede">{lens.lede}</p>

            <div className="hero__role-line">
              <span className="hero__role-prefix">{lens.rolePrefix}</span>
              <span className="hero__role-value" key={lens.roles[roleIndex]}>
                {lens.roles[roleIndex]}
              </span>
            </div>

            <div className="hero__actions">
              {lens.primaryCta.scroll ? (
                <a
                  href={lens.primaryCta.href}
                  className="btn btn--primary"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget(lens.primaryCta.href);
                  }}
                >
                  {lens.primaryCta.label} <span aria-hidden="true">↘</span>
                </a>
              ) : (
                <Link className="btn btn--primary" to={lens.primaryCta.to}>
                  {lens.primaryCta.label} <span aria-hidden="true">↗</span>
                </Link>
              )}

              {lens.secondaryCta.external ? (
                <a
                  className="btn btn--ghost"
                  href={lens.secondaryCta.external}
                  target="_blank"
                  rel="noreferrer"
                >
                  {lens.secondaryCta.label}
                </a>
              ) : (
                <Link className="btn btn--ghost" to={lens.secondaryCta.to}>
                  {lens.secondaryCta.label} <span aria-hidden="true">↗</span>
                </Link>
              )}

              <a
                className="btn btn--ghost"
                href={asset(profile.resume)}
                target="_blank"
                rel="noreferrer"
              >
                PDF Résumé <span aria-hidden="true">↘</span>
              </a>
            </div>

            <div className="hero__telemetry" aria-label="Key verified metrics">
              {lens.telemetry.map((item) => (
                <div className="telemetry-cell" key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className="specimen-card" aria-label="Rohit Pal portrait specimen">
            <div className="specimen-card__head">
              <span>SPECIMEN // RP-08</span>
              <span>B.TECH CSE · 2024–2028</span>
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
                <span>{lens.badgeLeft}</span>
                <span style={{ opacity: 0.78 }}>{lens.badgeRight}</span>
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

      <Marquee items={tickerItems} speed={42} />
    </section>
  );
}
