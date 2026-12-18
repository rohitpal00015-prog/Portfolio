import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Preloader from './components/Preloader';
import RouteSkeleton from './components/RouteSkeleton';
import Cursor from './components/Cursor';
import Header from './components/Header';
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
      'Hackathon podiums, SIH 2026, SRM BUILDS 7.0 finalist, Hacktoberfest Hack Day 3.0 co-organizer, and UIT Coding Club leadership by Rohit Pal.'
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
  const [started, setStarted] = useState(false);
  const magneticCleanup = useRef(null);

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
      if (!started) return undefined;
      const jump = () => {
        ScrollTrigger.refresh();
        scrollToTarget(location.hash, { immediate: true });
      };
      const first = window.setTimeout(jump, 320);
      const settle = window.setTimeout(jump, 900);
      return () => {
        window.clearTimeout(first);
        window.clearTimeout(settle);
      };
    }
    getLenis()?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 220);
    return () => window.clearTimeout(refresh);
  }, [location.pathname, location.hash, started]);

  useLayoutEffect(() => {
    if (!started || reduced) return undefined;
    const nodes = Array.from(document.querySelectorAll('[data-magnetic]'));
    const handlers = nodes.map((node) => {
      const xTo = gsap.quickTo(node, 'x', { duration: 0.5, ease: 'power3.out' });
      const yTo = gsap.quickTo(node, 'y', { duration: 0.5, ease: 'power3.out' });
      const move = (event) => {
        const rect = node.getBoundingClientRect();
        xTo((event.clientX - rect.left - rect.width / 2) * 0.22);
        yTo((event.clientY - rect.top - rect.height / 2) * 0.28);
      };
      const leave = () => {
        xTo(0);
        yTo(0);
      };
      node.addEventListener('mousemove', move);
      node.addEventListener('mouseleave', leave);
      return () => {
        node.removeEventListener('mousemove', move);
        node.removeEventListener('mouseleave', leave);
        gsap.set(node, { x: 0, y: 0 });
      };
    });
    magneticCleanup.current = () => handlers.forEach((fn) => fn());
    return () => {
      magneticCleanup.current?.();
      magneticCleanup.current = null;
    };
  }, [started, reduced, location.pathname]);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Cursor enabled={!reduced} />
      <Preloader reduced={reduced} onDone={() => setStarted(true)} />
      <Header started={started} />
      <main id="main" className="route-view" key={location.pathname}>
        <Suspense fallback={<RouteSkeleton />}>
          <Routes>
            <Route path="/" element={<Home started={started} reduced={reduced} />} />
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
