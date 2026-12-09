import { CATEGORY_IDS, type ProjectCategoryId } from '../data/projectCategories';
import type { Language } from '../types';

export type ShowroomSections = { open: ProjectCategoryId[]; full: ProjectCategoryId[] };
export type NavigationPosition = { scroll?: number; focusId?: string; start?: boolean };
export type NavigationEntry = {
  sections: ShowroomSections;
  scroll?: number;
  focusId?: string;
  beforeSearch?: number;
  fromShowroom?: boolean;
  fromFeatured?: boolean;
  featuredSlug?: string;
};

export type SiteRoute =
  | { page: 'landing'; language: Language }
  | { page: 'showroom'; language: Language; category: ProjectCategoryId | null; query: string; about: boolean }
  | { page: 'project'; language: Language; slug: string };

export type ShowroomRoute = Extract<SiteRoute, { page: 'showroom' }>;

export function readSiteRoute(path: string, search = '', hash = ''): SiteRoute {
  const [first, second, third] = path.toLowerCase().split('/').filter(Boolean);
  const localized = first === 'ar' || first === 'en';
  const language = first === 'ar' ? 'ar' : 'en';
  const segment = localized ? second : first;
  const slug = localized ? third : second;
  const params = new URLSearchParams(search);

  if (segment === 'projects' && slug) return { page: 'project', language, slug };
  if (segment === 'showroom' || hash === '#project-showroom' || hash === '#profile-card' || params.has('q')) {
    const category = CATEGORY_IDS.find(id => id === params.get('category')) ?? null;
    return {
      page: 'showroom',
      language,
      category,
      query: params.get('q') ?? '',
      about: hash === '#about' || hash === '#profile-card',
    };
  }
  return { page: 'landing', language };
}

export function sitePath(route: SiteRoute): string {
  const prefix = `/${route.language}`;
  if (route.page === 'landing') return prefix + '/';
  if (route.page === 'project') return `${prefix}/projects/${route.slug}`;
  const params = new URLSearchParams();
  if (route.category) params.set('category', route.category);
  if (route.query) params.set('q', route.query);
  return prefix + '/showroom' + (params.size ? '?' + params : '') + (route.about ? '#about' : '');
}

export function initialSections(category: ProjectCategoryId | null): ShowroomSections {
  return { open: category ? [category] : [], full: [] };
}

export function openCategory(sections: ShowroomSections, category: ProjectCategoryId | null): ShowroomSections {
  if (!category || sections.open.includes(category)) return sections;
  return { ...sections, open: [...sections.open, category] };
}

export function navigationEntry(route: SiteRoute): NavigationEntry {
  return { sections: initialSections(route.page === 'showroom' ? route.category : null) };
}

export const featuredCardId = (slug: string) => `wheel-project-${slug}`;

export function navigationEntriesFor(
  route: SiteRoute, next: SiteRoute, entry: NavigationEntry, scroll: number, focusId?: string,
) {
  const featuredSlug = route.page === 'landing' && next.page === 'project' ? next.slug : undefined;
  const saved: NavigationEntry = {
    ...entry, scroll, focusId,
    ...(featuredSlug ? { featuredSlug, focusId: featuredCardId(featuredSlug) } : {}),
  };
  const nextEntry = navigationEntry(next);
  nextEntry.fromShowroom = route.page === 'showroom' && !route.about &&
    (next.page === 'project' || (next.page === 'showroom' && next.about));
  if (featuredSlug) nextEntry.fromFeatured = true;
  return { saved, nextEntry };
}

export function navigationPosition(route: SiteRoute, entry: NavigationEntry, focusHeading: boolean): NavigationPosition {
  if (entry.scroll !== undefined) return { scroll: entry.scroll, focusId: entry.focusId };
  if (route.page === 'showroom' && route.category && !route.query && !route.about) {
    return { focusId: `category-button-${route.category}`, start: true };
  }
  return { scroll: 0, focusId: focusHeading ? 'page-heading' : undefined };
}
