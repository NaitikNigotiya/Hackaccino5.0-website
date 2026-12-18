import { useEffect, useState } from 'react';
import { scrollToTarget } from '../animations/useSmoothScroll';

export type AppRoute = '/' | '/sponsors' | '/baristas';

export function normalizeRoute(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned === '/sponsors') return '/sponsors';
  if (cleaned === '/baristas') return '/baristas';
  return '/';
}

const ROUTE_EVENT = 'app:navigate';

export function navigateTo(path: AppRoute, hash?: string): void {
  if (typeof window === 'undefined') return;
  const current = normalizeRoute(window.location.pathname);

  if (current === path) {
    if (hash) {
      scrollToTarget(hash);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    return;
  }

  if (!hash) {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  const targetUrl = hash ? `${path}${hash}` : path;
  window.history.pushState({}, '', targetUrl);
  window.dispatchEvent(new CustomEvent(ROUTE_EVENT, { detail: { path, hash } }));

  if (hash) {
    window.setTimeout(() => scrollToTarget(hash), 80);
  }
}

export function useAppRoute(): AppRoute {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? normalizeRoute(window.location.pathname) : '/',
  );

  useEffect(() => {
    const sync = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };

    window.addEventListener('popstate', sync);
    window.addEventListener(ROUTE_EVENT, sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener(ROUTE_EVENT, sync);
    };
  }, []);

  return route;
}
