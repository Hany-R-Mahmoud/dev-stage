import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import { navigationEntry, navigationPosition, openCategory, readSiteRoute, sitePath, type NavigationEntry, type NavigationPosition, type ShowroomRoute, type ShowroomSections, type SiteRoute } from './showroomNavigation';
import type { Language } from '../types';

function currentRoute() {
  const { pathname, search, hash } = window.location;
  return readSiteRoute(pathname, search, hash);
}

function currentEntry(route: SiteRoute): NavigationEntry {
  return window.history.state?.devStage ?? navigationEntry(route);
}

export function useSiteNavigation() {
  const [route, setRoute] = useState(currentRoute);
  const [entry, setEntry] = useState(() => currentEntry(route));
  const pending = useRef<NavigationPosition | null | undefined>(undefined);

  useEffect(() => {
    const original = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    const onPop = () => {
      const next = currentRoute();
      const saved = currentEntry(next);
      pending.current = navigationPosition(next, saved, true);
      setEntry(saved);
      setRoute(next);
    };
    window.addEventListener('popstate', onPop);
    return () => {
      window.history.scrollRestoration = original;
      window.removeEventListener('popstate', onPop);
    };
  }, []);

  useLayoutEffect(() => {
    const position = pending.current === undefined ? navigationPosition(route, entry, false) : pending.current;
    if (!position) return;
    const frame = window.requestAnimationFrame(() => {
      pending.current = null;
      const target = position.focusId ? document.getElementById(position.focusId) : null;
      target?.focus({ preventScroll: true });
      if (position.start && target) target.scrollIntoView({ block: 'start', behavior: 'instant' });
      else if (position.scroll !== undefined) window.scrollTo({ top: position.scroll, behavior: 'instant' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [route, entry]);

  function update(nextRoute: SiteRoute, nextEntry: NavigationEntry) {
    window.history.replaceState({ devStage: nextEntry }, '', sitePath(nextRoute));
    setEntry(nextEntry);
    setRoute(nextRoute);
  }

  function go(next: SiteRoute, focusId?: string) {
    const href = sitePath(next);
    if (href === window.location.pathname + window.location.search + window.location.hash) return;
    const saved: NavigationEntry = {
      ...entry,
      scroll: window.scrollY,
      focusId: focusId || (document.activeElement instanceof HTMLElement ? document.activeElement.id : undefined),
    };
    window.history.replaceState({ devStage: saved }, '');
    const nextEntry = navigationEntry(next);
    nextEntry.fromShowroom = route.page === 'showroom' && !route.about &&
      (next.page === 'project' || (next.page === 'showroom' && next.about));
    window.history.pushState({ devStage: nextEntry }, '', href);
    pending.current = navigationPosition(next, nextEntry, true);
    setEntry(nextEntry);
    setRoute(next);
  }

  function follow(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const url = new URL(href, window.location.origin);
    go(readSiteRoute(url.pathname, url.search, url.hash), event.currentTarget.id);
  }

  function updateShowroom(next: ShowroomRoute, sections = entry.sections) {
    const nextEntry = { ...entry, sections };
    const wasSearching = Boolean(route.page === 'showroom' && route.query.trim());
    const isSearching = Boolean(next.query.trim());
    if (!wasSearching && isSearching) nextEntry.beforeSearch = window.scrollY;
    if (wasSearching && !isSearching && entry.beforeSearch !== undefined) {
      pending.current = { scroll: entry.beforeSearch };
      nextEntry.beforeSearch = undefined;
    }
    update(next, nextEntry);
  }

  function chooseCategory(showroom: ShowroomRoute) {
    updateShowroom(showroom, openCategory(entry.sections, showroom.category));
  }

  function switchLanguage(language: Language) {
    update({ ...route, language }, entry);
  }

  function backToShowroom() {
    if (entry.fromShowroom) {
      window.history.back();
    } else if (route.page === 'showroom' && route.about) {
      go({ ...route, about: false });
    } else {
      go({ page: 'showroom', language: route.language, category: null, query: '', about: false });
    }
  }

  return { route, sections: entry.sections, go, follow, updateShowroom, chooseCategory, switchLanguage, backToShowroom };
}
