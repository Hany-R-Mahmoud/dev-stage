import type { MouseEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Language } from '../types';
import { hasRealProjectImage, type CategoryGroup, type getProjectDirectory } from '../lib/projectDirectory';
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

export function LandingHero({ language, groups, representatives, onNavigate }: {
  language: Language;
  groups: CategoryGroup[];
  representatives: ReturnType<typeof getProjectDirectory>['representatives'];
  onNavigate: (event: MouseEvent<HTMLAnchorElement>, href: string) => void;
}) {
  const isAr = language === 'ar';
  const showroom: ShowroomRoute = { page: 'showroom', language, category: null, query: '', about: false };
  const showroomHref = sitePath(showroom);
  const items: WorksWheelItem[] = groups.flatMap(({ category, projects }) => {
    const preferred = representatives.find(item => item.category.id === category.id)?.project;
    const project = preferred && hasRealProjectImage(preferred) ? preferred : projects.find(hasRealProjectImage);
    if (!project) return [];
    const isMap = project.slug === 'map-crack';
    const isGame = category.id === 'games';
    const liveUrl = productUrl(project.liveUrl);
    const count = projects.length.toLocaleString(isAr ? 'ar-EG' : 'en');
    const atlasImage = project.slug === 'harness-atlas'
      ? project.galleryImages.find(path => path.endsWith('/map.webp'))
      : undefined;
    const image = isMap ? (isAr ? LANDING_IMAGE_AR : LANDING_IMAGE) : atlasImage ?? project.imageSrc;
    return [{
      id: project.slug,
      title: project.title[language],
      imageSrc: image,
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
  const first = items.findIndex(item => item.id === 'map-crack');
  const slides = first > 0 ? [items[first], ...items.slice(0, first), ...items.slice(first + 1)] : items;
  const Forward = isAr ? ArrowLeft : ArrowRight;

  return (
    <main className="landing-hero">
      <div className="landing-hero__inner">
        <div className="landing-hero__intro">
          <h1 id="page-heading" tabIndex={-1}>
            {isAr ? 'أفكار تقدر تجرّبها.' : 'Ideas you can try.'}
          </h1>
          <p>{isAr ? 'ألعاب وأدوات وتطبيقات للحياة اليومية، في معرض واحد.' : 'Games, tools, and everyday apps in one showroom.'}</p>
          <a id="enter-showroom" className="landing-hero__enter" href={showroomHref} onClick={event => onNavigate(event, showroomHref)}>
            {isAr ? 'ادخل المعرض' : 'Enter the showroom'}<Forward size={18} aria-hidden="true" />
          </a>
        </div>
        <WorksWheel items={slides} language={language} onNavigate={onNavigate} />
      </div>
    </main>
  );
}
