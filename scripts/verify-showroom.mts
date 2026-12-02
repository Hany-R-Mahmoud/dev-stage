import assert from 'node:assert/strict';
import { PORTFOLIO_PROJECTS } from '../src/data/portfolioData';
import { getProjectDirectory } from '../src/lib/projectDirectory';
import { navigationEntry, navigationPosition, openCategory, readSiteRoute, sitePath } from '../src/lib/showroomNavigation';

const { categoryGroups, representatives } = getProjectDirectory(PORTFOLIO_PROJECTS);
const games = categoryGroups.find(group => group.category.id === 'games')!;
assert.equal(representatives.find(item => item.category.id === 'games')?.project.slug, 'map-crack');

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

console.log('PASS: category and project deep links, localized search, preview defaults, and Back restoration');
