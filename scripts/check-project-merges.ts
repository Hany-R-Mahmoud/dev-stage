import assert from 'node:assert/strict';
import { PORTFOLIO_PROJECTS } from '../src/data/portfolioData';
import type { Project } from '../src/types';
import { isActiveShowcaseProject, isShowcaseReady } from '../src/lib/projectVisibility';

const projects: Project[] = PORTFOLIO_PROJECTS;
const mi3ad = projects.find(project => project.slug === 'mi3ad');
assert(mi3ad);
assert.equal(mi3ad.mergedInto?.projectSlug, 'monasabati');
const destination = projects.find(project => project.slug === mi3ad.mergedInto?.projectSlug);
assert(destination && isActiveShowcaseProject(destination));
const active = projects.filter(isActiveShowcaseProject);
assert(!active.some(project => project.slug === 'mi3ad'), 'Active categories and carousel share this collection');
assert(isShowcaseReady(mi3ad), 'Original detail route remains available');
assert(isShowcaseReady({ ...mi3ad, liveUrl: undefined }), 'Merged details survive standalone URL removal');
console.log('PASS: mi3ad merged into monasabati; excluded from active categories/carousel; original details retained.');
