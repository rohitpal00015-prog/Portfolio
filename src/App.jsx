import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import RouteSkeleton from './components/RouteSkeleton';
import Header from './components/Header';
import CommandPalette from './components/CommandPalette';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import { initSmoothScroll, scrollToTarget, getLenis } from './lib/scroll';

const WikimediaPage = lazy(() => import('./pages/WikimediaPage'));
const FellowshipPage = lazy(() => import('./pages/FellowshipPage'));
const HackathonsPage = lazy(() => import('./pages/HackathonsPage'));
const CertificatesPage = lazy(() => import('./pages/CertificatesPage'));
const ResumePage = lazy(() => import('./pages/ResumePage'));

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const SITE_URL = 'https://rohitpal.vercel.app';

const routeMeta = {
  '/': {
    title: 'Rohit Pal | Full-Stack Developer, AI Builder & Wikimedia Contributor',
    description:
      'Rohit Pal (Rohitpal08) — Full-Stack Developer, AI Builder, and Wikimedia Open Source Contributor from Prayagraj, India with 47+ merged patches across 41 repositories, 53+ Hindi Wikipedia edits, and ShilpSetu.'
  },
  '/wikimedia': {
    title: 'Wikimedia & Open Source (47+ Merged Patches) — Rohit Pal',
    description:
      'Verified Wikimedia open-source dossier of Rohit Pal (Rohitpal08): 47+ merged Gerrit patches across 41 repositories (MediaWiki Core, Parsoid, Pywikibot, Codex, skins), 53+ Hindi Wikipedia edits, Wikidata, and Hacktoberfest Hack Day 3.0.'
  },
  '/fellowship': {
    title: 'UP Police Cyber Security Fellowship — Rohit Pal',
    description:
      'Official 15-day Cyber Security Fellowship with Uttar Pradesh Police (APCSIP-2026) completed by Rohit Pal — OSINT, digital forensics, and CDR/IPDR investigations.'
  },
  '/hackathons': {
    title: 'Hackathons & Community Leadership — Rohit Pal',
    description:
      'Hackathon podiums, SPARK 2 SCALE 2026, SRM BUILDS 7.0 finalist, Hacktoberfest Hack Day 3.0 co-organizer, and UIT Coding Club leadership by Rohit Pal.'
  },
  '/certificates': {
    title: 'Certificates & Verified Credentials — Rohit Pal',
    description:
      'Verified certificates and awards earned by Rohit Pal across national hackathons, UP Police fellowship, Google developer programs, and Wikimedia.'
  },
  '/resume': {
    title: 'Résumé & Full Record — Rohit Pal (Full-Stack Developer)',
    description:
      'Complete engineering résumé of Rohit Pal — Full-Stack Developer, AI Builder, and Wikimedia Open Source Contributor.'
  }
};

function upsertMeta(selector, createAttr, content) {
  let tag = document.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    const [attrName, attrVal] = createAttr;
    tag.setAttribute(attrName, attrVal);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export default function App() {
  const reduced = prefersReducedMotion();
  const location = useLocation();
  const [cmdOpen, setCmdOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('rp-theme') === 'obsidian' ? 'obsidian' : 'paper';
    } catch {
      return 'paper';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.backgroundColor = theme === 'obsidian' ? '#0c0d10' : '#f2efe9';
    upsertMeta('meta[name="theme-color"]', ['name', 'theme-color'], theme === 'obsidian' ? '#0c0d10' : '#f2efe9');
    try {
      localStorage.setItem('rp-theme', theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'paper' ? 'obsidian' : 'paper'));
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCmdOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (reduced) return undefined;
    initSmoothScroll();
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh).catch(() => {});
    return () => {
      window.removeEventListener('load', refresh);
      getLenis()?.destroy();
    };
  }, [reduced]);

  useEffect(() => {
    const meta = routeMeta[location.pathname];
    const pageTitle = meta?.title || 'Page not found — Rohit Pal';
    const pageDesc =
      meta?.description ||
      'Requested page could not be found on Rohit Pal’s Full-Stack Developer portfolio.';
    const canonicalUrl = meta ? `${SITE_URL}${location.pathname === '/' ? '/' : location.pathname}` : `${SITE_URL}/`;

    document.title = pageTitle;
    upsertMeta('meta[name="description"]', ['name', 'description'], pageDesc);
    upsertMeta('meta[name="robots"]', ['name', 'robots'], meta ? 'index, follow' : 'noindex, follow');
    upsertMeta('meta[property="og:title"]', ['property', 'og:title'], pageTitle);
    upsertMeta('meta[property="og:description"]', ['property', 'og:description'], pageDesc);
    upsertMeta('meta[property="og:url"]', ['property', 'og:url'], canonicalUrl);
    upsertMeta('meta[name="twitter:title"]', ['name', 'twitter:title'], pageTitle);
    upsertMeta('meta[name="twitter:description"]', ['name', 'twitter:description'], pageDesc);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [location.pathname]);

  useLayoutEffect(() => {
    if (location.hash) {
      const jump = () => {
        ScrollTrigger.refresh();
        scrollToTarget(location.hash, { immediate: true });
      };
      const first = window.setTimeout(jump, 120);
      const settle = window.setTimeout(jump, 500);
      return () => {
        window.clearTimeout(first);
        window.clearTimeout(settle);
      };
    }
    getLenis()?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 180);
    return () => window.clearTimeout(refresh);
  }, [location.pathname, location.hash]);

  return (
    <>
      <Header theme={theme} onToggleTheme={toggleTheme} onOpenCommand={() => setCmdOpen(true)} />
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main id="main" className="route-view" key={location.pathname}>
        <Suspense fallback={<RouteSkeleton />}>
          <Routes>
            <Route path="/" element={<Home reduced={reduced} />} />
            <Route path="/wikimedia" element={<WikimediaPage reduced={reduced} />} />
            <Route path="/fellowship" element={<FellowshipPage reduced={reduced} />} />
            <Route path="/hackathons" element={<HackathonsPage reduced={reduced} />} />
            <Route path="/certificates" element={<CertificatesPage reduced={reduced} />} />
            <Route path="/resume" element={<ResumePage reduced={reduced} />} />
            <Route path="/wikimedia-open-source.html" element={<Navigate to="/wikimedia" replace />} />
            <Route path="/up-police-internship.html" element={<Navigate to="/fellowship" replace />} />
            <Route path="/hackathons-leadership.html" element={<Navigate to="/hackathons" replace />} />
            <Route path="/certificates.html" element={<Navigate to="/certificates" replace />} />
            <Route path="/resume.html" element={<Navigate to="/resume" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
    </>
  );
}
