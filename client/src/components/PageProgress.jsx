import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import NProgress from 'nprogress';

// Configure NProgress — no spinner, custom color via CSS
NProgress.configure({ showSpinner: false, speed: 400, minimum: 0.15 });

/**
 * Shows a slim gold progress bar at the top of the page on every route change.
 */
export default function PageProgress() {
  const { pathname } = useLocation();

  useEffect(() => {
    NProgress.start();
    // Small delay so it feels like a real load
    const t = setTimeout(() => NProgress.done(), 300);
    return () => {
      clearTimeout(t);
      NProgress.done();
    };
  }, [pathname]);

  return null;
}
