import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navLinks, profile } from '../data';
import { lockScroll, scrollToTarget, unlockScroll } from '../lib/scroll';

const sections = ['home', 'about', 'work', 'dossiers', 'timeline', 'stack', 'credentials', 'contact'];

function HeaderClock() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(new Date());
    setTime(fmt());
    const id = window.setInterval(() => setTime(fmt()), 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="header-clock" title="Prayagraj Local Time (IST)">
      <span className="pulse-dot" />
      <span>IN · {time}</span>
    </span>
  );
}

export default function Header({ theme, onToggleTheme, onOpenCommand }) {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const barRef = useRef(null);
  const lockedRef = useRef(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!isHome) {
      setActive(pathname === '/certificates' ? 'credentials' : pathname === '/resume' ? '' : 'dossiers');
      return undefined;
    }
    setActive('home');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-38% 0px -54% 0px', threshold: 0 }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isHome, pathname]);

  useEffect(() => {
    if (open && !lockedRef.current) {
      lockScroll();
      lockedRef.current = true;
    }
    if (!open && lockedRef.current) {
      unlockScroll();
      lockedRef.current = false;
    }
  }, [open]);

  useEffect(() => () => {
    if (lockedRef.current) unlockScroll();
  }, []);

  const go = (event, id) => {
    setOpen(false);
    if (!isHome) return;
    event.preventDefault();
    window.setTimeout(() => scrollToTarget(id === 'home' ? '#home' : `#${id}`), open ? 120 : 0);
  };

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="container site-header__inner">
          <Link className="brand" to="/" onClick={(event) => go(event, 'home')} aria-label="Rohit Pal — home">
            <span className="brand__monogram">RP</span>
            <span className="brand__meta">
              <span className="brand__name">{profile.name}</span>
              <span className="brand__role">Full-Stack · AI · Wikimedia</span>
            </span>
          </Link>

          <nav className="site-nav" aria-label="Primary">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                to={isHome ? `#${link.id}` : `/#${link.id}`}
                className={`site-nav__link ${active === link.id ? 'is-active' : ''}`}
                onClick={(event) => go(event, link.id)}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="header-controls">
            <HeaderClock />
            <button
              type="button"
              className="cmd-trigger"
              onClick={onOpenCommand}
              aria-label="Open quick command palette"
            >
              <span className="cmd-trigger__label">Search</span>
              <kbd>⌘K</kbd>
            </button>
            <button
              type="button"
              className="theme-toggle"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'paper' ? 'Obsidian dark' : 'Paper light'} mode`}
              title="Toggle surface theme"
            >
              <span className="theme-toggle__icon" aria-hidden="true">{theme === 'paper' ? '◐' : '☀'}</span>
              <span className="theme-toggle__label">{theme === 'paper' ? 'Obsidian' : 'Paper'}</span>
            </button>
            <a className="btn btn--sm btn--primary header-cta" href={`mailto:${profile.email}`}>
              Let's talk ↗
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
        <div className="scroll-progress" aria-hidden="true"><span ref={barRef} /></div>
      </header>

      <div id="mobile-menu" className={`mobile-drawer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav className="mobile-drawer__nav" aria-label="Mobile">
          {[...navLinks, { id: 'contact', label: 'Contact', index: '07' }].map((link) => (
            <Link
              key={link.id}
              to={isHome ? `#${link.id}` : `/#${link.id}`}
              className="mobile-drawer__link"
              onClick={(event) => go(event, link.id)}
              tabIndex={open ? 0 : -1}
            >
              <div>
                <span>{link.index}</span>
                {link.label}
              </div>
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </nav>

        <div className="mobile-drawer__foot">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <Link className="btn btn--primary" to="/resume" onClick={() => setOpen(false)}>
              Résumé ↗
            </Link>
            <Link className="btn btn--ghost" to="/wikimedia" onClick={() => setOpen(false)}>
              Wikimedia
            </Link>
            <Link className="btn btn--ghost" to="/fellowship" onClick={() => setOpen(false)}>
              UP Police
            </Link>
            <Link className="btn btn--ghost" to="/hackathons" onClick={() => setOpen(false)}>
              Hackathons
            </Link>
          </div>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-muted)' }}>
            {profile.email} · {profile.location}
          </p>
        </div>
      </div>
    </>
  );
}
