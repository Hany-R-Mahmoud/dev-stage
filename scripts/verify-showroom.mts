import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { FEATURED_PROJECT_SLUGS, getFullLandingScreenshot, getProjectScreenshot, withFeaturedScreenshots } from '../src/data/featuredProjects';
import { PORTFOLIO_PROJECTS } from '../src/data/portfolioData';
import { getProjectDirectory } from '../src/lib/projectDirectory';
import { navigationEntry, navigationPosition, openCategory, readSiteRoute, sitePath } from '../src/lib/showroomNavigation';

const { active, categoryGroups, representatives } = getProjectDirectory(withFeaturedScreenshots(PORTFOLIO_PROJECTS));
const games = categoryGroups.find(group => group.category.id === 'games')!;
assert.equal(representatives.find(item => item.category.id === 'games')?.project.slug, 'map-crack');

assert.equal(new Set(FEATURED_PROJECT_SLUGS).size, 14);
assert.equal(FEATURED_PROJECT_SLUGS[0], 'map-crack');
for (const slug of FEATURED_PROJECT_SLUGS) {
  const original = PORTFOLIO_PROJECTS.find(project => project.slug === slug);
  const featured = active.find(project => project.slug === slug);
  assert.ok(original && featured, `${slug} is an active project`);
  assert.notEqual(featured.imageSrc, original.imageSrc, `${slug} has a new cover`);
  assert.deepEqual(featured.galleryImages, [...new Set([original.imageSrc, ...original.galleryImages])]);
  for (const language of ['en', 'ar'] as const) {
    const path = getProjectScreenshot(featured, language);
    assert.ok(existsSync(new URL(`../public${path}`, import.meta.url)), `Missing ${path}`);
    const fullPath = getFullLandingScreenshot(featured, language);
    assert.ok(fullPath && existsSync(new URL(`../public${fullPath}`, import.meta.url)), `Missing full screenshot for ${slug} (${language})`);
    if (slug === 'map-crack' && language === 'ar') assert.notEqual(path, featured.imageSrc);
  }
}

const direct = readSiteRoute('/ar/showroom', '?category=games');
assert.deepEqual(direct, { page: 'showroom', language: 'ar', category: 'games', query: '', about: false });
assert.deepEqual(navigationEntry(direct).sections, { open: ['games'], full: [] });
assert.deepEqual(navigationPosition(direct, navigationEntry(direct), true), {
  focusId: 'category-button-games', start: true,
});
assert.deepEqual(navigationEntry(readSiteRoute('/en/showroom')).sections, { open: [], full: [] });
assert.deepEqual(navigationEntry(readSiteRoute('/en/showroom', '?category=retired')).sections, { open: [], full: [] });

const query = readSiteRoute('/ar/showroom', '?category=games&q=خريطة');
assert.deepEqual(readSiteRoute('/en/showroom', new URL(sitePath(query), 'https://dev2stage.vercel.app').search), {
  page: 'showroom', language: 'en', category: 'games', query: 'خريطة', about: false,
});
assert.equal(sitePath(readSiteRoute('/ar/projects/map-crack')), '/ar/projects/map-crack');
assert.equal(sitePath(readSiteRoute('/ar/', '', '#profile-card')), '/ar/showroom#about');

const eighthProject = games.projects[7];
assert.ok(eighthProject, 'the games group has a project beyond the six-item preview');
const focusId = 'project-card-' + eighthProject.slug;
const entry = { sections: { open: ['games'] as const, full: ['games'] as const }, scroll: 1248, focusId };
const saved = structuredClone({ ...entry, sections: { open: [...entry.sections.open], full: [...entry.sections.full] } });
assert.deepEqual(navigationPosition(direct, saved, true), { scroll: 1248, focusId });
assert.deepEqual(openCategory(saved.sections, 'learning'), { open: ['games', 'learning'], full: ['games'] });
assert.deepEqual(saved.sections, { open: ['games'], full: ['games'] });

console.log('PASS: featured screenshots, category and project deep links, localized search, preview defaults, and Back restoration');
