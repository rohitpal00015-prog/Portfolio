import { Link } from 'react-router-dom';
import SiteFooter from '../components/SiteFooter';

export default function NotFound() {
  return (
    <div style={{ paddingTop: 'calc(var(--header-h) + 64px)', minHeight: '90vh', display: 'flex', flexDirection: 'column' }}>
      <div className="container" style={{ flex: 1, paddingBottom: '64px' }}>
        <p className="spec-kicker">
          <span className="spec-kicker__num">404</span>
          <span>Off the map</span>
        </p>
        <h1 className="band-title" style={{ marginBottom: '18px' }}>
          This page isn't <em>built.</em>
        </h1>
        <p style={{ maxWidth: '52ch', color: 'var(--text-muted)', marginBottom: '24px' }}>
          The link is broken or the case file moved. Start from the homepage, or jump straight into the verified dossiers.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <Link className="btn btn--primary" to="/">Back to homepage ↖</Link>
          <Link className="btn btn--ghost" to="/wikimedia">Wikimedia dossier</Link>
          <Link className="btn btn--ghost" to="/fellowship">UP Police</Link>
          <Link className="btn btn--ghost" to="/hackathons">Hackathons</Link>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
