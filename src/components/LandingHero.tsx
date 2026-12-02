import type { MouseEvent } from 'react';
import { FEATURED_PROJECT_SLUGS, getProjectScreenshot } from '../data/featuredProjects';
import type { Language, Project } from '../types';
import type { CategoryGroup } from '../lib/projectDirectory';
import { sitePath, type ShowroomRoute } from '../lib/showroomNavigation';
import { WorksWheel, type WorksWheelItem } from './ui/works-wheel';
import './landing-hero.css';

export const LANDING_IMAGE = '/projects/map-crack/gameplay.jpg';
export const LANDING_IMAGE_AR = '/projects/map-crack/arabic.jpg';

function productUrl(value?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : undefined;
  } catch { return undefined; }
}

export function LandingHero({ language, groups, projects, onNavigate }: {
  language: Language;
  groups: CategoryGroup[];
  projects: Project[];
  onNavigate: (event: MouseEvent<HTMLAnchorElement>, href: string) => void;
}) {
  const isAr = language === 'ar';
  const showroom: ShowroomRoute = { page: 'showroom', language, category: null, query: '', about: false };
  const showroomHref = sitePath(showroom);
  const items: WorksWheelItem[] = FEATURED_PROJECT_SLUGS.flatMap(slug => {
    const project = projects.find(item => item.slug === slug);
    const group = groups.find(({ category }) => category.id === project?.primaryCategoryId);
    if (!project || !group) return [];

    const { category } = group;
    const isMap = project.slug === 'map-crack';
    const isGame = category.id === 'games';
    const liveUrl = productUrl(project.liveUrl);
    const count = group.projects.length.toLocaleString(isAr ? 'ar-EG' : 'en');
    return [{
      id: project.slug,
      title: project.title[language],
      imageSrc: getProjectScreenshot(project, language),
      imageAlt: isMap
        ? (isAr ? 'مكان التخمين والإجابة على الكرة الأرضية داخل اللعبة' : 'A geography question and interactive globe in the game')
        : project.title[language],
      description: isMap
        ? (isAr ? 'لف الكرة الأرضية وخمّن مكان البلد.' : 'Spin the globe and guess where the country is.')
        : project.description[language],
      href: sitePath({ page: 'project', language, slug: project.slug }),
      liveUrl,
      actionLabel: liveUrl
        ? (isAr ? (isGame ? 'جرّب اللعبة' : 'جرّب المشروع') : (isGame ? 'Play the game' : 'Try the project'))
        : (isAr ? 'تفاصيل المشروع' : 'Project details'),
      category: category.title[language],
      categoryHref: sitePath({ ...showroom, category: category.id }),
      categoryAction: isAr
        ? `${isGame ? 'كل الألعاب' : 'مشاريع القسم'} (${count})`
        : `${isGame ? 'All games' : 'Explore category'} (${count})`,
    }];
  });
  return (
    <main className="landing-hero">
      <WorksWheel items={items} language={language} showroomHref={showroomHref} onNavigate={onNavigate} />
    </main>
  );
}
