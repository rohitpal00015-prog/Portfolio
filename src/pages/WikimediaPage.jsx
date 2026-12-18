import { useState } from 'react';
import DossierLayout, {
  DossierSection,
  DossierLink,
  StatStrip
} from '../components/DossierLayout';
import Lightbox from '../components/Lightbox';
import { asset, belief, wikimedia, wikimediaLinks } from '../data';

const sections = [
  { id: 'contributions', label: 'Contributions' },
  { id: 'hacktoberfest', label: 'Hacktoberfest' },
  { id: 'receipts', label: 'Receipts' },
  { id: 'milestones', label: 'Merged work' },
  { id: 'impact', label: 'Why it matters' }
];

export default function WikimediaPage({ reduced }) {
  const [shot, setShot] = useState(null);

  const hacktoberfestMoments = (wikimedia.hacktoberfestPhotos || []).map((photo) => ({
    src: asset(photo.file),
    alt: photo.title,
    title: photo.title,
    meta: photo.desc
  }));

  return (
    <DossierLayout
      index="01"
      tone="green"
      eyebrow="Open source dossier"
      title={<>Wikimedia &amp; WikiClub Tech —<br /><em>code &amp; community in the open.</em></>}
      lede={
        <>
          Core team member of <strong>WikiClub Tech – UIT</strong> with <strong>47+ merged upstream patches across 41 Wikimedia repositories</strong>
          {' '}(MediaWiki Core, Parsoid, Pywikibot, Codex, 13 extensions &amp; 6 skins), <strong>53+ Hindi Wikipedia edits (22 new articles)</strong>,
          and co-organizer of <strong>Hacktoberfest Hack Day 3.0</strong> (150+ participants).
        </>
      }
      tags={['47+ Gerrit Merges', '41 Repos', 'MediaWiki & Pywikibot', '53+ Hindi Wiki Edits', 'Hacktoberfest 3.0', 'Codex']}
      meta={[
        { label: 'Role', value: 'WikiClub Tech Team & Contributor' },
        { label: 'Upstream Code', value: '47+ Merged (41 Repos)' },
        { label: 'Knowledge Equity', value: '53+ Hindi Edits · Wikidata' },
        { label: 'Event Lead', value: 'Hacktoberfest 3.0 (150+)' }
      ]}
      sections={sections}
      next={{ index: '02', title: 'UP Police Fellowship', href: '/fellowship', tone: 'amber' }}
      reduced={reduced}
    >
      <div className="container">
        <StatStrip
          items={[
            { value: '47+', label: 'merged patches (41 repos)' },
            { value: '53+', label: 'Hindi Wiki edits (22 articles)' },
            { value: '#1', label: 'WikiClub Tech UIT ledger' },
            { value: '150+', label: 'Hack Day 3.0 participants' }
          ]}
        />
      </div>

      <DossierSection
        id="contributions"
        index="01"
        kicker="Contribution areas"
        title={<>Six pillars where the work<br />becomes <em>real.</em></>}
        intro="Not a reading list — actual production code review, upstream merges, bug triage, and leadership inside the Wikimedia ecosystem."
      >
        <div className="dossier-cards-grid" data-reveal-group>
          {wikimedia.coreAreas.map((area, index) => (
            <article className="dossier-card" key={area.area}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <span>{area.tech}</span>
              </div>
              <h3>{area.area}</h3>
              <p>{area.description}</p>
              {area.tasks && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {area.tasks.map((task) => (
                    <span key={task} style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', padding: '3px 7px', border: '1px solid var(--border)', borderRadius: '4px' }}>
                      {task}
                    </span>
                  ))}
                </div>
              )}
              {area.url && (
                <div style={{ marginTop: 'auto', paddingTop: '6px' }}>
                  <DossierLink href={area.url}>Open source thread ↗</DossierLink>
                </div>
              )}
            </article>
          ))}
        </div>
      </DossierSection>

      <DossierSection
        id="hacktoberfest"
        index="02"
        kicker="Campus Leadership & Hackathons"
        title={<>Hacktoberfest Hack Day<br /><em>Trilogy (1.0, 2.0 &amp; 3.0).</em></>}
        intro="Co-organized the multi-day open source series with WikiClub Tech – UIT, culminating in the Edition 3.0 Inter-College Grand Finale with 150+ participants across FOSS and Gemma AI tracks."
      >
        <div className="photo-grid" data-reveal-group>
          {hacktoberfestMoments.map((item, index) => (
            <button
              type="button"
              className="photo-tile"
              key={item.title}
              onClick={() => setShot(index)}
            >
              <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
              <div className="photo-tile__meta">
                <h3>{item.title}</h3>
                <p>{item.meta}</p>
              </div>
            </button>
          ))}
        </div>
        <div style={{ marginTop: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <DossierLink href="https://gerrit-it.toolforge.org/#/user/rohitpal08">
            Gerrit-It Analytics (47+ Merged) ↗
          </DossierLink>
          <DossierLink href="https://gerrit-it.toolforge.org/#/user/rohitpal08/report">
            Gerrit-It Verified Report ↗
          </DossierLink>
          <DossierLink href="https://meta.wikimedia.org/wiki/WikiClub_Tech_%E2%80%93_UIT/Events/Hacktoberfest_Hack_Day_3.0">
            Grand Finale 3.0 on Meta-Wiki ↗
          </DossierLink>
          <DossierLink href="https://meta.wikimedia.org/wiki/WikiClub_Tech_%E2%80%93_UIT/Team">
            WikiClub Tech Team Page ↗
          </DossierLink>
          <DossierLink href="https://meta.wikimedia.org/wiki/User:Rohitpal08">
            Meta-Wiki User Profile ↗
          </DossierLink>
        </div>
      </DossierSection>

      <DossierSection
        id="receipts"
        index="03"
        kicker="Primary records"
        title={<>Find the <em>receipts.</em></>}
        intro="Everything below is public — team roster, Gerrit patchsets, Meta-Wiki event pages, and Commons galleries you can verify yourself."
      >
        <div style={{ display: 'grid', gap: '20px' }}>
          <div className="wiki-receipt-links" data-reveal-group>
            {wikimediaLinks.map((link, index) => (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                {String(index + 1).padStart(2, '0')} · {link.label} ↗
              </a>
            ))}
          </div>
          <figure className="about-quote-box" data-reveal>
            <blockquote>“{belief.quote}”</blockquote>
            <figcaption>— {belief.caption}</figcaption>
          </figure>
        </div>
      </DossierSection>

      <DossierSection
        id="milestones"
        index="04"
        kicker="Merged work"
        title={<>Accepted, not just<br />attempted.</>}
        intro="Key milestones on the record — merged Gerrit patchsets, national open source marathon finish, and event leadership."
      >
        <div className="dossier-cards-grid" data-reveal-group>
          {wikimedia.milestones.map((item) => (
            <article className="dossier-card" key={item.title}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--tone-green)', fontWeight: 600 }}>
                {item.rank} · {item.event}
              </span>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
            </article>
          ))}
        </div>
      </DossierSection>

      <DossierSection
        id="impact"
        index="05"
        kicker="Why it matters"
        title={<>What this work<br />actually <em>builds.</em></>}
        intro="Open source is a collaboration protocol. These are the muscles it trains."
      >
        <ol className="focus-ledger" data-reveal-group>
          {wikimedia.impact.map((item, index) => {
            const [lead, ...rest] = item.split(':');
            return (
              <li className="focus-item" key={item}>
                <span className="focus-item__num">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{lead}</h3>
                  <p>{rest.join(':')}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </DossierSection>

      {shot !== null && (
        <Lightbox items={hacktoberfestMoments} index={shot} onClose={() => setShot(null)} onChange={setShot} label="Hacktoberfest" />
      )}
    </DossierLayout>
  );
}
