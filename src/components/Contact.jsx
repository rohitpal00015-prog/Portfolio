import { useEffect, useState } from 'react';
import Marquee from './Marquee';
import SiteFooter from './SiteFooter';
import { asset, collaborationHub, profile, wikimediaLinks } from '../data';

const socials = [
  { label: 'GitHub', href: profile.socials.github },
  { label: 'LinkedIn', href: profile.socials.linkedin },
  { label: 'X / Twitter', href: profile.socials.twitter },
  { label: 'Instagram', href: profile.socials.instagram }
];

function LocalTime() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }).format(new Date());
    setTime(format());
    const timer = window.setInterval(() => setTime(format()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return <span>{time} IST</span>;
}

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="band" style={{ paddingBottom: 0 }}>
      <div className="container" style={{ paddingBottom: 'clamp(48px, 6vw, 76px)' }}>
        <div className="band-head">
          <div>
            <p className="spec-kicker">
              <span className="spec-kicker__num">07</span>
              <span>Collaboration &amp; Contact</span>
            </p>
            <h2 className="band-title">
              Ready to <em>collaborate.</em>
            </h2>
          </div>
          <p className="band-note">
            Whether you are recruiting for full-stack / AI engineering, shipping a product MVP, or coordinating open-source &amp; campus initiatives.
          </p>
        </div>

        <div className="collab-grid">
          {collaborationHub.map((item) => {
            const href = item.isDownload ? asset(item.actionLink) : item.actionLink;
            return (
              <article className="collab-card" key={item.audience}>
                <span className="collab-card__aud">{item.audience}</span>
                <h3>{item.heading}</h3>
                <p>{item.description}</p>
                <div className="collab-card__tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <a
                  className="btn btn--sm btn--ghost"
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  {...(item.isDownload ? { download: 'Rohit_Pal_Resume.pdf' } : {})}
                >
                  {item.actionText} ↗
                </a>
              </article>
            );
          })}
        </div>

        <div className="contact-terminal">
          <h3 className="contact-terminal__title">
            Let's build something<br />worth <em>shipping.</em>
          </h3>

          <div className="contact-terminal__row">
            <p style={{ maxWidth: '52ch', color: 'var(--text-soft)', fontSize: '16px' }}>
              Have a product, an AI system, an open-knowledge collaboration, or an engineering role in mind? My inbox is open — I respond within a day.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <a className="btn btn--primary" href={`mailto:${profile.email}`}>
                {profile.email} ↗
              </a>
              <button type="button" className="btn btn--ghost" onClick={copyEmail}>
                {copied ? 'Copied ✓' : 'Copy email'}
              </button>
            </div>
          </div>

          <div className="contact-terminal__meta">
            <div className="contact-block">
              <span className="contact-block__label">Availability</span>
              <p style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <span className="pulse-dot" />
                <span>{profile.status}</span>
              </p>
            </div>
            <div className="contact-block">
              <span className="contact-block__label">Location</span>
              <p>{profile.location}</p>
            </div>
            <div className="contact-block">
              <span className="contact-block__label">Local Time</span>
              <p style={{ fontFamily: 'var(--font-mono)' }}><LocalTime /></p>
            </div>
            <div className="contact-block">
              <span className="contact-block__label">Elsewhere</span>
              <div className="contact-socials">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                    {s.label} ↗
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div style={{ paddingTop: '20px', borderTop: '1px solid var(--border)' }}>
            <span className="contact-block__label">Wikimedia Ecosystem Receipts (Rohitpal08)</span>
            <div className="wiki-receipt-links">
              {wikimediaLinks.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                  {link.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Marquee
        items={['Open for full-stack roles', 'AI product collaborations', 'Wikimedia upstream', 'Freelance & MVP builds']}
        reverse
        speed={38}
      />
      <SiteFooter />
    </section>
  );
}
