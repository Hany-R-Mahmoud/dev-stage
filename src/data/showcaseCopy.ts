import type { BilingualText, Language, Project } from '../types';

const mapCrackDescription: BilingualText = {
  en: 'A pin marks a spot on the 3D globe. Pick the country or capital from four choices. Three wrong answers end the solo run.',
  ar: 'الدبوس بيحدد مكان على الكرة الأرضية ثلاثية الأبعاد. اختار الدولة أو العاصمة من أربع إجابات. الجولة الفردية بتنتهي بعد ثلاث إجابات غلط.',
};

const mapCrackFeatures: BilingualText[] = [
  { en: 'Solo survival modes for countries, capitals, or a mix of both', ar: 'جولات فردية للدول أو العواصم أو مزيج من الاتنين' },
  { en: 'Four choices per pin, with harder rounds using closer alternatives', ar: 'أربع اختيارات لكل دبوس، والبدائل بتبقى أقرب لبعض مع زيادة الصعوبة' },
  { en: 'Arabic and English, with local guest progress', ar: 'بالعربي والإنجليزي، وتقدّم الضيف بيتحفظ على نفس الجهاز' },
];

export function withShowcaseCopy(project: Project): Project {
  if (project.slug !== 'map-crack') return project;
  const description = mapCrackDescription;
  const features = mapCrackFeatures;
  const summary = (language: Language) =>
    `# Map-Crack\n\n${description[language]}\n\n## ${language === 'ar' ? 'الميزات' : 'Features'}\n\n${features.map(feature => `- ${feature[language]}`).join('\n')}`;
  return { ...project, description, features, contentMDX: { en: summary('en'), ar: summary('ar') } };
}

// Use destination-specific copy only for the exact entry points we reviewed.
const entryPoints = {
  'map-crack': ['https://mapcrack.vercel.app/', { en: 'Play Map-Crack', ar: 'العب Map-Crack' }],
  'tabeeb-flow': ['https://tabeeb-flow.vercel.app/', { en: 'Sign-in and demo', ar: 'تسجيل الدخول والديمو' }],
  'dev-hq': ['https://the-dev-hq.vercel.app/', { en: 'Open workspace (sign-in required)', ar: 'افتح مساحة العمل (يتطلب تسجيل الدخول)' }],
} satisfies Record<string, readonly [string, BilingualText]>;

export function getShowcaseAction(project: Project, language: Language): string | undefined {
  if (project.mergedInto) return undefined;
  if (project.slug === 'dawak' && project.nativePreview && !project.liveUrl) {
    return language === 'ar' ? 'شوف صور التطبيق' : 'View app screenshots';
  }
  const entry = Object.entries(entryPoints).find(([slug, [url]]) =>
    slug === project.slug && url === project.liveUrl);
  return entry?.[1][1][language];
}
