import type { Language, Project } from '../types';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';

export function MergeNotice({ project, language }: { project: Project; language: Language }) {
  const destination = PORTFOLIO_PROJECTS.find(item => item.slug === project.mergedInto?.projectSlug);
  if (!destination) return null;
  return (
    <aside className="border border-current p-4 space-y-2">
      <p>{language === 'ar' ? 'تم دمج هذا المشروع داخل: ' : 'This project has merged into: '}{destination.title[language]}</p>
      {destination.liveUrl && <a className="underline" href={destination.liveUrl}>{language === 'ar' ? 'افتح المشروع الموحد' : 'Open unified project'}</a>}
    </aside>
  );
}
