import type { BilingualText, Project } from '../types';

type FintechEntry = {
  slug: string;
  title: BilingualText;
  description: BilingualText;
  liveUrl?: string;
};

const entries: FintechEntry[] = [
  {
    slug: 'tasweya',
    title: { en: 'Tasweya', ar: 'تسوية' },
    description: {
      en: 'A workspace for merchant payouts, bank reconciliation, statements, and payment exceptions.',
      ar: 'مساحة عمل لمتابعة مستحقات التجار والمطابقة البنكية والكشوف وفروق المدفوعات.',
    },
    liveUrl: 'https://tasweya.vercel.app/',
  },
  {
    slug: 'siyula',
    title: { en: 'Siyula', ar: 'سيالة' },
    description: {
      en: 'Track liquidity across agent networks, plan visits, and confirm that cash needs are covered.',
      ar: 'متابعة السيولة في شبكات الوكلاء، وتخطيط الزيارات، والتأكد من تغطية احتياجات النقد.',
    },
    liveUrl: 'https://siyula-tech.vercel.app/',
  },
  {
    slug: 'qist',
    title: { en: 'Qist', ar: 'قسط' },
    description: {
      en: 'A consumer finance workspace for applications, credit decisions, contracts, and instalment collections.',
      ar: 'مساحة لعمليات التمويل الاستهلاكي، من الطلب وقرار الائتمان لحد العقد وتحصيل الأقساط.',
    },
    liveUrl: 'https://qist-eosin.vercel.app/',
  },
  {
    slug: 'qayd',
    title: { en: 'Qayd', ar: 'قيد' },
    description: {
      en: 'Reconcile payment files, ledger entries, and bank settlements, then resolve unexplained differences.',
      ar: 'مطابقة ملفات المدفوعات والقيود المحاسبية والتسويات البنكية ومتابعة الفروق.',
    },
    liveUrl: 'https://qayd-virid.vercel.app/',
  },
  {
    slug: 'etlaq',
    title: { en: 'Etlaq', ar: 'إطلاق' },
    description: {
      en: 'Plan and launch card programmes, from the business case and card design to testing and launch monitoring.',
      ar: 'تخطيط وإطلاق برامج البطاقات، من دراسة الجدوى وتصميم البطاقة لحد الاختبار ومتابعة الإطلاق.',
    },
    liveUrl: 'https://etlaq.vercel.app/',
  },
  {
    slug: 'daleel',
    title: { en: 'Daleel', ar: 'دليل' },
    description: {
      en: 'Organize compliance obligations, controls, evidence, and approval packs for payments teams.',
      ar: 'تنظيم الالتزامات الرقابية والضوابط والأدلة وملفات الاعتماد لفرق المدفوعات.',
    },
    liveUrl: 'https://daleel-fintech.vercel.app/',
  },
  {
    slug: 'tasleem',
    title: { en: 'Tasleem', ar: 'تسليم' },
    description: {
      en: 'Track specifications, approvals, production orders, and delivery for physical payment cards.',
      ar: 'متابعة مواصفات بطاقات الدفع والموافقات وأوامر الإنتاج والتسليم.',
    },
    liveUrl: 'https://tasleem-fintech.vercel.app/',
  },
  {
    slug: 'haris',
    title: { en: 'Haris', ar: 'حارس' },
    description: {
      en: 'Track fraud and scam alerts as cases, from the first alert to management reporting.',
      ar: 'متابعة بلاغات الاحتيال من أول تنبيه لحد إغلاق الحالة وإعداد تقارير الإدارة.',
    },
    liveUrl: 'https://haris-fintech.vercel.app/',
  },
  {
    slug: 'radd',
    title: { en: 'Radd', ar: 'رد' },
    description: {
      en: 'Follow financial complaints from intake to response, with deadlines, evidence, and decisions in one place.',
      ar: 'متابعة الشكاوى المالية من الاستلام لحد الرد، مع حفظ المواعيد والأدلة والقرارات في مكان واحد.',
    },
    liveUrl: 'https://radd-fintech.vercel.app/',
  },
];

const category = { en: 'Fintech', ar: 'التكنولوجيا المالية' };
const credit = { en: 'Independent', ar: 'مشروع مستقل' };
const role = { en: 'Founder & Builder', ar: 'المؤسس والمطور' };

export const FINTECH_PROJECTS: Project[] = entries.map(({ slug, title, description, liveUrl }) => ({
  id: `apexyard-${slug}`,
  slug,
  title,
  description,
  meta: category,
  category: 'Fintech',
  primaryCategoryId: 'fintech',
  client: credit,
  role,
  year: '2026',
  ...(liveUrl ? { liveUrl } : { screenshotPreview: true }),
  imageSrc: `/projects/${slug}/fintech-landing.webp`,
  galleryImages: [],
  contentMDX: description,
  repository: { github: `https://github.com/Hany-R-Mahmoud/${slug}` },
  isPublished: true,
  featured: true,
  tags: ['Fintech'],
}));
