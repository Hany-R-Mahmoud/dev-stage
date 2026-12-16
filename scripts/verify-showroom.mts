import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { FEATURED_PROJECT_SLUGS, LANDING_COVERS, LANDING_PROJECT_SLUGS, MAP_CRACK_LANDING_SCREENSHOTS, SHOWROOM_PROJECTS, getFullLandingScreenshot, withFeaturedScreenshots } from '../src/data/featuredProjects';
import { FINTECH_PROJECTS } from '../src/data/fintechProjects';
import { INTERNAL_LANDING_COVER_SLUGS } from '../src/data/internalLandingCovers';
import { getShowcaseAction } from '../src/data/showcaseCopy';
import { getProjectDirectory } from '../src/lib/projectDirectory';
import { featuredCardId, navigationEntriesFor, navigationEntry, navigationPosition, openCategory, readSiteRoute, sitePath } from '../src/lib/showroomNavigation';

const { active, categoryGroups, removed, representatives, routable } = getProjectDirectory(withFeaturedScreenshots(SHOWROOM_PROJECTS));
const games = categoryGroups.find(group => group.category.id === 'games')!;
assert.equal(representatives.find(item => item.category.id === 'games')?.project.slug, 'map-crack');

assert.equal(new Set(FEATURED_PROJECT_SLUGS).size, 22);
assert.equal(FEATURED_PROJECT_SLUGS[0], 'map-crack');
const fintechSlugs = FINTECH_PROJECTS.filter(project => project.liveUrl).map(project => project.slug);
const fintech = categoryGroups.find(group => group.category.id === 'fintech');
assert.deepEqual(fintech?.projects.map(project => project.slug).sort(), [...fintechSlugs].sort());
assert.deepEqual(LANDING_PROJECT_SLUGS.slice(1, 1 + fintechSlugs.length), fintechSlugs);
for (const slug of ['tasleem', 'haris', 'radd']) {
  assert.ok(routable.some(project => project.slug === slug && project.liveUrl), `${slug} has a public project page with a demo link`);
}
assert.equal(new Set(LANDING_PROJECT_SLUGS).size, LANDING_PROJECT_SLUGS.length);
assert.equal(new Set(INTERNAL_LANDING_COVER_SLUGS).size, INTERNAL_LANDING_COVER_SLUGS.length);
for (const slug of INTERNAL_LANDING_COVER_SLUGS) {
  const featured = routable.find(project => project.slug === slug);
  const original = SHOWROOM_PROJECTS.find(project => project.slug === slug);
  assert.ok(featured && original, `${slug} has a public project page`);
  assert.ok(!LANDING_PROJECT_SLUGS.includes(slug), `${slug} is outside the homepage wheel`);
  const internalCover = `/projects/${slug}/internal-landing-2026-12-09.webp`;
  const approvedCover = LANDING_COVERS[slug];
  assert.equal(featured.imageSrc, approvedCover ?? internalCover);
  assert.ok(existsSync(new URL(`../public${internalCover}`, import.meta.url)), `Missing internal cover for ${slug}`);
  if (approvedCover) assert.ok(featured.galleryImages.includes(internalCover), `${slug} preserves its alternate internal cover`);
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
  'dawak', 'studio-crm',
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
  const oldFeatured = slug === 'map-crack' ? MAP_CRACK_LANDING_SCREENSHOTS.ar : `/projects/${slug}/showroom-2026-12.webp`;
  assert.ok([oldFeatured, original.imageSrc, ...original.galleryImages]
    .filter(image => image && image !== featured.imageSrc)
    .every(image => featured.galleryImages.includes(image)));
  assert.ok(existsSync(new URL(`../public${featured.imageSrc}`, import.meta.url)), `Missing cover for ${slug}`);
  const fullPath = getFullLandingScreenshot(featured);
  assert.ok(fullPath && existsSync(new URL(`../public${fullPath}`, import.meta.url)), `Missing full screenshot for ${slug}`);
  if (slug === 'map-crack') assert.equal(featured.imageSrc, LANDING_COVERS[slug] ?? MAP_CRACK_LANDING_SCREENSHOTS.ar);
}

// Approved covers must target an already routable portfolio entry. A cover
// must not create a listing or turn a merged donor back into an active project.
const originalDirectory = getProjectDirectory(SHOWROOM_PROJECTS);
assert.deepEqual(routable.map(project => project.slug), originalDirectory.routable.map(project => project.slug));

const dec10CoverSlugs = new Set(["landgrap","fogofwar","codebreaker","tabeeb-flow","pantry-circle"]);
const coverPaths = new Set<string>();
for (const [slug, cover] of Object.entries(LANDING_COVERS)) {
  const original = originalDirectory.routable.find(project => project.slug === slug);
  const updated = routable.find(project => project.slug === slug);
  assert.ok(original && updated, `Cover points to an unknown or unavailable portfolio entry: ${slug}`);
  const coverFile = dec10CoverSlugs.has(slug) ? 'landing-cover-2026-12-10.webp' : 'landing-cover-2026-12.webp';
  assert.equal(cover, `/projects/${slug}/${coverFile}`, `Unexpected cover path for ${slug}`);
  assert.ok(!coverPaths.has(cover), `Reused cover path: ${cover}`);
  coverPaths.add(cover);
  const webp = readFileSync(new URL(`../public${cover}`, import.meta.url));
  assert.ok(webp.length >= 20 && webp.toString('ascii', 0, 4) === 'RIFF'
    && webp.toString('ascii', 8, 12) === 'WEBP'
    && webp.readUInt32LE(4) === webp.length - 8, `Invalid WebP container for ${slug}`);
  assert.equal(updated.imageSrc, cover);
  assert.equal(updated.galleryImages.includes(cover), false);
  assert.ok([original.imageSrc, ...original.galleryImages].every(image =>
    updated.galleryImages.includes(image)), `Prior portfolio images missing for ${slug}`);
}
if (process.env.EXPECTED_LANDING_COVERS) {
  assert.equal(coverPaths.size, Number(process.env.EXPECTED_LANDING_COVERS), 'Unexpected approved cover count');
}

const mapCrack = active.find(project => project.slug === 'map-crack')!;
const dawak = removed.find(project => project.slug === 'dawak')!;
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
