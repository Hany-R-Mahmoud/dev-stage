import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PORTFOLIO_PROJECTS } from '../src/data/portfolioData.ts';
import { getShowcaseCollections } from '../src/lib/merged-projects.ts';

const editorial = JSON.parse(readFileSync(new URL('../src/data/projectEditorial.json', import.meta.url), 'utf8'));
// Curated records intentionally contain content only; the generator applies editorial metadata once.
const curated = JSON.parse(readFileSync(new URL('../src/data/vercel-projects.json', import.meta.url), 'utf8'))
  .map(project => ({ ...project, ...(editorial[project.slug] ?? {}) }));
const donors = ['repo-health', 'audit-tool', 'arabic-auditor', 'build-brief'];
const find = (items, slug) => items.find(project => project.slug === slug);

const dev2ops = find(PORTFOLIO_PROJECTS, 'dev2ops');
assert.ok(dev2ops, 'Dev2Ops is supplied by the generated registry');
for (const projects of [[...curated, dev2ops], PORTFOLIO_PROJECTS]) {
  const {active, merged, routable, groups} = getShowcaseCollections(projects);
  assert.deepEqual(groups.find(group => group.destination.slug === 'dev2ops')?.donors
    .map(project => project.slug).sort(), ['devopsatlas', 'learn-by-fixing']);
  for (const slug of ['devopsatlas', 'learn-by-fixing']) {
    assert.ok(!find(active, slug));
    assert.ok(find(routable, slug));
  }
  assert.deepEqual(
    merged.filter(project => project.mergedInto.projectSlug === 'dev-hq').map(project => project.slug).sort(),
    [...donors].sort(),
    'The four original donors must belong to Dev HQ',
  );
  assert.equal(groups.find(group => group.destination.slug === 'dev-hq')?.donors.length, 4);
  assert.equal(find(active, 'dev-hq')?.slug, 'dev-hq', 'Destination stays active');
  assert.equal(new Set(merged.map(project => project.slug)).size, merged.length, 'Merged donors are unique');
  assert.equal(find(merged, 'mi3ad')?.mergedInto?.projectSlug, 'monasabati');
  assert.equal(groups.find(group => group.destination.slug === 'monasabati')?.donors.length, 1);
  assert.ok(!find(active, 'mi3ad'), 'Mi3ad cannot enter active categories or carousel');
  assert.ok(find(routable, 'mi3ad'), 'Mi3ad keeps its original route');
  assert.equal(find(merged, 'mofakker')?.mergedInto?.projectSlug, 'mohtaway');
  assert.ok(!find(active, 'mofakker'), 'Mofakker cannot appear as a separate active app');
  assert.ok(find(active, 'mohtaway'), 'Mohtaway remains the active destination');
  assert.ok(find(routable, 'mofakker'), 'Mofakker keeps its original route with merge details');
  assert.equal(groups.find(group => group.destination.slug === 'mohtaway')?.donors.length, 1);
  assert.equal(find(active, 'mohtaway')?.title.en, 'Banat Afkary');
  assert.equal(find(active, 'mohtaway')?.liveUrl, 'https://banat-afkary.vercel.app/');
  const shortDonor=find(merged,'daqiqalearn');
  const learningBase=find(active,'ala-mahli');
  assert.ok(shortDonor,'DaqiqaLearn must be in merged archive');
  assert.equal(shortDonor.mergedInto?.projectSlug,'ala-mahli');
  assert.equal(shortDonor.mergedInto?.mergedAt,'2026-11-17');
  assert.equal(shortDonor.mergedInto?.toolUrl,'https://ala-mahli.vercel.app/app?view=tracks');
  assert.equal(groups.find(g=>g.destination.slug==='ala-mahli')?.donors.length,1);
  assert.ok(learningBase,'Ala Mahli must remain the active learning project');
  assert.equal(learningBase.liveUrl,'https://ala-mahli.vercel.app/');
  assert.equal(learningBase.primaryCategoryId,'learning');
  assert.ok(!find(active,'daqiqalearn'),'Donor removed from active showcase');
  assert.ok(find(routable,'daqiqalearn'),'Donor historical detail route preserved');
  assert.ok(shortDonor.repository?.github?.endsWith('/daqiqalearn'),'Original donor repository preserved');
  assert.equal(shortDonor.liveUrl,'https://daqiqalearn.vercel.app/','Old donor deployment preserved');
  assert.ok(shortDonor.imageSrc,'Donor cover preserved');
  assert.ok(learningBase.repository?.github?.endsWith('/ala-mahli'));
  const seasonDonor=find(merged,'mawsimha');
  const mealBase=find(active,'wajba');
  assert.ok(seasonDonor,'Mawsimha must be in merged archive');
  assert.equal(seasonDonor.mergedInto?.projectSlug,'wajba');
  assert.equal(seasonDonor.mergedInto?.mergedAt,'2026-11-24');
  assert.equal(seasonDonor.mergedInto?.toolUrl,'https://wajjba.vercel.app/seasons');
  assert.equal(groups.find(g=>g.destination.slug==='wajba')?.donors.length,1);
  assert.ok(mealBase,'Wajba must remain the active meal-planning project');
  assert.equal(mealBase.liveUrl,'https://wajjba.vercel.app/');
  assert.equal(mealBase.primaryCategoryId,'life');
  assert.ok(!find(active,'mawsimha'),'Donor removed from active showcase');
  assert.ok(find(routable,'mawsimha'),'Donor historical detail route preserved');
  assert.ok(seasonDonor.repository?.github?.endsWith('/mawsimha'),'Original donor repository preserved');
  assert.equal(seasonDonor.liveUrl,'https://mawsimha.vercel.app/','Old donor deployment preserved');
  assert.ok(seasonDonor.imageSrc,'Donor cover preserved');
  assert.ok(mealBase.repository?.github?.endsWith('/wajba'));
  const releaseDonor=find(merged,'release-room');
  const launchBase=find(active,'growth-kit');
  assert.ok(releaseDonor,'Release Room must be in merged archive');
  assert.equal(releaseDonor.mergedInto?.projectSlug,'growth-kit');
  assert.equal(releaseDonor.mergedInto?.mergedAt,'2026-11-25');
  assert.equal(releaseDonor.mergedInto?.toolUrl,'https://etlaqa-kit.vercel.app/#releases');
  assert.equal(groups.find(g=>g.destination.slug==='growth-kit')?.donors.length,2);
  for (const [slug, projectSlug] of [["speedscholar","brainleague"],["bombparty","sahra"],["minasat-nashr","growth-kit"],["bayty","baytna"],["eldakheel","sahra"]]) {
    assert.equal(find(merged, slug)?.mergedInto?.projectSlug, projectSlug);
    assert.ok(!find(active, slug));
    assert.ok(find(routable, slug)?.liveUrl);
  }
  assert.ok(launchBase,'Etlaqa Kit must remain active under the growth-kit slug');
  assert.equal(launchBase.title.en,'Etlaqa Kit');
  assert.equal(launchBase.title.ar,'إطلاقة');
  assert.equal(launchBase.liveUrl,'https://etlaqa-kit.vercel.app/');
  assert.equal(launchBase.primaryCategoryId,'creative');
  assert.ok(!find(active,'release-room'),'Donor removed from active showcase');
  assert.ok(find(routable,'release-room'),'Donor historical detail route preserved');
  assert.ok(releaseDonor.repository?.github?.endsWith('/release-room'),'Original donor repository preserved');
  assert.equal(releaseDonor.liveUrl,'https://releaseroom.vercel.app/','Old donor deployment preserved');
  assert.ok(releaseDonor.imageSrc,'Donor cover preserved');
  assert.ok(launchBase.repository?.github?.endsWith('/growth-kit'));


  for (const slug of donors) {
    const donor = find(merged, slug);
    assert.ok(donor, slug + ' is shown only in merged projects');
    assert.ok(!find(active, slug), slug + ' cannot enter active carousel, grid, or category filters');
    assert.ok(find(routable, slug), slug + ' remains a route');
    assert.ok(donor.repository?.github, 'Original repository remains available');
    assert.ok(donor.imageSrc, 'Original cover remains available');
    const withoutPreviousVersion = projects.map(project =>
      project.slug === slug ? {...project, liveUrl: undefined} : project
    );
    assert.ok(find(getShowcaseCollections(withoutPreviousVersion).merged, slug), 'Old deployment is optional');
  }

  assert.throws(() => getShowcaseCollections(projects.map(project =>
    project.slug === 'repo-health' ? {...project, mergedInto: {projectSlug: 'missing-destination'}} : project
  )), /Unknown merge destination/);
  assert.throws(() => getShowcaseCollections(projects.map(project =>
    project.slug === 'repo-health' ? {...project, mergedInto: {projectSlug: 'repo-health'}} : project
  )), /Invalid self/);
  assert.throws(() => getShowcaseCollections(projects.map(project =>
    project.slug === 'dev-hq' ? {...project, mergedInto: {projectSlug: 'repo-health'}} : project
  )), /Merge chain/);

  const repeatedDonor = {...find(projects, 'repo-health'), id: 'repeated-donor'};
  assert.throws(() => getShowcaseCollections([...projects, repeatedDonor]), /Duplicate project slug/);
  const repeatedDestination = {...find(projects, 'dev-hq'), id: 'repeated-destination'};
  assert.throws(() => getShowcaseCollections([...projects, repeatedDestination]), /Duplicate project slug/);

  const otherDestination = active.find(project => project.slug !== 'dev-hq' && !project.mergedInto);
  assert.ok(otherDestination, 'Another destination exists for future groups');
  const additionalDonor = {
    ...find(projects, 'repo-health'),
    id: 'future-merged-donor',
    slug: 'future-merged-donor',
    mergedInto: {projectSlug: otherDestination.slug}
  };
  assert.equal(
    getShowcaseCollections([...projects, additionalDonor]).groups.find(group => group.destination.slug === otherDestination.slug)?.donors.length,
    1,
    'Adding future destination groups must be data only',
  );
}

// Legacy dev2ops mirror is resolved at generation; duplicate effective slugs now fail.
assert.equal(PORTFOLIO_PROJECTS.filter(project => project.slug === 'dev2ops').length,1);
const duplicate = {...PORTFOLIO_PROJECTS.find(project => project.slug === 'dev2ops'), id:'obsolete-mirror'};
assert.throws(()=>getShowcaseCollections([...PORTFOLIO_PROJECTS,duplicate]),/Duplicate project slug/);

console.log('PASS: merged portfolio, canonical dev2ops, strict participant validation, original routes, and sitemap eligibility');
