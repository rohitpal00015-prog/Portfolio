import { Link, useLocation } from 'react-router-dom';
import { profile } from '../data';
import { scrollToTarget } from '../lib/scroll';

const links = [
  { label: 'Résumé', to: '/resume' },
  { label: 'Wikimedia', to: '/wikimedia' },
  { label: 'UP Police', to: '/fellowship' },
  { label: 'Hackathons', to: '/hackathons' },
  { label: 'Certificates', to: '/certificates' }
];

export default function SiteFooter() {
  const { pathname } = useLocation();

  const backToTop = (event) => {
    if (pathname === '/') {
      event.preventDefault();
      scrollToTarget('#home');
    }
  };

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <Link to="/" style={{ fontWeight: 700, color: 'var(--text)' }}>
            RP® · {profile.name}
          </Link>
          <span> — {profile.location}</span>
        </div>

        <div className="site-footer__links">
          {links.map((link) => (
            <Link key={link.to} to={link.to}>{link.label}</Link>
          ))}
          <Link to="/#home" onClick={backToTop}>Top ↑</Link>
        </div>

        <span>© {new Date().getFullYear()} · Archival Specimen Edition</span>
      </div>
    </footer>
  );
}
