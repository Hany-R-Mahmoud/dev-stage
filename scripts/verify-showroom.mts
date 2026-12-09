import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { FEATURED_PROJECT_SLUGS, LANDING_PROJECT_SLUGS, MAP_CRACK_LANDING_SCREENSHOTS, SHOWROOM_PROJECTS, getFullLandingScreenshot, withFeaturedScreenshots } from '../src/data/featuredProjects';
import { FINTECH_PROJECTS } from '../src/data/fintechProjects';
import { INTERNAL_LANDING_COVER_SLUGS } from '../src/data/internalLandingCovers';
import { getProjectDirectory } from '../src/lib/projectDirectory';
import { navigationEntry, navigationPosition, openCategory, readSiteRoute, sitePath } from '../src/lib/showroomNavigation';

const { active, categoryGroups, removed, representatives, routable } = getProjectDirectory(withFeaturedScreenshots(SHOWROOM_PROJECTS));
const games = categoryGroups.find(group => group.category.id === 'games')!;
assert.equal(representatives.find(item => item.category.id === 'games')?.project.slug, 'map-crack');

assert.equal(new Set(FEATURED_PROJECT_SLUGS).size, 22);
assert.equal(FEATURED_PROJECT_SLUGS[0], 'map-crack');
const fintechSlugs = FINTECH_PROJECTS.filter(project => project.liveUrl).map(project => project.slug);
const fintech = categoryGroups.find(group => group.category.id === 'fintech');
assert.deepEqual(fintech?.projects.map(project => project.slug).sort(), [...fintechSlugs].sort());
assert.deepEqual(LANDING_PROJECT_SLUGS.slice(1, 1 + fintechSlugs.length), fintechSlugs);
assert.equal(new Set(LANDING_PROJECT_SLUGS).size, LANDING_PROJECT_SLUGS.length);
assert.equal(new Set(INTERNAL_LANDING_COVER_SLUGS).size, INTERNAL_LANDING_COVER_SLUGS.length);
for (const slug of INTERNAL_LANDING_COVER_SLUGS) {
  const featured = routable.find(project => project.slug === slug);
  const original = SHOWROOM_PROJECTS.find(project => project.slug === slug);
  assert.ok(featured && original, `${slug} has a public project page`);
  assert.ok(!LANDING_PROJECT_SLUGS.includes(slug), `${slug} is outside the homepage wheel`);
  assert.equal(featured.imageSrc, `/projects/${slug}/internal-landing-2026-12-09.webp`);
  assert.ok(existsSync(new URL(`../public${featured.imageSrc}`, import.meta.url)), `Missing internal cover for ${slug}`);
  assert.ok(!original.imageSrc || featured.galleryImages.includes(original.imageSrc), `${slug} preserves its previous cover`);
}
for (const slug of ['trick-or-told', 'dawr', 'min-2al-mashy']) {
  const project = active.find(item => item.slug === slug);
  assert.ok(project?.liveUrl, `${slug} is an active project with a production URL`);
  assert.ok(existsSync(new URL(`../public${project.imageSrc}`, import.meta.url)), `Missing cover for ${slug}`);
}
assert.ok(LANDING_PROJECT_SLUGS.includes('trick-or-told'));
assert.equal(active.find(item => item.slug === 'laqta')?.liveUrl, 'https://laqtta.vercel.app/');
assert.ok(!LANDING_PROJECT_SLUGS.includes('laqta'));
for (const slug of [
  'bawaba', 'wazin', 'wanees', 'waslreceipt', 'dalel-el-models', 'pr-masry',
  'mi3ad', 'minasat-nashr', 'audit-tool', 'repo-health', 'daqiqalearn',
  'arabic-auditor', 'build-brief', 'bombparty', 'mofakker', 'ahwagi',
  'mawsimha', 'bayty', 'coffee-scene', 'release-room', 'devopsatlas', 'learn-by-fixing',
  'dawak', 'tasleem', 'haris', 'radd', 'studio-crm',
]) {
  assert.ok(removed.some(project => project.slug === slug), `${slug} is removed from the showroom`);
  assert.ok(!routable.some(project => project.slug === slug), `${slug} has no public project route`);
}
for (const project of FINTECH_PROJECTS) {
  assert.ok(existsSync(new URL(`../public${project.imageSrc}`, import.meta.url)), `Missing fintech cover for ${project.slug}`);
  assert.ok(project.liveUrl || project.screenshotPreview, `Missing fintech project destination for ${project.slug}`);
}
for (const slug of FEATURED_PROJECT_SLUGS) {
  const original = SHOWROOM_PROJECTS.find(project => project.slug === slug);
  const featured = active.find(project => project.slug === slug);
  assert.ok(original && featured, `${slug} is an active project`);
  assert.notEqual(featured.imageSrc, original.imageSrc, `${slug} has a new cover`);
  assert.deepEqual(featured.galleryImages, [...new Set([original.imageSrc, ...original.galleryImages])]);
  assert.ok(existsSync(new URL(`../public${featured.imageSrc}`, import.meta.url)), `Missing cover for ${slug}`);
  const fullPath = getFullLandingScreenshot(featured);
  assert.ok(fullPath && existsSync(new URL(`../public${fullPath}`, import.meta.url)), `Missing full screenshot for ${slug}`);
  if (slug === 'map-crack') assert.equal(featured.imageSrc, MAP_CRACK_LANDING_SCREENSHOTS.ar);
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
