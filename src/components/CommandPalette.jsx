import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { asset, navLinks, profile, projects } from '../data';
import { lockScroll, scrollToTarget, unlockScroll } from '../lib/scroll';

export default function CommandPalette({ open, onClose, theme, onToggleTheme }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const items = useMemo(() => {
    const routes = [
      { id: 'r-home', group: 'Routes', title: 'Home — Architectural Overview', sub: '/', action: () => navigate('/') },
      { id: 'r-wiki', group: 'Routes', title: 'Wikimedia & WikiClub Tech Dossier (47+ Merges)', sub: '/wikimedia', action: () => navigate('/wikimedia') },
      { id: 'r-police', group: 'Routes', title: 'UP Police Cyber Security Fellowship (APCSIP-2026)', sub: '/fellowship', action: () => navigate('/fellowship') },
      { id: 'r-hack', group: 'Routes', title: 'Hackathons & UIT Coding Club Ledger', sub: '/hackathons', action: () => navigate('/hackathons') },
      { id: 'r-cert', group: 'Routes', title: 'Verified Certificates Vault (8 Credentials)', sub: '/certificates', action: () => navigate('/certificates') },
      { id: 'r-res', group: 'Routes', title: 'Full Engineering Résumé', sub: '/resume', action: () => navigate('/resume') }
    ];

    const sections = navLinks.map((link) => ({
      id: `sec-${link.id}`,
      group: 'Jump to Section',
      title: `${link.index} · ${link.label}`,
      sub: `#${link.id}`,
      action: () => {
        if (pathname !== '/') {
          navigate(`/#${link.id}`);
        } else {
          scrollToTarget(`#${link.id}`);
        }
      }
    }));

    const projectItems = projects.map((project) => ({
      id: `proj-${project.id}`,
      group: 'Projects (16 Builds)',
      title: project.title,
      sub: project.techStack.slice(0, 2).join(' · '),
      action: () => {
        const targetUrl = project.demo || project.github;
        if (targetUrl && targetUrl.startsWith('/')) {
          navigate(targetUrl);
        } else if (targetUrl) {
          window.open(targetUrl, '_blank', 'noopener,noreferrer');
        } else if (pathname !== '/') {
          navigate('/#work');
        } else {
          scrollToTarget('#work');
        }
      }
    }));

    const actions = [
      {
        id: 'act-theme',
        group: 'Quick Actions',
        title: `Switch to ${theme === 'paper' ? 'Obsidian Lab (Dark)' : 'Archival Paper (Light)'} Theme`,
        sub: 'Theme',
        action: () => onToggleTheme()
      },
      {
        id: 'act-resume',
        group: 'Quick Actions',
        title: 'Open Official PDF Résumé',
        sub: 'PDF',
        action: () => window.open(asset(profile.resume), '_blank', 'noopener,noreferrer')
      },
      {
        id: 'act-email',
        group: 'Quick Actions',
        title: `Copy Email (${profile.email})`,
        sub: 'Clipboard',
        action: () => {
          navigator.clipboard?.writeText(profile.email).catch(() => {});
        }
      }
    ];

    const all = [...actions, ...routes, ...sections, ...projectItems];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.sub.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [navigate, onToggleTheme, pathname, query, theme]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIndex(0);
      return undefined;
    }
    lockScroll();
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => {
      window.clearTimeout(timer);
      unlockScroll();
    };
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((i) => (items.length ? (i + 1) % items.length : 0));
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((i) => (items.length ? (i - 1 + items.length) % items.length : 0));
      } else if (event.key === 'Enter' && items[activeIndex]) {
        event.preventDefault();
        items[activeIndex].action();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, items, onClose, open]);

  if (!open) return null;

  let lastGroup = '';

  return (
    <div
      className="cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cmd-modal">
        <div className="cmd-head">
          <span className="spec-kicker__num">⌘K</span>
          <input
            ref={inputRef}
            type="search"
            className="cmd-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, routes, dossiers, or actions..."
            aria-label="Search commands"
          />
          <button type="button" className="btn btn--sm btn--ghost" onClick={onClose}>
            Esc
          </button>
        </div>

        <div className="cmd-list" role="listbox">
          {items.length === 0 ? (
            <p style={{ padding: '24px 14px', color: 'var(--text-muted)', fontSize: '14px' }}>
              No matching records for "{query}".
            </p>
          ) : (
            items.map((item, idx) => {
              const showGroup = item.group !== lastGroup;
              lastGroup = item.group;
              return (
                <div key={item.id}>
                  {showGroup && <p className="cmd-group-label">{item.group}</p>}
                  <button
                    type="button"
                    role="option"
                    aria-selected={idx === activeIndex}
                    className={`cmd-item ${idx === activeIndex ? 'is-selected' : ''}`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => {
                      item.action();
                      onClose();
                    }}
                  >
                    <span className="cmd-item__left">
                      <span className="cmd-item__title">{item.title}</span>
                    </span>
                    <span className="cmd-item__sub">{item.sub}</span>
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="cmd-foot">
          <span>↑↓ navigate · ↵ open · Esc close</span>
          <span>{items.length} entries</span>
        </div>
      </div>
    </div>
  );
}
