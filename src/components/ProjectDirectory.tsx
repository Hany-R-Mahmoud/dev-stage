import { useRef } from 'react';
import { ChevronDown, Filter, Search, SlidersHorizontal } from 'lucide-react';
import type { Language, Project } from '../types';
import { CATEGORY_BY_ID, type ProjectCategoryId } from '../data/projectCategories';
import { hasRealProjectImage, type CategoryGroup } from '../lib/projectDirectory';
import type { ShowroomSections } from '../lib/showroomNavigation';
import { ProjectCard } from './ProjectCard';

const previewSize = 6;
const normalizeSearch = (value: string) =>
  value.normalize('NFD').replace(/\p{M}|ـ/gu, '').toLowerCase().replace(/[-_\s]+/g, '');

type Props = {
  groups: CategoryGroup[];
  mergedProjects: Project[];
  language: Language;
  category: ProjectCategoryId | null;
  query: string;
  sections: ShowroomSections;
  onCategoryChange: (category: ProjectCategoryId | null) => void;
  onQueryChange: (query: string) => void;
  onSectionsChange: (sections: ShowroomSections) => void;
  onOpenDetails: (project: Project, focusId?: string) => void;
};

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#86651d] dark:focus-visible:outline-[#D4AF37]';
const subdued = 'text-[#665e52] dark:text-[#b6ab9e]';
const field = 'flex min-h-11 items-center gap-2 rounded-md border border-[#1A1A1A]/20 px-3 dark:border-white/25';

