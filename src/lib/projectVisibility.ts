import type { Project } from '../types';

export const isShowcaseReady = (project: Project) => Boolean(
  project.isPublished && (project.liveUrl || project.mergedInto) &&
  project.imageSrc && !project.imageSrc.startsWith('data:image/svg+xml'),
);

export const isActiveShowcaseProject = (project: Project) =>
  isShowcaseReady(project) && !project.mergedInto;
