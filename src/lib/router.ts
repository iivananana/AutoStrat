import React, { useEffect, useState } from 'react';

export function usePathname(): string {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return pathname;
}

export function navigate(to: string, options?: { replace?: boolean; transition?: boolean }): void {
  if (typeof window === 'undefined') return;
  const targetUrl = new URL(to, window.location.origin);
  const fullTarget = targetUrl.pathname + targetUrl.search + targetUrl.hash;
  const current = window.location.pathname + window.location.search + window.location.hash;

  const commit = () => {
    if (fullTarget !== current) {
      if (options?.replace) {
        window.history.replaceState({}, '', fullTarget);
      } else {
        window.history.pushState({}, '', fullTarget);
      }
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
    if (!targetUrl.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { finished: Promise<void> };
  };
  const motionPref = document.documentElement.getAttribute('data-motion');
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  if (options?.transition !== false && doc.startViewTransition && motionPref === 'full' && !reduced) {
    doc.startViewTransition(commit);
  } else {
    commit();
  }
}

interface RouterLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  replace?: boolean;
}

export const RouterLink: React.FC<RouterLinkProps> = ({ to, replace, onClick, children, ...rest }) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }
    e.preventDefault();
    onClick?.(e);
    navigate(to, { replace });
  };

  return React.createElement('a', { href: to, onClick: handleClick, ...rest }, children);
};
