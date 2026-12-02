import { useEffect, useLayoutEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { MAP_CRACK_LANDING_SCREENSHOTS, SHOWROOM_PROJECTS, withFeaturedScreenshots } from './data/featuredProjects';
import { PORTFOLIO_PROFILE } from './data/portfolioData';
import { LandingHero } from './components/LandingHero';
import { Navbar } from './components/Navbar';
import { ProfileCard } from './components/ProfileCard';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { ThemeWaveOverlay } from './components/ThemeWaveOverlay';
import { VisitorCounter } from './components/VisitorCounter';
import { MergedProjectsSection } from './components/MergedProjectsSection';
import { ProjectDirectory } from './components/ProjectDirectory';
import { getProjectDirectory } from './lib/projectDirectory';
import { sitePath } from './lib/showroomNavigation';
import { useSiteNavigation } from './lib/useSiteNavigation';
import { toAbsoluteUrl, updateSeoMetadata } from './lib/seo';
import type { Project } from './types';

type Theme = 'light' | 'dark';
const projects = withFeaturedScreenshots(SHOWROOM_PROJECTS);
const directory = getProjectDirectory(projects);
const themeKey = 'apexyard_theme_v1';
const returnClass = 'inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-sm font-bold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#86651d] dark:focus-visible:outline-[#D4AF37]';

function readTheme(): Theme {
  try { return localStorage.getItem(themeKey) === 'light' ? 'light' : 'dark'; }
  catch { return 'dark'; }
}

export default function App() {
  const { route, sections, featuredSlug, fromFeatured, go, follow, updateShowroom, chooseCategory, switchLanguage, backToListing } = useSiteNavigation();
  const { language } = route;
  const isAr = language === 'ar';
  const [theme, setTheme] = useState<Theme>(readTheme);
  const [waveTarget, setWaveTarget] = useState<Theme | null>(null);
  const project = route.page === 'project' ? directory.routable.find(item => item.slug === route.slug) : undefined;
  const mergeDestination = project?.mergedInto
    ? projects.find(item => item.slug === project.mergedInto?.projectSlug)
    : undefined;
  const about = route.page === 'showroom' && route.about;
  const showroom = route.page === 'showroom' ? route : undefined;
  const aboutHref = showroom ? sitePath({ ...showroom, about: true }) : undefined;
  const title = isAr ? 'ديف ستيج — أعمال ٢٠٢٦' : 'Dev Stage — Works ’26';
  const description = isAr
    ? 'ألعاب وأدوات وتطبيقات للحياة اليومية، في معرض واحد.'
    : 'Games, tools, and everyday apps in one showroom.';

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try { localStorage.setItem(themeKey, theme); } catch { /* Theme still works without storage. */ }
  }, [theme]);

  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
  }, [language, isAr]);

  useEffect(() => {
    if (!waveTarget) return;
    // Swap the theme while the original falling wave covers the viewport.
    const timer = window.setTimeout(() => setTheme(waveTarget), 900);
    return () => window.clearTimeout(timer);
  }, [waveTarget]);

  function toggleTheme() {
    if (waveTarget) return;
    const next = theme === 'light' ? 'dark' : 'light';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setTheme(next);
    else setWaveTarget(next);
  }

  useEffect(() => {
    const path = showroom ? sitePath({ ...showroom, category: null, query: '', about: false }) : sitePath(route);
    if (route.page === 'project') {
      const removed = directory.removed.some(item => item.slug === route.slug);
      const detailDescription = project
        ? project.description[language] + (mergeDestination
          ? (isAr ? ' تم دمجه داخل ' : ' Merged into ') + mergeDestination.title[language] + '.'
          : '')
        : removed
          ? (isAr ? 'هذا المشروع لم يعد معروضًا في المعرض.' : 'This project is no longer listed in the showroom.')
          : (isAr ? 'هذا المشروع غير موجود في المعرض.' : 'This project could not be found in the showroom.');
      const detailTitle = project
        ? project.title[language] + (mergeDestination ? (isAr ? ' — مشروع مدمج' : ' — Merged project') : '')
        : (isAr ? 'المشروع غير متاح' : 'Project unavailable');
      const noindex = !project || directory.unlisted.includes(project);
      updateSeoMetadata({
        title: detailTitle + ' | Dev Stage', description: detailDescription, language, path,
        noindex, type: project ? 'article' : 'website',
        jsonLd: project && !noindex ? {
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: detailTitle,
          headline: detailTitle,
          description: detailDescription,
          ...(mergeDestination ? { isPartOf: {
            '@type': 'CreativeWork',
            name: mergeDestination.title[language],
            url: toAbsoluteUrl(sitePath({ page: 'project', language, slug: mergeDestination.slug })),
          } } : {}),
          image: toAbsoluteUrl('/og-image.png'),
          url: toAbsoluteUrl(path),
          inLanguage: language,
        } : undefined,
      });
      return;
    }
    const pageTitle = showroom
      ? (isAr ? 'معرض المشاريع | ديف ستيج' : 'Project showroom | Dev Stage')
      : title;
    updateSeoMetadata({
      title: pageTitle, description, path, language,
      imagePath: MAP_CRACK_LANDING_SCREENSHOTS[language], imageType: 'image/webp', imageWidth: 1280, imageHeight: 720,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: pageTitle,
        description,
        url: toAbsoluteUrl(path),
        inLanguage: language,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: directory.active.slice(0, 50).map((entry, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            url: toAbsoluteUrl(sitePath({ page: 'project', language, slug: entry.slug })),
            name: entry.title[language],
          })),
        },
      },
    });
  }, [route, language, isAr, description, title, showroom, project, mergeDestination]);

  const openProjectDetails = (item: Project, focusId?: string) =>
    go({ page: 'project', language, slug: item.slug }, focusId);
  const Back = isAr ? ArrowRight : ArrowLeft;

  return (
    <div className="min-h-screen bg-[var(--bg-alabaster)] text-[var(--fg-charcoal)] antialiased transition-colors motion-reduce:transition-none selection:bg-[#D4AF37] selection:text-[#1A1A1A]">
      {/* Keep the falling wave behind the shared header and content. */}
      <ThemeWaveOverlay isAnimating={Boolean(waveTarget)} targetTheme={waveTarget} onComplete={() => setWaveTarget(null)} />
      <Navbar language={language} theme={theme} onLanguageChange={switchLanguage} onToggleTheme={toggleTheme}
        aboutHref={about ? undefined : aboutHref} onNavigate={follow} />

      {route.page === 'landing' && (
        <LandingHero language={language} groups={directory.categoryGroups} projects={directory.active} onNavigate={follow} initialProjectSlug={featuredSlug} />
      )}
      {showroom && (
        <main className="relative z-10 mx-auto max-w-[1440px] space-y-10 px-4 py-8 sm:px-8 md:py-12 lg:px-16">
          {about ? (
            <section id="about" aria-labelledby="page-heading" className="max-w-4xl space-y-5">
              <button type="button" className={returnClass} onClick={backToListing}>
                <Back size={16} aria-hidden="true" />{isAr ? 'الرجوع للمعرض' : 'Back to the showroom'}
              </button>
              <h1 id="page-heading" tabIndex={-1} className="text-4xl font-extrabold sm:text-5xl">{isAr ? 'عنّي' : 'About me'}</h1>
              <ProfileCard profile={PORTFOLIO_PROFILE} language={language} />
            </section>
          ) : (
            <>
              <ProjectDirectory groups={directory.categoryGroups} mergedProjects={directory.merged} language={language}
                category={showroom.category} query={showroom.query} sections={sections}
                onQueryChange={query => updateShowroom({ ...showroom, query })}
                onCategoryChange={category => chooseCategory({ ...showroom, category })}
                onSectionsChange={next => updateShowroom(showroom, next)} onOpenDetails={openProjectDetails} />
              {!showroom.query.trim() && !showroom.category && (
                <MergedProjectsSection groups={directory.mergedGroups} language={language} onOpenDetails={openProjectDetails} />
              )}
            </>
          )}
        </main>
      )}
      {route.page === 'project' && (
        project ? (
          <ProjectDetailPage project={project} mergeDestination={mergeDestination} language={language} onBack={backToListing} fromFeatured={fromFeatured} />
        ) : (
          <main className="relative z-10 mx-auto min-h-[60vh] max-w-[900px] space-y-5 px-5 py-12 md:px-16">
            <h1 id="page-heading" tabIndex={-1} className="text-4xl font-bold">{isAr ? 'المشروع غير متاح' : 'Project unavailable'}</h1>
            <p className="text-[var(--fg-warm-grey)]">{isAr ? 'تقدر تستكشف باقي المشاريع في المعرض.' : 'You can explore the rest of the projects in the showroom.'}</p>
            <button type="button" className={returnClass} onClick={backToListing}>{isAr ? 'الرجوع للمعرض' : 'Back to the showroom'}</button>
          </main>
        )
      )}

      {route.page !== 'project' && (
        <footer className="relative mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 border-t border-[#1A1A1A]/15 px-5 py-5 text-xs text-[var(--fg-warm-grey)] lg:px-16 dark:border-white/15">
          <span>© {new Date().getFullYear()} {isAr ? 'ديف ستيج' : 'Dev Stage'}</span>
          <VisitorCounter language={language} />
        </footer>
      )}
    </div>
  );
}
