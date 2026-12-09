import React from 'react';
import { getFullLandingScreenshot } from '../data/featuredProjects';
import { getShowcaseAction } from '../data/showcaseCopy';
import type { Language, Project } from '../types';
import { ProjectLogo } from './ProjectLogo';
import { VisitorCounter } from './VisitorCounter';
import { MergedProjectNotice } from './MergedProjectNotice';
import { ArrowLeft } from 'lucide-react';

interface ProjectDetailPageProps {
  project: Project;
  mergeDestination?: Project;
  language: Language;
  onBack: () => void;
  fromFeatured?: boolean;
}

export function ProjectDetailPage({ project, mergeDestination, language, onBack, fromFeatured }: ProjectDetailPageProps) {
  const isAr = language === 'ar';
  const fullLandingScreenshot = getFullLandingScreenshot(project);

  return (
    <main
      className="project-detail-screen relative z-10 mx-auto max-w-[1120px] bg-transparent px-4 py-6 md:px-6 md:py-10 lg:px-16 lg:py-12"
      dir={isAr ? 'rtl' : 'ltr'}
    >
      <button
        type="button"
        onClick={onBack}
        className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#1A1A1A]/20 px-3 py-2 text-sm font-bold transition-colors hover:border-[#86651d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#86651d] dark:border-white/20 dark:focus-visible:outline-[#D4AF37]"
      >
        <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        {fromFeatured
          ? (isAr ? 'الرجوع للمشاريع المميزة' : 'Back to featured projects')
          : (isAr ? 'الرجوع للمعرض' : 'Back to the showroom')}
      </button>

      <article className="mt-5 space-y-8 md:mt-8">
        <header className="space-y-4 border-b border-[#1A1A1A]/15 dark:border-white/15 pb-8">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D4AF37]">{project.meta[language]}</p>
          <div className="flex items-center gap-4">
            <ProjectLogo name={project.title[language]} logoSrc={project.logoSrc} className="h-12 w-12 sm:h-14 sm:w-14" />
            <h1 id="page-heading" tabIndex={-1} className="min-w-0 wrap-anywhere text-3xl font-extrabold leading-tight sm:text-5xl md:text-6xl">
              {project.title[language]}
            </h1>
          </div>
          <p className="max-w-3xl text-lg leading-relaxed text-[#6C6863] dark:text-[#A39E98]">{project.description[language]}</p>
          <VisitorCounter language={language} projectSlug={project.slug} />
          {!project.mergedInto && project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center border border-[#D4AF37] px-4 py-2 text-xs font-mono uppercase tracking-widest text-[#1A1A1A] dark:text-[#F4F2ED] hover:bg-[#D4AF37] hover:text-[#1A1A1A] transition-colors"
            >
              {getShowcaseAction(project, language) ?? (isAr ? 'زيارة المشروع' : 'Visit project')} ↗
            </a>
          )}
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono uppercase tracking-widest text-[#6C6863] dark:text-[#A39E98]">
            <span>{project.category}</span>
            <span>{project.year}</span>
            <span>{project.client[language]}</span>
          </div>
        </header>

        <MergedProjectNotice project={project} destination={mergeDestination} language={language} />

        <figure className="space-y-2">
          <img src={project.imageSrc} alt={project.title[language]}
            className="aspect-[16/10] w-full border-2 border-[#D4AF37]/50 bg-[#1A1A1A] object-contain" />
          {fullLandingScreenshot && (
            <figcaption>
              <a href={fullLandingScreenshot} target="_blank" rel="noreferrer"
                className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">
                {project.nativePreview
                  ? (isAr ? 'عرض لقطة التطبيق كاملة' : 'View the full app screenshot')
                  : (isAr ? 'عرض لقطة الصفحة الرئيسية كاملة' : 'View the full landing page screenshot')}
              </a>
            </figcaption>
          )}
        </figure>

        {project.galleryImages.length > 0 && (
          <section className="space-y-4" aria-labelledby="project-gallery-heading">
            <h2 id="project-gallery-heading" className="font-serif-luxury text-2xl font-bold text-[#1A1A1A] dark:text-[#F4F2ED]">
              {isAr ? 'معرض الصور' : 'Project gallery'}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {project.galleryImages.map((image, index) => (
                <figure key={image} className="aspect-[16/10] overflow-hidden border border-[#1A1A1A]/15 dark:border-white/15 bg-[#1A1A1A]">
                  <img
                    src={image}
                    alt={`${project.title[language]} ${isAr ? 'لقطة' : 'screenshot'} ${index + 2}`}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </figure>
              ))}
            </div>
          </section>
        )}

        {project.progress && (
          <section className="border-l-2 border-[#D4AF37] bg-[#EBE5DE]/60 dark:bg-[#1E1D1B] p-5 sm:p-6">
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-[#D4AF37]">{isAr ? 'التقدم الحالي' : 'Current progress'}</h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#1A1A1A] dark:text-[#F4F2ED]">{project.progress[language]}</p>
          </section>
        )}

        {project.features && project.features.length > 0 && (
          <section>
            <h2 className="font-serif-luxury text-2xl font-bold text-[#1A1A1A] dark:text-[#F4F2ED]">{isAr ? 'الميزات' : 'Features'}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {project.features.map((feature, index) => (
                <li key={`${feature.en}-${index}`} className="border border-[#1A1A1A]/15 dark:border-white/15 p-4 text-sm leading-relaxed text-[#6C6863] dark:text-[#A39E98]">
                  {feature[language]}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="border-y border-[#1A1A1A]/15 dark:border-white/15 py-5">
          <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-[#D4AF37]">{isAr ? 'مبني باستخدام' : 'Built with'}</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#6C6863] dark:text-[#A39E98]">
            {project.tags.filter((tag) => tag !== project.status).join(' · ')}
          </p>
        </section>
      </article>
    </main>
  );
}
