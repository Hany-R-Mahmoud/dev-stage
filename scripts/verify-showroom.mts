import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { FEATURED_PROJECT_SLUGS, MAP_CRACK_LANDING_SCREENSHOTS, SHOWROOM_PROJECTS, getFullLandingScreenshot, withFeaturedScreenshots } from '../src/data/featuredProjects';
import { getShowcaseAction } from '../src/data/showcaseCopy';
import { getProjectDirectory } from '../src/lib/projectDirectory';
import { featuredCardId, navigationEntriesFor, navigationEntry, navigationPosition, openCategory, readSiteRoute, sitePath } from '../src/lib/showroomNavigation';

const { active, categoryGroups, representatives } = getProjectDirectory(withFeaturedScreenshots(SHOWROOM_PROJECTS));
const games = categoryGroups.find(group => group.category.id === 'games')!;
assert.equal(representatives.find(item => item.category.id === 'games')?.project.slug, 'map-crack');

assert.equal(new Set(FEATURED_PROJECT_SLUGS).size, 23);
assert.equal(FEATURED_PROJECT_SLUGS[0], 'map-crack');
for (const slug of FEATURED_PROJECT_SLUGS) {
  const original = SHOWROOM_PROJECTS.find(project => project.slug === slug);
  const featured = active.find(project => project.slug === slug);
  assert.ok(original && featured, `${slug} is an active project`);
  if (slug === 'dawak') {
    assert.equal(featured.nativePreview, true);
    assert.equal(featured.liveUrl, undefined);
  } else {
    assert.notEqual(featured.imageSrc, original.imageSrc, `${slug} has a new cover`);
    assert.deepEqual(featured.galleryImages, [...new Set([original.imageSrc, ...original.galleryImages])]);
  }
  assert.ok(existsSync(new URL(`../public${featured.imageSrc}`, import.meta.url)), `Missing cover for ${slug}`);
  const fullPath = getFullLandingScreenshot(featured);
  assert.ok(fullPath && existsSync(new URL(`../public${fullPath}`, import.meta.url)), `Missing full screenshot for ${slug}`);
  if (slug === 'map-crack') assert.equal(featured.imageSrc, MAP_CRACK_LANDING_SCREENSHOTS.ar);
}

const mapCrack = active.find(project => project.slug === 'map-crack')!;
const dawak = active.find(project => project.slug === 'dawak')!;
const clinic = active.find(project => project.slug === 'tabeeb-flow')!;
const workspace = active.find(project => project.slug === 'dev-hq')!;
assert.match(mapCrack.description.en, /four choices/);
assert.match(mapCrack.description.ar, /أربع إجابات/);
assert.ok(mapCrack.features?.every(feature => !feature.en.includes('pin placement')));
assert.equal(getShowcaseAction(mapCrack, 'en'), 'Play Map-Crack');
assert.equal(getShowcaseAction(dawak, 'ar'), 'شوف صور التطبيق');
assert.equal(getShowcaseAction(clinic, 'en'), 'Sign-in and demo');
assert.equal(getShowcaseAction(workspace, 'en'), 'Open workspace (sign-in required)');
assert.equal(getShowcaseAction({ ...clinic, liveUrl: 'https://example.com/' }, 'en'), undefined);
assert.equal(getShowcaseAction({ ...dawak, liveUrl: 'https://example.com/' }, 'ar'), undefined);
assert.equal(getShowcaseAction({ ...workspace, mergedInto: { projectSlug: 'map-crack' } }, 'en'), undefined);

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

for (const language of ['en', 'ar']) {
  const landing = readSiteRoute(`/${language}/`);
  const detail = readSiteRoute(`/${language}/projects/harness-atlas`);
  const transition = navigationEntriesFor(landing, detail, navigationEntry(landing), 112);
  assert.equal(transition.nextEntry.fromFeatured, true);
  assert.equal(transition.nextEntry.fromShowroom, false);
  assert.equal(transition.saved.featuredSlug, 'harness-atlas');
  assert.deepEqual(navigationPosition(landing, structuredClone(transition.saved), true), {
    scroll: 112, focusId: featuredCardId('harness-atlas'),
  });
  assert.equal(navigationEntry(detail).fromFeatured, undefined, 'direct links are not marked as featured visits');
  const showroom = readSiteRoute(`/${language}/showroom`, '?category=games');
  const fromGallery = navigationEntriesFor(showroom, detail, navigationEntry(showroom), 1248, focusId);
  assert.equal(fromGallery.nextEntry.fromShowroom, true);
  assert.equal(fromGallery.nextEntry.fromFeatured, undefined);
  assert.equal(fromGallery.saved.featuredSlug, undefined);
  assert.deepEqual(navigationPosition(showroom, fromGallery.saved, true), { scroll: 1248, focusId });
}

console.log('PASS: featured screenshots, category and project deep links, localized search, preview defaults, and Back restoration');