export function ProjectDirectory({
  groups, mergedProjects, language, category, query, sections, onCategoryChange, onQueryChange, onSectionsChange, onOpenDetails,
}: Props) {
  const isAr = language === 'ar';
  const searchInput = useRef<HTMLInputElement>(null);
  const categoryFilter = useRef<HTMLSelectElement>(null);
  const format = (count: number) => count.toLocaleString(isAr ? 'ar-EG' : 'en');
  const selected = groups.find(group => group.category.id === category);
  const visibleGroups = selected ? [selected] : groups;
  const visibleIds = new Set(visibleGroups.map(group => group.category.id));
  const openIds = new Set(sections.open);
  const fullIds = new Set(sections.full);
  const searchTerm = normalizeSearch(query);
  const currentTotal = visibleGroups.reduce((sum, group) => sum + group.projects.length, 0);
  const matches = searchTerm
    ? [
      ...visibleGroups.flatMap(group => group.projects),
      ...mergedProjects.filter(project => !selected || project.primaryCategoryId === selected.category.id),
    ].filter(project =>
      [project.slug, project.title.en, project.title.ar, project.description.en, project.description.ar, ...project.tags]
        .some(value => normalizeSearch(value).includes(searchTerm)),
    )
    : [];

  function toggleCategory(id: ProjectCategoryId) {
    const open = openIds.has(id) ? sections.open.filter(openId => openId !== id) : [...sections.open, id];
    onSectionsChange({ ...sections, open });
  }

  function setAll(expanded: boolean) {
    const hiddenOpen = sections.open.filter(id => !visibleIds.has(id));
    onSectionsChange({
      open: expanded ? [...hiddenOpen, ...visibleIds] : hiddenOpen,
      full: sections.full.filter(id => !visibleIds.has(id)),
    });
  }

  function clearSearch() {
    onQueryChange('');
    searchInput.current?.focus({ preventScroll: true });
  }

  return (
    <section id="project-showroom" className="space-y-6" aria-labelledby="page-heading">
      <div className="space-y-4 border-b border-[#1A1A1A]/15 pb-6 dark:border-white/20">
        <h1 id="page-heading" tabIndex={-1} className="text-4xl font-extrabold sm:text-5xl">
          {isAr ? 'معرض المشاريع' : 'Project showroom'}
        </h1>
        <div className="flex flex-wrap items-center gap-3">
          <label className={`${field} min-w-0 flex-[1_1_14rem] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#86651d] sm:max-w-sm dark:focus-within:outline-[#D4AF37]`}>
            <Search size={17} className="shrink-0" aria-hidden="true" />
            <span className="sr-only">{isAr ? 'ابحث في المشاريع' : 'Search projects'}</span>
            <input ref={searchInput} type="search" value={query} onChange={event => onQueryChange(event.currentTarget.value)}
              placeholder={isAr ? 'ابحث في المشاريع' : 'Search projects'}
              className="min-w-0 flex-1 py-2 text-base outline-none placeholder:text-[#665e52] dark:placeholder:text-[#b6ab9e]" />
          </label>
          <label className={`${field} min-w-0 flex-[1_1_13rem] sm:max-w-72`}>
            <Filter size={16} className="shrink-0" aria-hidden="true" />
            <span className="sr-only">{isAr ? 'تصفية الأقسام' : 'Filter categories'}</span>
            <select ref={categoryFilter} value={selected?.category.id ?? ''} onChange={event => {
              const value = event.currentTarget.value;
              const id = groups.find(group => group.category.id === value)?.category.id ?? null;
              onCategoryChange(id);
            }} className={`min-w-0 w-full py-2 text-sm ${focusRing}`}>
              <option value="">{isAr ? 'كل الأقسام' : 'All categories'}</option>
              {groups.map(group => (
                <option key={group.category.id} value={group.category.id}>
                  {group.category.title[language]} ({format(group.projects.length)})
                </option>
              ))}
            </select>
          </label>
          {!searchTerm && visibleGroups.length > 0 && (
            <details className="relative">
              <summary className={`inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-md px-2 text-sm font-semibold ${focusRing}`}>
                <SlidersHorizontal size={16} aria-hidden="true" />{isAr ? 'خيارات العرض' : 'View options'}
              </summary>
              <div className="absolute start-0 top-full z-20 grid min-w-max gap-0.5 rounded-md border border-[#1A1A1A]/20 bg-[#F9F8F6] p-1.5 shadow-lg sm:start-auto sm:end-0 dark:border-white/25 dark:bg-[#1A1918]">
                <button type="button" onClick={() => setAll(true)} className={`min-h-11 rounded px-3 text-start text-sm hover:bg-[#EBE5DE] dark:hover:bg-white/10 ${focusRing}`}>
                  {isAr ? 'فتح كل الأقسام' : 'Expand all sections'}
                </button>
                <button type="button" onClick={() => setAll(false)} className={`min-h-11 rounded px-3 text-start text-sm hover:bg-[#EBE5DE] dark:hover:bg-white/10 ${focusRing}`}>
                  {isAr ? 'قفل كل الأقسام' : 'Collapse all sections'}
                </button>
              </div>
            </details>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <p role="status" className={subdued}>
            {searchTerm
              ? (isAr ? `نتائج البحث: ${format(matches.length)}` : `Search results: ${format(matches.length)}`)
              : (isAr ? `المشاريع النشطة: ${format(currentTotal)}` : `Active projects: ${format(currentTotal)}`)}
          </p>
          {selected && (
            <button type="button" onClick={() => {
              onCategoryChange(null);
              categoryFilter.current?.focus({ preventScroll: true });
            }}
              className={`min-h-11 rounded underline underline-offset-4 ${focusRing}`}>
              {isAr ? 'عرض كل الأقسام' : 'Show all categories'}
            </button>
          )}
        </div>
      </div>

      {searchTerm ? (
        matches.length ? (
          <ul className="grid list-none grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {matches.map(project => (
              <li key={project.slug} className="flex min-w-0">
                <ProjectCard project={project} language={language} onOpenDetails={onOpenDetails} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="space-y-2 rounded-xl border border-[#1A1A1A]/15 bg-[#EBE5DE]/40 p-5 dark:border-white/20 dark:bg-[#1A1918]">
            <p>{isAr ? 'مفيش مشاريع مطابقة للبحث.' : 'No projects match your search.'}</p>
            <button type="button" onClick={clearSearch} className={`min-h-11 rounded font-semibold underline underline-offset-4 ${focusRing}`}>
              {isAr ? 'امسح البحث' : 'Clear search'}
            </button>
          </div>
        )
      ) : (
        <div className="space-y-3">
          {visibleGroups.map(group => {
            const { id, title } = group.category;
            const open = openIds.has(id);
            const full = id === 'fintech' || fullIds.has(id);
            const panelId = `category-panel-${id}`;
            const total = group.projects.length;
            const thumbnails = group.projects.filter(hasRealProjectImage).slice(0, 3);
            const projects = full ? group.projects : group.projects.slice(0, previewSize);
            return (
              <section key={id} aria-labelledby={`category-heading-${id}`}
                className="rounded-xl border border-[#1A1A1A]/15 bg-[#F9F8F6] dark:border-white/20 dark:bg-[#171513]">
                <h2 id={`category-heading-${id}`} className="scroll-mt-24">
                  <button type="button" id={`category-button-${id}`} aria-expanded={open} aria-controls={panelId} onClick={() => toggleCategory(id)}
                    className={`flex min-h-20 w-full scroll-mt-24 items-center gap-3 rounded-xl px-3 py-4 text-start sm:gap-6 sm:px-5 ${focusRing}`}>
                    <span className="min-w-0 flex-1">
                      <span className="block text-base font-bold sm:text-xl">{title[language]}</span>
                      <span className={`block text-xs font-normal sm:text-sm ${subdued}`}>
                        {isAr ? `عدد المشاريع: ${format(total)}` : `${format(total)} projects`}
                      </span>
                    </span>
                    <span className="flex shrink-0 gap-1.5" aria-hidden="true">
                      {thumbnails.map((project, index) => (
                        <img key={project.slug} src={project.imageSrc} alt="" width="80" height="50" loading="lazy" decoding="async"
                          className={`${index > 1 ? 'hidden sm:block' : 'block'} aspect-[8/5] h-auto w-9 rounded bg-[#211d18] object-cover sm:w-16`} />
                      ))}
                    </span>
                    <ChevronDown size={19} aria-hidden="true"
                      className={`shrink-0 transition-transform motion-reduce:transition-none ${open ? 'rotate-180' : ''}`} />
                  </button>
                </h2>
                <div id={panelId} hidden={!open}>
                  {open && (
                    <div className="space-y-4 border-t border-[#1A1A1A]/10 px-3 pb-4 pt-4 sm:p-5 dark:border-white/15">
                      <ul className="grid list-none grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {projects.map(project => (
                          <li key={project.slug} className="flex min-w-0">
                            <ProjectCard project={project} language={language} onOpenDetails={onOpenDetails} />
                          </li>
                        ))}
                      </ul>
                      {id !== 'fintech' && total > previewSize && (
                        <button type="button" onClick={() => onSectionsChange({
                          ...sections,
                          full: full ? sections.full.filter(fullId => fullId !== id) : [...sections.full, id],
                        })} aria-expanded={full} className={`min-h-11 rounded font-semibold underline underline-offset-4 ${focusRing}`}>
                          {full
                            ? (isAr ? 'عرض أول ٦ مشاريع' : 'Show the first six projects')
                            : (isAr ? `عرض كل مشاريع القسم (${format(total)})` : `Show all projects in this category (${format(total)})`)}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </section>
  );
}
