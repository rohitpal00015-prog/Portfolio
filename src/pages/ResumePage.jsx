import { Link } from 'react-router-dom';
import DossierLayout, { DossierSection, StatStrip } from '../components/DossierLayout';
import { asset, education, experience, focusAreas, metrics, profile, skills } from '../data';

const roles = experience.filter((entry) => entry.statusType !== 'education');

const skillGroups = [
  { label: 'Frontend & product', items: skills.fullStackWeb.slice(0, 9) },
  { label: 'Languages', items: skills.programmingLanguages },
  { label: 'Backend & data', items: skills.backendAndDatabases.slice(0, 8) },
  { label: 'AI, tooling & review', items: skills.aiAndWebTools.slice(0, 9) },
  { label: 'Security exposure', items: skills.cybersecurityExposure }
];

export default function ResumePage({ reduced }) {
  return (
    <DossierLayout
      index="05"
      tone="green"
      eyebrow="One-page dossier"
      title={<>The full<br /><em>record.</em></>}
      lede={
        <>
          Full-Stack Developer and AI builder based in Prayagraj, India — shipping production interfaces at <strong>Heisyn</strong>,
          authoring <strong>47+ merged upstream patches in Wikimedia</strong>, and holding a <strong>government cyber-security fellowship</strong>.
        </>
      }
      tags={['Full-stack', 'AI products', 'Open source', 'Security']}
      meta={[
        { label: 'Location', value: profile.location },
        { label: 'Status', value: profile.status },
        { label: 'Email', value: profile.email },
        { label: 'Stack', value: 'React · Python · PHP · AI' }
      ]}
      sections={[
        { id: 'experience', label: 'Experience' },
        { id: 'education', label: 'Education' },
        { id: 'skills', label: 'Skills' },
        { id: 'honors', label: 'Honours' }
      ]}
      next={{ index: '01', title: 'Wikimedia open source', href: '/wikimedia', tone: 'green' }}
      reduced={reduced}
    >
      <div className="container">
        <StatStrip
          items={[
            { value: metrics.projectsCount, label: 'projects built' },
            { value: metrics.hackathonsFinalist, label: 'hackathon podiums' },
            { value: metrics.verifiedCredentials, label: 'verified credentials' },
            { value: '15', label: 'days · police fellowship' }
          ]}
        />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', paddingBottom: '28px' }}>
          <a className="btn btn--primary" href={asset(profile.resume)} target="_blank" rel="noreferrer">
            Download PDF résumé ↘
          </a>
          <a className="btn btn--ghost" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <a className="btn btn--ghost" href={profile.socials.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>
      </div>

      <DossierSection
        id="experience"
        index="01"
        kicker="Experience"
        title={<>Where the work<br />actually <em>shipped.</em></>}
        intro="Internships, fellowships and volunteer leadership — newest first."
      >
        <div className="ledger-list" data-reveal-group>
          {roles.map((role) => (
            <article className="ledger-row" key={role.id}>
              <div className="ledger-row__date">
                <span>{role.period}</span>
                <span className="ledger-row__badge">{role.status}</span>
              </div>
              <div className="ledger-row__main">
                <h3>{role.role}</h3>
                <p className="ledger-row__org">{role.company} · {role.location}</p>
                <p className="ledger-row__desc">{role.description}</p>
                <div className="ledger-row__tags">
                  {role.techChips.map((chip) => <span key={chip}>{chip}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
        <p style={{ marginTop: '16px', fontSize: '14px', color: 'var(--text-muted)' }}>
          Deep dives:{' '}
          <Link to="/wikimedia" style={{ textDecoration: 'underline' }}>Wikimedia</Link>,{' '}
          <Link to="/fellowship" style={{ textDecoration: 'underline' }}>UP Police fellowship</Link>,{' '}
          <Link to="/hackathons" style={{ textDecoration: 'underline' }}>hackathons &amp; leadership</Link>.
        </p>
      </DossierSection>

      <DossierSection
        id="education"
        index="02"
        kicker="Education"
        title={<>The academic<br /><em>base.</em></>}
      >
        <article className="edu-mini" data-reveal>
          <span className="edu-mini__tag">{education.period} · {education.status}</span>
          <h3>{education.degree} — {education.field}</h3>
          <p>{education.institution} · {education.location}</p>
          <div className="edu-mini__chips">
            {education.focusAreas.map((item) => <span key={item}>{item}</span>)}
          </div>
        </article>
      </DossierSection>

      <DossierSection
        id="skills"
        index="03"
        kicker="Capabilities"
        title={<>The toolkit,<br />in <em>plain sight.</em></>}
        intro="Chosen for leverage, not hype — what I actually reach for when a product has to ship."
      >
        <div className="dossier-cards-grid" data-reveal-group>
          {skillGroups.map((group) => (
            <article className="dossier-card" key={group.label}>
              <h3>{group.label}</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {group.items.map((item) => (
                  <span key={item} style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', padding: '4px 8px', borderRadius: '4px', border: '1px solid var(--border)', background: 'var(--bg)' }}>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </DossierSection>

      <DossierSection
        id="honors"
        index="04"
        kicker="Honours & focus"
        title={<>Selected <em>signals.</em></>}
      >
        <div className="dossier-cards-grid" data-reveal-group>
          <div className="dossier-card">
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--tone-blue)' }}>Samsung</span>
            <h3>Samsung Innovation Campus — ISWDP Cohort 9</h3>
            <p>Selected for the Samsung Fellowship software development programme.</p>
          </div>
          <div className="dossier-card">
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--tone-amber)' }}>Google GSA</span>
            <h3>Google Student Ambassador</h3>
            <p>Pitch-night recognition and active participation in student developer initiatives.</p>
          </div>
          <div className="dossier-card">
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent)' }}>SIH</span>
            <h3>Smart India Hackathon core organizer</h3>
            <p>Hackathon operations and technical setup for 600+ participants.</p>
          </div>
          <div className="dossier-card">
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--tone-green)' }}>Wikimedia</span>
            <h3>47+ Merged Patches &amp; WikiClub Tech</h3>
            <p>47+ merged upstream Gerrit patches across 41 repos, 53+ Hindi Wikipedia edits, and Co-Organizer of Hacktoberfest Hack Day 3.0.</p>
          </div>
        </div>

        <div className="focus-ledger" style={{ marginTop: '20px' }} data-reveal-group>
          {focusAreas.map((area) => (
            <div className="focus-item" key={area.id}>
              <span className="focus-item__num">{area.id}</span>
              <div>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </div>
              <div className="focus-item__tags">
                {area.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '14px', padding: '20px', border: '1px solid var(--border-strong)', borderRadius: 'var(--radius)', background: 'var(--bg-elevated)' }}>
          <p style={{ fontWeight: 500 }}>Need the formal document, references or a portfolio walkthrough?</p>
          <a className="btn btn--primary" href={`mailto:${profile.email}`}>
            Email Rohit ↗
          </a>
        </div>
      </DossierSection>
    </DossierLayout>
  );
}
