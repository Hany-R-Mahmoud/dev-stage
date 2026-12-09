import type { Project } from '../types';
import { PORTFOLIO_PROJECTS } from './portfolioData';

const dawrDescription = {
  en: 'Organize Quran recitation circles, assign passages, and track what each session covers.',
  ar: 'تنظيم حلقات تسميع القرآن، وتوزيع الأجزاء، وتسجيل اللي اتسمّع في كل جلسة.',
};

const updates: Readonly<Record<string, Partial<Project>>> = {
  dawr: {
    description: dawrDescription,
    contentMDX: dawrDescription,
    imageSrc: '/projects/dawr/showroom-cover.webp',
    liveUrl: 'https://dawr-rouge.vercel.app/',
    repository: { github: 'https://github.com/Hany-R-Mahmoud/dawr' },
    isPublished: true,
    status: 'showcase',
    stage: 'published',
    portfolioVisibility: 'listed',
  },
  laqta: {
    liveUrl: 'https://laqtta.vercel.app/',
    repository: { github: 'https://github.com/Hany-R-Mahmoud/screen-shota' },
  },
};

const gameDefaults = {
  category: 'Web game',
  primaryCategoryId: 'games',
  meta: { en: 'Web game', ar: 'لعبة على الويب' },
  client: { en: 'Independent', ar: 'مشروع مستقل' },
  role: { en: 'Founder & Builder', ar: 'المؤسس والمطور' },
  year: '2026',
  galleryImages: [],
  isPublished: true,
  status: 'showcase',
  stage: 'published',
  tags: ['Games'],
} as const satisfies Partial<Project>;

const trickOrToldDescription = {
  en: 'An illustrated atlas of twelve legends, with their different versions and an interactive game.',
  ar: 'أطلس مصوَّر لاثنتي عشرة أسطورة، يجمع رواياتها المختلفة ومعها لعبة تفاعلية.',
};
const mashyDescription = {
  en: 'An Egyptian Arabic guessing game. Read the same reply in three different contexts and guess what the speaker meant.',
  ar: 'لعبة تخمين بالمصري. اقرأ نفس الرد في تلات مواقف وخمّن قصد صاحبه في كل واحد.',
};
const additions: Project[] = [
  {
    ...gameDefaults,
    id: 'apexyard-trick-or-told',
    slug: 'trick-or-told',
    title: { en: 'Trick or Told', ar: 'تريك أور تولد' },
    description: trickOrToldDescription,
    contentMDX: trickOrToldDescription,
    liveUrl: 'https://trick-or-told.vercel.app/',
    imageSrc: '/projects/trick-or-told/showroom-cover.webp',
    repository: { github: 'https://github.com/Hany-R-Mahmoud/kiroween-2026' },
    featured: true,
  },
  {
    ...gameDefaults,
    id: 'apexyard-min-2al-mashy',
    slug: 'min-2al-mashy',
    title: { en: 'Min Aal Mashy?', ar: 'مين قال «ماشي»؟' },
    description: mashyDescription,
    contentMDX: mashyDescription,
    liveUrl: 'https://min-2al-mashy.vercel.app/',
    imageSrc: '/projects/min-2al-mashy/showroom-cover.webp',
    repository: { github: 'https://github.com/Hany-R-Mahmoud/min-2al-mashy' },
    featured: false,
  },
];

const additionsBySlug = new Map(additions.map(project => [project.slug, project]));
const retiredSlugs = new Set([
  'bawaba', 'wazin', 'wanees', 'waslreceipt', 'dalel-el-models', 'pr-masry',
  'mi3ad', 'minasat-nashr', 'audit-tool', 'repo-health', 'daqiqalearn',
  'arabic-auditor', 'build-brief', 'bombparty', 'mofakker', 'ahwagi',
  'mawsimha', 'bayty', 'coffee-scene', 'release-room', 'devopsatlas', 'learn-by-fixing',
  'studio-crm',
]);

export const UPDATED_PORTFOLIO_PROJECTS: Project[] = [
  ...PORTFOLIO_PROJECTS.map(project => {
    if (retiredSlugs.has(project.slug)) {
      return { ...project, portfolioVisibility: 'removed' as const };
    }
    return additionsBySlug.get(project.slug) ?? { ...project, ...updates[project.slug] };
  }),
  ...additions.filter(project => !PORTFOLIO_PROJECTS.some(entry => entry.slug === project.slug)),
];
