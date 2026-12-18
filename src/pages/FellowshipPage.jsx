import { useState } from 'react';
import DossierLayout, {
  DossierSection,
  DossierLink,
  StatStrip
} from '../components/DossierLayout';
import Lightbox from '../components/Lightbox';
import { asset, upPolice } from '../data';

const sections = [
  { id: 'selection', label: 'Selection' },
  { id: 'domains', label: 'Domains' },
  { id: 'operations', label: 'Field ops' },
  { id: 'people', label: 'Officers' },
  { id: 'archive', label: 'Archive' }
];

export default function FellowshipPage({ reduced }) {
  const [shot, setShot] = useState(null);
  const moments = upPolice.momentsPhotos.map((photo) => ({
    src: asset(photo.file),
    alt: photo.title,
    title: photo.title,
    meta: photo.desc
  }));

  return (
    <DossierLayout
      index="02"
      tone="amber"
      eyebrow="Government fellowship dossier"
      title={<>UP Police —<br /><em>inside the cyber cell.</em></>}
      lede={
        <>
          A <strong>15-day official fellowship with Amroha Police</strong> — OSINT reconnaissance, digital
          forensics, CDR analysis and field operations, mentored by serving officers and defended before a
          valedictory review panel.
        </>
      }
      tags={['APCSIP-2026', 'OSINT', 'Digital forensics', 'CDR / IPDR', 'Cyber law']}
      meta={[
        { label: 'Programme', value: 'APCSIP-2026' },
        { label: 'Role', value: upPolice.fellowshipRole },
        { label: 'Mentor', value: 'DSP Anjali Kataria' },
        { label: 'Duration', value: '10 — 24 June 2026' },
        { label: 'Intern ID', value: upPolice.internId }
      ]}
      sections={sections}
      next={{ index: '03', title: 'Hackathons & Leadership', href: '/hackathons', tone: 'blue' }}
      reduced={reduced}
    >
      <div className="container">
        <StatStrip
          items={[
            { value: '15', label: 'days inside the cyber cell' },
            { value: '13', label: 'operational field days' },
            { value: '12', label: 'officers & experts' },
            { value: '1st', label: 'official govt. fellowship' }
          ]}
        />
      </div>

      <DossierSection
        id="selection"
        index="01"
        kicker="Selection pipeline"
        title={<>Eight gates between<br />application and <em>badge.</em></>}
        intro="A competitive government selection — screening, a 50-question exam, document verification and an official offer signed by the Superintendent of Police."
      >
        <ol className="dossier-cards-grid" data-reveal-group>
          {upPolice.selectionPipeline.map((step) => (
            <li className="dossier-card" key={step.stage}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--tone-amber)', fontWeight: 600 }}>
                STAGE {String(step.stage).padStart(2, '0')} · {step.date}
              </span>
              <h3>{step.name}</h3>
              <p>{step.desc}</p>
            </li>
          ))}
        </ol>
      </DossierSection>

      <DossierSection
        id="domains"
        index="02"
        kicker="Core domains"
        title={<>Six disciplines,<br />one <em>case file.</em></>}
        intro="The technical curriculum — each domain tied to live investigations and admissible evidence, not just theory."
      >
        <div className="dossier-cards-grid" data-reveal-group>
          {upPolice.keyDomains.map((domain, index) => (
            <article className="dossier-card" key={domain.name}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{domain.name}</h3>
              <p>{domain.desc}</p>
            </article>
          ))}
        </div>
      </DossierSection>

      <DossierSection
        id="operations"
        index="03"
        kicker="Field operations"
        title={<>Thirteen days,<br />logged <em>honestly.</em></>}
        intro="Every operational day with the sessions run and the takeaway that stayed with me. Open a day to read the field notes."
      >
        <div className="ops-accordion" data-reveal-group>
          {upPolice.dailyOperations.map((op) => (
            <details className="op-item" key={op.op}>
              <summary>
                <span className="op-item__tag">{op.op}</span>
                <span className="op-item__date">{op.date}</span>
                <span>{op.title}</span>
              </summary>
              <div className="op-item__body">
                <p><strong>Field notes.</strong> {op.sessions}</p>
                <p><strong>Takeaway.</strong> {op.findings}</p>
                {op.linkedin && (
                  <a
                    href={op.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--accent)', fontWeight: 600 }}
                  >
                    Field log on LinkedIn ↗
                  </a>
                )}
              </div>
            </details>
          ))}
        </div>
      </DossierSection>

      <DossierSection
        id="people"
        index="04"
        kicker="Officers & faculty"
        title={<>Taught by people<br />who do the <em>work.</em></>}
        intro="Serving officers, DFIR specialists, cyber lawyers and payment-security consultants — the room I got to learn in."
      >
        <div className="people-grid" data-reveal-group>
          {upPolice.officersAndFaculty.map((person) => (
            <article className="person-card" key={person.name}>
              <img src={asset(person.photo)} alt={`${person.name} — ${person.rank}`} loading="lazy" decoding="async" />
              <div className="person-card__body">
                <h3>{person.name}</h3>
                <p className="person-card__rank">{person.rank}</p>
                <p className="person-card__dept">{person.dept}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '8px' }}>
                  {person.tags.map((tag) => (
                    <span key={tag} style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', padding: '3px 7px', borderRadius: '4px', background: 'var(--bg-subtle)' }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </DossierSection>

      <DossierSection
        id="archive"
        index="05"
        kicker="Primary evidence"
        title={<>The paper trail<br />and the <em>moments.</em></>}
        intro="Official selection letter, the certificate presented by the DSP, and the cohort it happened with."
      >
        <div className="photo-grid" data-reveal-group>
          {moments.map((moment, index) => (
            <button
              type="button"
              className="photo-tile"
              key={moment.src}
              onClick={() => setShot(index)}
            >
              <img src={moment.src} alt={moment.alt} loading="lazy" decoding="async" />
              <div className="photo-tile__meta">
                <h3>{moment.title}</h3>
                <p>{moment.meta}</p>
              </div>
            </button>
          ))}
        </div>
        <div style={{ marginTop: '20px' }}>
          <DossierLink href="/certificates">See the verified certificate ↗</DossierLink>
        </div>
      </DossierSection>

      {shot !== null && (
        <Lightbox
          items={moments}
          index={shot}
          onClose={() => setShot(null)}
          onChange={setShot}
          label="Fellowship archive"
        />
      )}
    </DossierLayout>
  );
}
