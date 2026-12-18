import { Link } from 'react-router-dom';
import { aboutRich, belief, education, focusAreas } from '../data';

export default function About() {
  return (
    <section id="about" className="band">
      <div className="container">
        <div className="band-head">
          <div>
            <p className="spec-kicker">
              <span className="spec-kicker__num">01</span>
              <span>Background &amp; Engineering Focus</span>
            </p>
            <h2 className="band-title">
              Engineer by <em>craft</em>,<br />builder by instinct.
            </h2>
          </div>
          <p className="band-note">
            Combining full-stack product engineering, multilingual AI workflows, and open-source infrastructure for real communities.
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
                <strong>Currently —</strong> developing ShilpSetu (voice-first artisan marketplace) and shipping production React/Node features at Heisyn Pvt. Ltd.
              </p>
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

            <div className="honors-strip" aria-label="Selected highlights">
              <Link className="honor-chip" to="/resume">
                <span>Fellowship</span>
                <strong>Samsung ISWDP Cohort 9 ↗</strong>
              </Link>
              <a className="honor-chip" href="https://prayagrajrooms.in" target="_blank" rel="noreferrer">
                <span>Founded Startup</span>
                <strong>Prayagraj Rooms ↗</strong>
              </a>
              <a className="honor-chip" href="https://lnkd.in/p/gvAK4ghJ" target="_blank" rel="noreferrer">
                <span>Brand &amp; Web</span>
                <strong>Vindhya Millets (FPC) ↗</strong>
              </a>
              <Link className="honor-chip" to="/hackathons">
                <span>Campus Council</span>
                <strong>UIT Coding Club (500+) ↗</strong>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
