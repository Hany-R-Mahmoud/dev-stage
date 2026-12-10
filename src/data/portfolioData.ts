import type { Profile, Project } from '../types';

export const PORTFOLIO_PROFILE = {
  "name": {
    "en": "Hany Mahmoud",
    "ar": "هاني"
  },
  "title": {
    "en": "Software Engineer\nAI-Assisted Development\nReact Native, Next.js & TypeScript",
    "ar": "المؤسس والمطور"
  },
  "bio": {
    "en": "Once a surgeon, always a surgeon...",
    "ar": "أبني مشاريع متنوعة في الحجم والمجال مع استكشاف هندسة البرمجيات بمساعدة الذكاء الاصطناعي."
  },
  "location": {
    "en": "Egypt • Middle East",
    "ar": "مصر • الشرق الأوسط"
  },
  "avatar": "/hany-mahmoud.png",
  "email": "hany.r.mahmoud@gmail.com",
  "github": "https://github.com/Hany-R-Mahmoud",
  "linkedin": "https://www.linkedin.com/in/hany-r-mahmoud/",
  "skills": [
    "TypeScript",
    "React",
    "Next.js",
    "React Native",
    "Expo",
    "AI-assisted engineering"
  ]
} satisfies Profile;

export const PORTFOLIO_PROJECTS = [
  {
    "id": "apexyard-dawr",
    "slug": "dawr",
    "title": {
      "en": "Dawr",
      "ar": "دَوْر"
    },
    "description": {
      "en": "Family reading and memorization with offline progress.",
      "ar": "قراءة وحفظ للعيلة مع حفظ التقدم من غير نت."
    },
    "meta": {
      "en": "",
      "ar": ""
    },
    "category": "learning",
    "client": {
      "en": "",
      "ar": ""
    },
    "role": {
      "en": "",
      "ar": ""
    },
    "year": "2026",
    "imageSrc": "",
    "galleryImages": [],
    "contentMDX": {
      "en": "Family reading and memorization with offline progress.",
      "ar": "قراءة وحفظ للعيلة مع حفظ التقدم من غير نت."
    },
    "isPublished": false,
    "featured": false,
    "tags": [],
    "status": "internal",
    "stage": "not-published",
    "source": {
      "workspace": "workspace/ready-to-publish/halaqa-tasmie",
      "last_reviewed": "2026-11-30"
    },
    "primaryCategoryId": "learning",
    "portfolioVisibility": "unlisted"
  },
  {
    "id": "apexyard-khatma",
    "slug": "khatma",
    "title": {
      "en": "Khatma",
      "ar": "ختمة"
    },
    "description": {
      "en": "Khatma",
      "ar": "ختمة"
    },
    "meta": {
      "en": "",
      "ar": ""
    },
    "category": "learning",
    "client": {
      "en": "",
      "ar": ""
    },
    "role": {
      "en": "",
      "ar": ""
    },
    "year": "2026",
    "imageSrc": "",
    "galleryImages": [],
    "contentMDX": {
      "en": "Khatma",
      "ar": "ختمة"
    },
    "isPublished": false,
    "featured": false,
    "tags": [],
    "status": "internal",
    "stage": "not-published",
    "source": {
      "workspace": "workspace/merged/01-khatma",
      "last_reviewed": "2026-11-30"
    },
    "primaryCategoryId": "learning",
    "portfolioVisibility": "unlisted",
    "mergedInto": {
      "projectSlug": "dawr"
    }
  },
  {
    "id": "apexyard-makan-atlas",
    "slug": "makan-atlas",
    "title": {
      "en": "Makan Atlas",
      "ar": "مكان أطلس"
    },
    "description": {
      "en": "Makan Atlas",
      "ar": "مكان أطلس"
    },
    "meta": {
      "en": "",
      "ar": ""
    },
    "category": "life",
    "client": {
      "en": "",
      "ar": ""
    },
    "role": {
      "en": "",
      "ar": ""
    },
    "year": "2026",
    "imageSrc": "",
    "galleryImages": [],
    "contentMDX": {
      "en": "Makan Atlas",
      "ar": "مكان أطلس"
    },
    "isPublished": false,
    "featured": false,
    "tags": [],
    "status": "internal",
    "stage": "not-published",
    "source": {
      "workspace": "workspace/merged/makan-atlas",
      "last_reviewed": "2026-11-30"
    },
    "primaryCategoryId": "life",
    "portfolioVisibility": "unlisted",
    "mergedInto": {
      "projectSlug": "meshwary"
    }
  },
  {
    "id": "apexyard-egypt-in-a-story",
    "slug": "egypt-in-a-story",
    "title": {
      "en": "Egypt In A Story",
      "ar": "حكاية مصر"
    },
    "description": {
      "en": "Egypt In A Story",
      "ar": "حكاية مصر"
    },
    "meta": {
      "en": "",
      "ar": ""
    },
    "category": "life",
    "client": {
      "en": "",
      "ar": ""
    },
    "role": {
      "en": "",
      "ar": ""
    },
    "year": "2026",
    "imageSrc": "",
    "galleryImages": [],
    "contentMDX": {
      "en": "Egypt In A Story",
      "ar": "حكاية مصر"
    },
    "isPublished": false,
    "featured": false,
    "tags": [],
    "status": "internal",
    "stage": "not-published",
    "source": {
      "workspace": "workspace/merged/egypt-in-a-story",
      "last_reviewed": "2026-11-30"
    },
    "primaryCategoryId": "life",
    "portfolioVisibility": "unlisted",
    "mergedInto": {
      "projectSlug": "meshwary"
    }
  },
  {
    "id": "apexyard-2learn",
    "slug": "2learn",
    "title": {
      "en": "2learn",
      "ar": "تو ليرن"
    },
    "description": {
      "en": "2learn",
      "ar": "تو ليرن"
    },
    "meta": {
      "en": "",
      "ar": ""
    },
    "category": "learning",
    "client": {
      "en": "",
      "ar": ""
    },
    "role": {
      "en": "",
      "ar": ""
    },
    "year": "2026",
    "imageSrc": "",
    "galleryImages": [],
    "contentMDX": {
      "en": "2learn",
      "ar": "تو ليرن"
    },
    "isPublished": false,
    "featured": false,
    "tags": [],
    "status": "internal",
    "stage": "not-published",
    "source": {
      "workspace": "workspace/merged/2learn",
      "last_reviewed": "2026-11-30"
    },
    "primaryCategoryId": "learning",
    "portfolioVisibility": "unlisted",
    "mergedInto": {
      "projectSlug": "mozakarti"
    }
  },
  {
    "id": "apexyard-quiz-builder",
    "slug": "quiz-builder",
    "title": {
      "en": "Quiz Builder",
      "ar": "باني الاختبارات"
    },
    "description": {
      "en": "Quiz Builder",
      "ar": "باني الاختبارات"
    },
    "meta": {
      "en": "",
      "ar": ""
    },
    "category": "learning",
    "client": {
      "en": "",
      "ar": ""
    },
    "role": {
      "en": "",
      "ar": ""
    },
    "year": "2026",
    "imageSrc": "",
    "galleryImages": [],
    "contentMDX": {
      "en": "Quiz Builder",
      "ar": "باني الاختبارات"
    },
    "isPublished": false,
    "featured": false,
    "tags": [],
    "status": "internal",
    "stage": "not-published",
    "source": {
      "workspace": "workspace/merged/03-quiz",
      "last_reviewed": "2026-11-30"
    },
    "primaryCategoryId": "learning",
    "portfolioVisibility": "unlisted",
    "mergedInto": {
      "projectSlug": "mozakarti"
    }
  },
  {
    "id": "apexyard-competitive-arcade",
    "slug": "competitive-arcade",
    "title": {
      "en": "Competitive Arcade",
      "ar": "الألعاب التنافسية"
    },
    "description": {
      "en": "Competitive Arcade",
      "ar": "الألعاب التنافسية"
    },
    "meta": {
      "en": "",
      "ar": ""
    },
    "category": "games",
    "client": {
      "en": "",
      "ar": ""
    },
    "role": {
      "en": "",
      "ar": ""
    },
    "year": "2026",
    "imageSrc": "",
    "galleryImages": [],
    "contentMDX": {
      "en": "Competitive Arcade",
      "ar": "الألعاب التنافسية"
    },
    "isPublished": false,
    "featured": false,
    "tags": [],
    "status": "internal",
    "stage": "not-published",
    "source": {
      "workspace": "workspace/merged/competitive-arcade",
      "last_reviewed": "2026-11-30"
    },
    "primaryCategoryId": "games",
    "portfolioVisibility": "unlisted",
    "mergedInto": {
      "projectSlug": "yalla-nel3ab"
    }
  },
  {
    "id": "apexyard-badel-el-harf",
    "slug": "badel-el-harf",
    "title": {
      "en": "Harf Be Harf",
      "ar": "حرف بحرف"
    },
    "description": {
      "en": "An Arabic word game where each move changes one letter. Play against the computer, pass the phone to a friend, or try the daily puzzle.",
      "ar": "لعبة كلمات عربية بتغيّر فيها حرف واحد في كل نقلة. العب ضد الكمبيوتر، أو مع صاحبك على نفس الجهاز، أو جرّب تحدي اليوم."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "primaryCategoryId": "games",
    "portfolioVisibility": "listed",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://harf-b-harf.vercel.app/",
    "imageSrc": "/projects/badel-el-harf/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Harf Be Harf\n\nChange one letter to make a new Arabic word. Play solo, pass the phone, or solve the daily puzzle.",
      "ar": "# حرف بحرف\n\nغيّر حرف واحد علشان تكوّن كلمة عربية جديدة. العب ضد الكمبيوتر أو مع صاحبك أو جرّب تحدي اليوم."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "Games"
    ],
    "status": "showcase",
    "stage": "published",
    "features": [],
    "issues": [],
    "suggestions": [],
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/harf-be-harf",
      "branch": "main",
      "sync": "github"
    }
  },
  {
    "id": "apexyard-emojie-crack",
    "slug": "emojie-crack",
    "title": {
      "en": "Emojie-Crack",
      "ar": "Emojie-Crack"
    },
    "description": {
      "en": "An Arabic emoji puzzle game inspired by Egyptian proverbs, films, food, and trends. Read the clue, connect the meaning, and crack the phrase.",
      "ar": "لعبة ألغاز إيموجي بالعربية مستوحاة من الأمثال والأفلام والأكلات والترندات المصرية. شوف الرموز، اربط المعنى، وفك الشفرة."
    },
    "meta": {
      "en": "Vite • React • TypeScript • Tailwind",
      "ar": "Vite • React • TypeScript • Tailwind"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://emojie-crack.vercel.app/",
    "imageSrc": "/projects/emojie-crack/cover.jpg",
    "galleryImages": [
      "/projects/emojie-crack/gameplay.jpg",
      "/projects/emojie-crack/categories.jpg",
      "/projects/emojie-crack/tutorial.jpg",
      "/projects/emojie-crack/landing.jpg"
    ],
    "contentMDX": {
      "en": "# Emojie-Crack\n\nAn Arabic emoji puzzle game inspired by Egyptian proverbs, films, food, and trends. Read the clue, connect the meaning, and crack the phrase.\n\n## Features\n\n- Egyptian proverbs, films, food, places, and popular expressions\n- Timed emoji puzzles with hints and answer-length cues\n- Arabic interface with right-to-left layout\n- Interactive tutorial and guest entry",
      "ar": "# Emojie-Crack\n\nلعبة ألغاز إيموجي بالعربية مستوحاة من الأمثال والأفلام والأكلات والترندات المصرية. شوف الرموز، اربط المعنى، وفك الشفرة.\n\n## الميزات\n\n- أمثال وأفلام وأكلات وأماكن وتعبيرات مصرية شعبية\n- ألغاز إيموجي بوقت محدد مع تلميحات ومؤشرات لطول الإجابة\n- واجهة عربية بتخطيط من اليمين لليسار\n- عرض توضيحي تفاعلي وإمكانية الدخول كضيف"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "Tailwind",
      "showcase"
    ],
    "status": "showcase",
    "features": [
      {
        "en": "Egyptian proverbs, films, food, places, and popular expressions",
        "ar": "أمثال وأفلام وأكلات وأماكن وتعبيرات مصرية شعبية"
      },
      {
        "en": "Timed emoji puzzles with hints and answer-length cues",
        "ar": "ألغاز إيموجي بوقت محدد مع تلميحات ومؤشرات لطول الإجابة"
      },
      {
        "en": "Arabic interface with right-to-left layout",
        "ar": "واجهة عربية بتخطيط من اليمين لليسار"
      },
      {
        "en": "Interactive tutorial and guest entry",
        "ar": "عرض توضيحي تفاعلي وإمكانية الدخول كضيف"
      }
    ],
    "progress": {
      "en": "Presentation refreshed with real product screenshots and coordinated portfolio/social artwork on 2026-10-06.",
      "ar": "تم تحديث العرض بلقطات حقيقية من المنتج وتصميمات متناسقة للمعرض ومنصات التواصل في 2026-10-06."
    },
    "issues": [
      {
        "en": "Live guest answer submission returned an account-round validation error during the 2026-10-06 visual review. Verify before promoting guest gameplay.",
        "ar": "ظهر خطأ في التحقق من جولة الحساب عند إرسال إجابة كضيف أثناء المراجعة البصرية في 2026-10-06. يجب التحقق قبل الترويج للعب كضيف."
      }
    ],
    "suggestions": [],
    "logoSrc": "/projects/emojie-crack/logo.png",
    "source": {
      "workspace": "workspace/emojie-crack",
      "last_reviewed": "2026-10-06"
    },
    "primaryCategoryId": "games"
  },
  {
    "id": "apexyard-map-crack",
    "slug": "map-crack",
    "title": {
      "en": "Map-Crack",
      "ar": "Map-Crack"
    },
    "description": {
      "en": "A survival geography game: rotate a real 3D globe, locate countries and capitals, and keep playing until three mistakes end the run.",
      "ar": "لعبة جغرافيا للبقاء: دوّر كرة أرضية ثلاثية الأبعاد، وحدد الدول والعواصم، وواصل اللعب حتى تنهي ثلاثة أخطاء الجولة."
    },
    "meta": {
      "en": "React • TypeScript • TanStack Start • Three.js • PWA",
      "ar": "React • TypeScript • TanStack Start • Three.js • PWA"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://mapcrack.vercel.app/",
    "logoSrc": "/projects/map-crack/logo.png",
    "imageSrc": "/projects/map-crack/cover.jpg",
    "galleryImages": [
      "/projects/map-crack/gameplay.jpg",
      "/projects/map-crack/answer-reveal.jpg",
      "/projects/map-crack/briefing.jpg",
      "/projects/map-crack/arabic.jpg",
      "/projects/map-crack/landing.jpg"
    ],
    "contentMDX": {
      "en": "# Map-Crack\n\nA survival geography game: rotate a real 3D globe, locate countries and capitals, and keep playing until three mistakes end the run.\n\n## Features\n\n- Countries, Capitals, and Random Mix survival modes\n- Interactive 3D globe with pin placement and answer-distance feedback\n- English and Arabic, RTL layout, keyboard controls, and local guest progress\n- Offline solo play and installable PWA",
      "ar": "# Map-Crack\n\nلعبة جغرافيا للبقاء: دوّر كرة أرضية ثلاثية الأبعاد، وحدد الدول والعواصم، وواصل اللعب حتى تنهي ثلاثة أخطاء الجولة.\n\n## الميزات\n\n- أوضاع بقاء للدول والعواصم والمزيج العشوائي\n- كرة أرضية تفاعلية ثلاثية الأبعاد مع وضع الدبابيس وعرض مسافة الخطأ\n- الإنجليزية والعربية، وتخطيط من اليمين لليسار، وتحكم بلوحة المفاتيح، وتقدم محلي للضيف\n- لعب فردي دون اتصال وتطبيق ويب قابل للتثبيت"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "React",
      "TypeScript",
      "Three.js",
      "PWA",
      "Geography",
      "Games",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Countries, Capitals, and Random Mix survival modes",
        "ar": "أوضاع بقاء للدول والعواصم والمزيج العشوائي"
      },
      {
        "en": "Interactive 3D globe with pin placement and answer-distance feedback",
        "ar": "كرة أرضية تفاعلية ثلاثية الأبعاد مع وضع الدبابيس وعرض مسافة الخطأ"
      },
      {
        "en": "English and Arabic, RTL layout, keyboard controls, and local guest progress",
        "ar": "الإنجليزية والعربية، وتخطيط من اليمين لليسار، وتحكم بلوحة المفاتيح، وتقدم محلي للضيف"
      },
      {
        "en": "Offline solo play and installable PWA",
        "ar": "لعب فردي دون اتصال وتطبيق ويب قابل للتثبيت"
      }
    ],
    "progress": {
      "en": "Local guest gameplay and English/Arabic screens verified; five portfolio screenshots captured on 2026-10-06.",
      "ar": "تم التحقق من لعب الضيف محليًا والشاشات الإنجليزية والعربية، والتقاط خمس صور للعرض في 2026-10-06."
    },
    "issues": [
      {
        "en": "Nine country records still await human release review; Tuvalu is excluded from Countries targets because its bundled polygon is missing.",
        "ar": "تسعة سجلات دول تنتظر مراجعة بشرية قبل الإصدار؛ توفالو مستبعدة من تحديات الدول لغياب حدودها من البيانات المدمجة."
      }
    ],
    "source": {
      "workspace": "workspace/map-crack",
      "last_reviewed": "2026-10-06"
    },
    "primaryCategoryId": "games",
    "showcasePriority": 0
  },
  {
    "id": "apexyard-yahya",
    "slug": "yahya",
    "title": {
      "en": "yahya",
      "ar": "yahya"
    },
    "description": {
      "en": "Arabic-first, Egypt-focused cancer awareness and navigation platform.",
      "ar": "Arabic-first, Egypt-focused cancer awareness and navigation platform."
    },
    "meta": {
      "en": "Next.js • Vite • React • TypeScript • Tailwind • Capacitor • Vitest",
      "ar": "Next.js • Vite • React • TypeScript • Tailwind • Capacitor • Vitest"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://yah-ya.vercel.app/",
    "logoSrc": "https://yah-ya.vercel.app/brand/yahya-favicon.svg",
    "imageSrc": "/projects/yahya/cover.jpg",
    "galleryImages": [
      "/projects/yahya/experience.jpg",
      "/projects/yahya/landing.jpg"
    ],
    "contentMDX": {
      "en": "# yahya\n\nArabic-first, Egypt-focused cancer awareness and navigation platform.\n\n## Project snapshot\n\n- Status: showcase\n- Category: Web\n- Tech stack: Next.js, Vite, React, TypeScript, Tailwind, Capacitor, Vitest\n\n## Features\n\n- Project Structure\n- AI Agent Guide\n- Team Decisions\n- Known gaps: exact deployment pipeline, prod data-source verification, and cur test coverage details.\n\n## Progress\n\nClassified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.\n\n## Issues / troubles\n\n- No conventional test directory was detected.\n\n## Suggested next steps\n\n- Add reviewed screenshots and a fuller case study when visual evidence is available.",
      "ar": "# yahya\n\nArabic-first, Egypt-focused cancer awareness and navigation platform.\n\n## Project snapshot\n\n- Status: showcase\n- Category: Web\n- Tech stack: Next.js, Vite, React, TypeScript, Tailwind, Capacitor, Vitest\n\n## Features\n\n- Project Structure\n- AI Agent Guide\n- Team Decisions\n- Known gaps: exact deployment pipeline, prod data-source verification, and cur test coverage details.\n\n## Progress\n\nClassified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.\n\n## Issues / troubles\n\n- No conventional test directory was detected.\n\n## Suggested next steps\n\n- Add reviewed screenshots and a fuller case study when visual evidence is available."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Next.js",
      "Vite",
      "React",
      "TypeScript",
      "Tailwind",
      "Capacitor",
      "Vitest",
      "showcase"
    ],
    "status": "showcase",
    "features": [
      {
        "en": "Project Structure",
        "ar": "Project Structure"
      },
      {
        "en": "AI Agent Guide",
        "ar": "AI Agent Guide"
      },
      {
        "en": "Team Decisions",
        "ar": "Team Decisions"
      },
      {
        "en": "Known gaps: exact deployment pipeline, prod data-source verification, and cur test coverage details.",
        "ar": "Known gaps: exact deployment pipeline, prod data-source verification, and cur test coverage details."
      }
    ],
    "progress": {
      "en": "Classified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.",
      "ar": "Classified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence."
    },
    "issues": [
      {
        "en": "No conventional test directory was detected.",
        "ar": "No conventional test directory was detected."
      }
    ],
    "suggestions": [
      {
        "en": "Add reviewed screenshots and a fuller case study when visual evidence is available.",
        "ar": "Add reviewed screenshots and a fuller case study when visual evidence is available."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "github",
      "github": "https://github.com/Hany-R-Mahmoud/yahya-cancer-fellow"
    },
    "source": {
      "workspace": "workspace/yahya",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "health"
  },
  {
    "id": "apexyard-new-etamini",
    "slug": "new-etamini",
    "title": {
      "en": "Etamini",
      "ar": "Etamini"
    },
    "description": {
      "en": "An Arabic guide for mothers and young children, bringing newborn care, postpartum information, vaccines, and growth topics into one calm place.",
      "ar": "دليل عربي للأم والطفل يجمع معلومات حديثي الولادة والنفاس والتطعيمات والنمو في مكان هادئ وواضح."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript • Vite • Capacitor",
      "ar": "TanStack Start • React • TypeScript • Vite • Capacitor"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://etamini.vercel.app/",
    "logoSrc": "https://etamini.vercel.app/etamini-favicon.png",
    "imageSrc": "/projects/new-etamini/cover.jpg",
    "galleryImages": [
      "/projects/new-etamini/experience.jpg",
      "/projects/new-etamini/landing.jpg"
    ],
    "contentMDX": {
      "en": "# Etamini\n\nA project managed in the Dev Stage workspace.\n\n## Project snapshot\n\n- Status: showcase\n- Category: Web\n- Tech stack: Vite, React, TypeScript, Tailwind, Capacitor, Vitest\n\n## Features\n\n- Current feature inventory: Unknown / verify.\n\n## Progress\n\nClassified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.\n\n## Issues / troubles\n\n- No conventional test directory was detected.\n\n## Suggested next steps\n\n- Add reviewed screenshots and a fuller case study when visual evidence is available.",
      "ar": "# Etamini\n\nA project managed in the Dev Stage workspace.\n\n## Project snapshot\n\n- Status: showcase\n- Category: Web\n- Tech stack: Vite, React, TypeScript, Tailwind, Capacitor, Vitest\n\n## Features\n\n- Current feature inventory: Unknown / verify.\n\n## Progress\n\nClassified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.\n\n## Issues / troubles\n\n- No conventional test directory was detected.\n\n## Suggested next steps\n\n- Add reviewed screenshots and a fuller case study when visual evidence is available."
    },
    "isPublished": true,
    "featured": true,
    "tags": [
      "TanStack Start",
      "Vite",
      "React",
      "TypeScript",
      "Capacitor",
      "showcase"
    ],
    "status": "showcase",
    "features": [
      {
        "en": "Route-based React application with TanStack Start and TanStack Router.",
        "ar": "تطبيق React قائم على المسارات باستخدام TanStack Start وTanStack Router."
      },
      {
        "en": "Shared web and mobile delivery path through Capacitor packaging.",
        "ar": "مسار تسليم مشترك للويب والهاتف عبر حزم Capacitor."
      }
    ],
    "progress": {
      "en": "The showcase surface is live, while dependency resolution, lint, and production build work remain before a clean release baseline.",
      "ar": "واجهة المعرض متاحة، بينما لا تزال معالجة الاعتماديات وlint وبناء الإنتاج مطلوبة قبل خط أساس إصدار نظيف."
    },
    "issues": [
      {
        "en": "The production build is blocked by a missing @tanstack/query-core resolution; lint also reports a large existing formatting backlog.",
        "ar": "يتعطل بناء الإنتاج بسبب تعذر حل @tanstack/query-core؛ كما يحتوي lint على عدد كبير من أخطاء التنسيق الحالية."
      }
    ],
    "suggestions": [
      {
        "en": "Add reviewed screenshots and a fuller case study when visual evidence is available.",
        "ar": "Add reviewed screenshots and a fuller case study when visual evidence is available."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "github",
      "github": "https://github.com/Hany-R-Mahmoud/new-etamini"
    },
    "source": {
      "workspace": "workspace/new-etamini",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "health",
    "showcasePriority": 0
  },
  {
    "id": "apexyard-minarets_of_cairo",
    "slug": "minarets_of_cairo",
    "title": {
      "en": "Minaretes of Cairo",
      "ar": "Minaretes of Cairo"
    },
    "description": {
      "en": "A bilingual field guide to Cairo's Islamic heritage, with monuments, stories, walks, maps, and personal itinerary tools.",
      "ar": "دليل بالعربية والإنجليزية لتراث القاهرة الإسلامي، يجمع المعالم والحكايات ومسارات المشي والخرائط وأدوات تخطيط الزيارة."
    },
    "meta": {
      "en": "Vite • React • TypeScript • Tailwind • Vitest",
      "ar": "Vite • React • TypeScript • Tailwind • Vitest"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://minaretes.vercel.app/",
    "logoSrc": "https://minaretes.vercel.app/branding/minarets-logo.png",
    "imageSrc": "/projects/minarets_of_cairo/cover.jpg",
    "galleryImages": [
      "https://ik.imagekit.io/hrim/images/minaretes/minaretes2.png",
      "https://ik.imagekit.io/hrim/images/minaretes/minaretes3.png",
      "https://ik.imagekit.io/hrim/images/minaretes/minaretes4.png"
    ],
    "contentMDX": {
      "en": "# Minaretes of Cairo\n\nA bilingual field guide to Cairo's Islamic heritage, with monuments, stories, walks, maps, and personal itinerary tools.\n\n## Project snapshot\n\n- Status: showcase\n- Category: Web\n- Tech stack: Vite, React, TypeScript, Tailwind, Vitest\n\n## Features\n\n- Project structure\n- Local development\n- AI agent guide\n- Team decisions\n- ImageKit media workflow\n- Database notes\n- NotebookLM research enrichment workflow\n\n## Progress\n\nClassified as showcase-ready by Dev Stage; the repository now includes a source-grounded NotebookLM enrichment workflow and 38 generated public place records.\n\n## Issues / troubles\n\n- Vitest coverage is concentrated in server/heritage.test.ts; broader client and end-to-end coverage is Unknown / verify.\n\n## Suggested next steps\n\n- Add reviewed screenshots and a fuller case study when visual evidence is available.\n\n## Media review — October 2026\n\nThe live homepage failed to load during the October 2026 media review. The campaign cover uses a clearly labeled archived screenshot.",
      "ar": "# Minaretes of Cairo\n\nدليل بالعربية والإنجليزية لتراث القاهرة الإسلامي، يجمع المعالم والحكايات ومسارات المشي والخرائط وأدوات تخطيط الزيارة.\n\n## Project snapshot\n\n- Status: showcase\n- Category: Web\n- Tech stack: Vite, React, TypeScript, Tailwind, Vitest\n\n## Features\n\n- Project structure\n- Local development\n- AI agent guide\n- Team decisions\n- ImageKit media workflow\n- Database notes\n- NotebookLM research enrichment workflow\n\n## Progress\n\nClassified as showcase-ready by Dev Stage; the repository now includes a source-grounded NotebookLM enrichment workflow and 38 generated public place records.\n\n## Issues / troubles\n\n- Vitest coverage is concentrated in server/heritage.test.ts; broader client and end-to-end coverage is Unknown / verify.\n\n## Suggested next steps\n\n- Add reviewed screenshots and a fuller case study when visual evidence is available.\n\n## Media review — October 2026\n\nتعذر تحميل الصفحة الرئيسية أثناء مراجعة الصور في أكتوبر ٢٠٢٦. يستخدم الغلاف لقطة أرشيفية موضحة بوضوح."
    },
    "isPublished": true,
    "featured": true,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "Tailwind",
      "Vitest",
      "showcase"
    ],
    "status": "showcase",
    "features": [
      {
        "en": "Project structure",
        "ar": "Project structure"
      },
      {
        "en": "Local development",
        "ar": "Local development"
      },
      {
        "en": "AI agent guide",
        "ar": "AI agent guide"
      },
      {
        "en": "Team decisions",
        "ar": "Team decisions"
      },
      {
        "en": "ImageKit media workflow",
        "ar": "ImageKit media workflow"
      },
      {
        "en": "Database notes",
        "ar": "Database notes"
      },
      {
        "en": "NotebookLM research enrichment workflow",
        "ar": "NotebookLM research enrichment workflow"
      }
    ],
    "progress": {
      "en": "Classified as showcase-ready by Dev Stage; the repository now includes a source-grounded NotebookLM enrichment workflow and 38 generated public place records.",
      "ar": "Classified as showcase-ready by Dev Stage; the repository now includes a source-grounded NotebookLM enrichment workflow and 38 generated public place records."
    },
    "issues": [
      {
        "en": "Vitest coverage is concentrated in server/heritage.test.ts; broader client and end-to-end coverage is Unknown / verify.",
        "ar": "Vitest coverage is concentrated in server/heritage.test.ts; broader client and end-to-end coverage is Unknown / verify."
      },
      {
        "en": "The live homepage failed to load during the October 2026 media review. The campaign cover uses a clearly labeled archived screenshot.",
        "ar": "تعذر تحميل الصفحة الرئيسية أثناء مراجعة الصور في أكتوبر ٢٠٢٦. يستخدم الغلاف لقطة أرشيفية موضحة بوضوح."
      }
    ],
    "suggestions": [
      {
        "en": "Add reviewed screenshots and a fuller case study when visual evidence is available.",
        "ar": "Add reviewed screenshots and a fuller case study when visual evidence is available."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "github",
      "github": "https://github.com/Hany-R-Mahmoud/minarates-cairo"
    },
    "source": {
      "workspace": "workspace/minarets_of_cairo",
      "last_reviewed": "2026-07-30"
    },
    "primaryCategoryId": "community",
    "showcasePriority": 0
  },
  {
    "id": "apexyard-masar-ci",
    "slug": "masar-ci",
    "title": {
      "en": "masar-ci",
      "ar": "masar-ci"
    },
    "description": {
      "en": "A visual DevOps workbench for authoring GitHub Actions, Docker, and Kubernetes artifacts and reviewing Terraform plans.",
      "ar": "مساحة عمل مرئية لكتابة ملفات GitHub Actions وDocker وKubernetes ومراجعة خطط Terraform."
    },
    "meta": {
      "en": "SHOWCASE",
      "ar": "SHOWCASE"
    },
    "category": "Tools",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://masar-ci.vercel.app/",
    "logoSrc": "https://masar-ci.vercel.app/masar-ci.png",
    "imageSrc": "/projects/masar-ci/cover.jpg",
    "galleryImages": [
      "/projects/masar-ci/experience.jpg",
      "/projects/masar-ci/landing.jpg"
    ],
    "contentMDX": {
      "en": "# masar-ci\n\nA visual DevOps workbench for authoring GitHub Actions, Docker, and Kubernetes artifacts and reviewing Terraform plans.\n\n## Project snapshot\n\n- Status: showcase\n- Category: Tools\n- Tech stack: Not detected\n\n## Features\n\n- Current feature inventory: Unknown / verify.\n\n## Progress\n\nClassified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.\n\n## Issues / troubles\n\n- No application manifest was detected in the workspace.\n- No test command is declared in package.json.\n- No conventional test directory was detected.\n\n## Suggested next steps\n\n- Add a focused automated test command for the highest-risk behavior.\n- Add reviewed screenshots and a fuller case study when visual evidence is available.",
      "ar": "# masar-ci\n\nمساحة عمل مرئية لكتابة ملفات GitHub Actions وDocker وKubernetes ومراجعة خطط Terraform.\n\n## Project snapshot\n\n- Status: showcase\n- Category: Tools\n- Tech stack: Not detected\n\n## Features\n\n- Current feature inventory: Unknown / verify.\n\n## Progress\n\nClassified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.\n\n## Issues / troubles\n\n- No application manifest was detected in the workspace.\n- No test command is declared in package.json.\n- No conventional test directory was detected.\n\n## Suggested next steps\n\n- Add a focused automated test command for the highest-risk behavior.\n- Add reviewed screenshots and a fuller case study when visual evidence is available."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "showcase"
    ],
    "status": "showcase",
    "features": [
      {
        "en": "Current feature inventory: Unknown / verify.",
        "ar": "Current feature inventory: Unknown / verify."
      }
    ],
    "progress": {
      "en": "Classified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.",
      "ar": "Classified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence."
    },
    "issues": [
      {
        "en": "No application manifest was detected in the workspace.",
        "ar": "No application manifest was detected in the workspace."
      },
      {
        "en": "No test command is declared in package.json.",
        "ar": "No test command is declared in package.json."
      },
      {
        "en": "No conventional test directory was detected.",
        "ar": "No conventional test directory was detected."
      }
    ],
    "suggestions": [
      {
        "en": "Add a focused automated test command for the highest-risk behavior.",
        "ar": "Add a focused automated test command for the highest-risk behavior."
      },
      {
        "en": "Add reviewed screenshots and a fuller case study when visual evidence is available.",
        "ar": "Add reviewed screenshots and a fuller case study when visual evidence is available."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "github",
      "github": "https://github.com/Hany-R-Mahmoud/masar-ci"
    },
    "source": {
      "workspace": "workspace/masar-ci",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "developer"
  },
  {
    "id": "apexyard-mrkb",
    "slug": "mrkb",
    "title": {
      "en": "mrkb",
      "ar": "mrkb"
    },
    "description": {
      "en": "A cross-platform (iOS, Android, Web) repair and maintenance knowledge base app. Create step-by-step repair guides with parts, tools, photos, and safety notes. Track maintenance history for items you care for. Built with Expo + Fastify + PostgreSQL.",
      "ar": "A cross-platform (iOS, Android, Web) repair and maintenance knowledge base app. Create step-by-step repair guides with parts, tools, photos, and safety notes. Track maintenance history for items you care for. Built with Expo + Fastify + PostgreSQL."
    },
    "meta": {
      "en": "PROTOTYPE",
      "ar": "PROTOTYPE"
    },
    "category": "Tools",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20750%22%3E%3Crect%20width%3D%221200%22%20height%3D%22750%22%20fill%3D%22%231A1A1A%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2232%22%20width%3D%221136%22%20height%3D%22686%22%20fill%3D%22none%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22410%22%20fill%3D%22%23F4F2ED%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%22180%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%3EMR%3C%2Ftext%3E%3C%2Fsvg%3E",
    "galleryImages": [],
    "contentMDX": {
      "en": "# mrkb\n\nA cross-platform (iOS, Android, Web) repair and maintenance knowledge base app. Create step-by-step repair guides with parts, tools, photos, and safety notes. Track maintenance history for items you care for. Built with Expo + Fastify + PostgreSQL.\n\n## Project snapshot\n\n- Status: prototype\n- Category: Tools\n- Tech stack: Not detected\n\n## Features\n\n- Docker Desktop\n- Guide editor: Create and edit repair guides with reorderable steps, difficulty/safety/visibility levels\n- Search: Full-text search across guides with debounced input (250ms)\n- Favorites: Save guides for quick access (offline-capable with AsyncStorage)\n- Maintenance logs: Track work done on items with dates and costs\n- Markdown export: Share guides as Markdown files\n\n## Progress\n\nClassified as a prototype by Dev Stage; evidence and scope remain early-stage.\n\n## Issues / troubles\n\n- No application manifest was detected in the workspace.\n- No test command is declared in package.json.\n- No conventional test directory was detected.\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Add a focused automated test command for the highest-risk behavior.\n- Record the next milestone and known blockers in this portfolio document.",
      "ar": "# mrkb\n\nA cross-platform (iOS, Android, Web) repair and maintenance knowledge base app. Create step-by-step repair guides with parts, tools, photos, and safety notes. Track maintenance history for items you care for. Built with Expo + Fastify + PostgreSQL.\n\n## Project snapshot\n\n- Status: prototype\n- Category: Tools\n- Tech stack: Not detected\n\n## Features\n\n- Docker Desktop\n- Guide editor: Create and edit repair guides with reorderable steps, difficulty/safety/visibility levels\n- Search: Full-text search across guides with debounced input (250ms)\n- Favorites: Save guides for quick access (offline-capable with AsyncStorage)\n- Maintenance logs: Track work done on items with dates and costs\n- Markdown export: Share guides as Markdown files\n\n## Progress\n\nClassified as a prototype by Dev Stage; evidence and scope remain early-stage.\n\n## Issues / troubles\n\n- No application manifest was detected in the workspace.\n- No test command is declared in package.json.\n- No conventional test directory was detected.\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Add a focused automated test command for the highest-risk behavior.\n- Record the next milestone and known blockers in this portfolio document."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "prototype"
    ],
    "status": "prototype",
    "features": [
      {
        "en": "Docker Desktop",
        "ar": "Docker Desktop"
      },
      {
        "en": "Guide editor: Create and edit repair guides with reorderable steps, difficulty/safety/visibility levels",
        "ar": "Guide editor: Create and edit repair guides with reorderable steps, difficulty/safety/visibility levels"
      },
      {
        "en": "Search: Full-text search across guides with debounced input (250ms)",
        "ar": "Search: Full-text search across guides with debounced input (250ms)"
      },
      {
        "en": "Favorites: Save guides for quick access (offline-capable with AsyncStorage)",
        "ar": "Favorites: Save guides for quick access (offline-capable with AsyncStorage)"
      },
      {
        "en": "Maintenance logs: Track work done on items with dates and costs",
        "ar": "Maintenance logs: Track work done on items with dates and costs"
      },
      {
        "en": "Markdown export: Share guides as Markdown files",
        "ar": "Markdown export: Share guides as Markdown files"
      }
    ],
    "progress": {
      "en": "Classified as a prototype by Dev Stage; evidence and scope remain early-stage.",
      "ar": "Classified as a prototype by Dev Stage; evidence and scope remain early-stage."
    },
    "issues": [
      {
        "en": "No application manifest was detected in the workspace.",
        "ar": "No application manifest was detected in the workspace."
      },
      {
        "en": "No test command is declared in package.json.",
        "ar": "No test command is declared in package.json."
      },
      {
        "en": "No conventional test directory was detected.",
        "ar": "No conventional test directory was detected."
      },
      {
        "en": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.",
        "ar": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace."
      }
    ],
    "suggestions": [
      {
        "en": "Add a focused automated test command for the highest-risk behavior.",
        "ar": "Add a focused automated test command for the highest-risk behavior."
      },
      {
        "en": "Record the next milestone and known blockers in this portfolio document.",
        "ar": "Record the next milestone and known blockers in this portfolio document."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "parent-workspace"
    },
    "source": {
      "workspace": "workspace/mrkb",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "life"
  },
  {
    "id": "apexyard-notes-library",
    "slug": "notes-library",
    "title": {
      "en": "notes-library",
      "ar": "notes-library"
    },
    "description": {
      "en": "Organize books, articles, highlights, quotes, and personal notes into a searchable reading knowledge base.",
      "ar": "Organize books, articles, highlights, quotes, and personal notes into a searchable reading knowledge base."
    },
    "meta": {
      "en": "IN-PROGRESS",
      "ar": "IN-PROGRESS"
    },
    "category": "Tools",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20750%22%3E%3Crect%20width%3D%221200%22%20height%3D%22750%22%20fill%3D%22%231A1A1A%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2232%22%20width%3D%221136%22%20height%3D%22686%22%20fill%3D%22none%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22410%22%20fill%3D%22%23F4F2ED%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%22180%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%3ENL%3C%2Ftext%3E%3C%2Fsvg%3E",
    "galleryImages": [],
    "contentMDX": {
      "en": "# notes-library\n\nOrganize books, articles, highlights, quotes, and personal notes into a searchable reading knowledge base.\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Tools\n- Tech stack: Not detected\n\n## Features\n\n- Monorepo with npm workspaces (`packages/server`, `packages/app`)\n- Expo + React Native Web for cross-platform (iOS, Android, Web) from one codebase\n- Express + TypeScript backend — lightweight, portable, no paid services\n- Drizzle ORM for type-safe PostgreSQL queries and migrations\n- JWT + bcrypt for local authentication — no third-party auth dependency\n- Local-first with optional cloud sync (not yet implemented)\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- No conventional test directory was detected.\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document.",
      "ar": "# notes-library\n\nOrganize books, articles, highlights, quotes, and personal notes into a searchable reading knowledge base.\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Tools\n- Tech stack: Not detected\n\n## Features\n\n- Monorepo with npm workspaces (`packages/server`, `packages/app`)\n- Expo + React Native Web for cross-platform (iOS, Android, Web) from one codebase\n- Express + TypeScript backend — lightweight, portable, no paid services\n- Drizzle ORM for type-safe PostgreSQL queries and migrations\n- JWT + bcrypt for local authentication — no third-party auth dependency\n- Local-first with optional cloud sync (not yet implemented)\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- No conventional test directory was detected.\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [
      {
        "en": "Monorepo with npm workspaces (`packages/server`, `packages/app`)",
        "ar": "Monorepo with npm workspaces (`packages/server`, `packages/app`)"
      },
      {
        "en": "Expo + React Native Web for cross-platform (iOS, Android, Web) from one codebase",
        "ar": "Expo + React Native Web for cross-platform (iOS, Android, Web) from one codebase"
      },
      {
        "en": "Express + TypeScript backend — lightweight, portable, no paid services",
        "ar": "Express + TypeScript backend — lightweight, portable, no paid services"
      },
      {
        "en": "Drizzle ORM for type-safe PostgreSQL queries and migrations",
        "ar": "Drizzle ORM for type-safe PostgreSQL queries and migrations"
      },
      {
        "en": "JWT + bcrypt for local authentication — no third-party auth dependency",
        "ar": "JWT + bcrypt for local authentication — no third-party auth dependency"
      },
      {
        "en": "Local-first with optional cloud sync (not yet implemented)",
        "ar": "Local-first with optional cloud sync (not yet implemented)"
      }
    ],
    "progress": {
      "en": "Classified as in progress by Dev Stage; implementation and scope are still evolving.",
      "ar": "Classified as in progress by Dev Stage; implementation and scope are still evolving."
    },
    "issues": [
      {
        "en": "No conventional test directory was detected.",
        "ar": "No conventional test directory was detected."
      },
      {
        "en": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.",
        "ar": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace."
      }
    ],
    "suggestions": [
      {
        "en": "Record the next milestone and known blockers in this portfolio document.",
        "ar": "Record the next milestone and known blockers in this portfolio document."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "parent-workspace"
    },
    "source": {
      "workspace": "workspace/notes-library",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "learning"
  },
  {
    "id": "apexyard-js2next",
    "slug": "js2next",
    "title": {
      "en": "js2next",
      "ar": "js2next"
    },
    "description": {
      "en": "A Next.js learning platform for guided JavaScript and React curriculum, assessments, progress tracking, and review.",
      "ar": "منصة تعليمية مبنية بـ Next.js لمنهج JavaScript وReact الموجّه، والتقييمات، ومتابعة التقدم، والمراجعة."
    },
    "meta": {
      "en": "Next.js • React • TypeScript • Zustand • Tailwind",
      "ar": "Next.js • React • TypeScript • Zustand • Tailwind"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://js2next.vercel.app/",
    "logoSrc": "https://js2next.vercel.app/brand/js2next-icon.png",
    "imageSrc": "/projects/js2next/cover.jpg",
    "galleryImages": [
      "/projects/js2next/experience.jpg",
      "/projects/js2next/landing.jpg"
    ],
    "contentMDX": {
      "en": "# js2next\n\nA project managed in the Dev Stage workspace.\n\n## Project snapshot\n\n- Status: showcase\n- Category: Web\n- Tech stack: Next.js, Vite, React, TypeScript, Tailwind, Vitest\n\n## Features\n\n- 79 source-backed learning packets with three-level learner guidance and Egyptian Arabic notes.\n- 632 assessment questions with code-first practice coverage for coding and hybrid tracks.\n\n## Progress\n\nFull content rewrite applied across the packet source, Markdown previews, and shared question bank; production build passes.\n\n## Issues / troubles\n\n- 205 source claims remain pending human review; rewritten content remains draft and unpublished.\n\n## Suggested next steps\n\n- Add reviewed screenshots and a fuller case study when visual evidence is available.",
      "ar": "# js2next\n\nA project managed in the Dev Stage workspace.\n\n## Project snapshot\n\n- Status: showcase\n- Category: Web\n- Tech stack: Next.js, Vite, React, TypeScript, Tailwind, Vitest\n\n## Features\n\n- 79 حزمة تعليمية موثقة مع إرشاد لثلاثة مستويات وملاحظات بالعربي المصري.\n- 632 سؤال تقييم مع تغطية عملية تبدأ بالكود لمسارات البرمجة والمسارات الهجينة.\n\n## Progress\n\nتم تطبيق إعادة كتابة كاملة على مصادر الحزم ومعاينات Markdown وبنك الأسئلة؛ وبناء الإنتاج يمر بنجاح.\n\n## Issues / troubles\n\n- لا تزال 205 مطالبة مصدرية في انتظار المراجعة البشرية؛ والمحتوى المعاد كتابته مسودة وغير منشور.\n\n## Suggested next steps\n\n- Add reviewed screenshots and a fuller case study when visual evidence is available."
    },
    "isPublished": true,
    "featured": true,
    "tags": [
      "Next.js",
      "React",
      "TypeScript",
      "Zustand",
      "Tailwind",
      "showcase"
    ],
    "status": "showcase",
    "features": [
      {
        "en": "79 source-backed learning packets with three-level learner guidance and Egyptian Arabic notes.",
        "ar": "79 حزمة تعليمية موثقة مع إرشاد لثلاثة مستويات وملاحظات بالعربي المصري."
      },
      {
        "en": "632 assessment questions with code-first practice coverage for coding and hybrid tracks.",
        "ar": "632 سؤال تقييم مع تغطية عملية تبدأ بالكود لمسارات البرمجة والمسارات الهجينة."
      }
    ],
    "progress": {
      "en": "Full content rewrite applied across the packet source, Markdown previews, and shared question bank; production build passes.",
      "ar": "تم تطبيق إعادة كتابة كاملة على مصادر الحزم ومعاينات Markdown وبنك الأسئلة؛ وبناء الإنتاج يمر بنجاح."
    },
    "issues": [
      {
        "en": "205 source claims remain pending human review; rewritten content remains draft and unpublished.",
        "ar": "لا تزال 205 مطالبة مصدرية في انتظار المراجعة البشرية؛ والمحتوى المعاد كتابته مسودة وغير منشور."
      }
    ],
    "suggestions": [
      {
        "en": "Add reviewed screenshots and a fuller case study when visual evidence is available.",
        "ar": "Add reviewed screenshots and a fuller case study when visual evidence is available."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "github",
      "github": "https://github.com/Hany-R-Mahmoud/js2next"
    },
    "source": {
      "workspace": "workspace/js2next",
      "last_reviewed": "2026-07-30"
    },
    "primaryCategoryId": "learning",
    "showcasePriority": 0
  },
  {
    "id": "apexyard-galsat",
    "slug": "galsat",
    "title": {
      "en": "galsat",
      "ar": "galsat"
    },
    "description": {
      "en": "تطبيق إدارة الإنتاجية للمحترفين عن بُعد — Desk & Desk Space Booking for Remote Workers.",
      "ar": "تطبيق إدارة الإنتاجية للمحترفين عن بُعد — Desk & Desk Space Booking for Remote Workers."
    },
    "meta": {
      "en": "Next.js • Vite • React • TypeScript • Tailwind • Vitest",
      "ar": "Next.js • Vite • React • TypeScript • Tailwind • Vitest"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20750%22%3E%3Crect%20width%3D%221200%22%20height%3D%22750%22%20fill%3D%22%231A1A1A%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2232%22%20width%3D%221136%22%20height%3D%22686%22%20fill%3D%22none%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22410%22%20fill%3D%22%23F4F2ED%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%22180%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%3EGA%3C%2Ftext%3E%3C%2Fsvg%3E",
    "galleryImages": [],
    "contentMDX": {
      "en": "# galsat\n\nتطبيق إدارة الإنتاجية للمحترفين عن بُعد — Desk & Desk Space Booking for Remote Workers.\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Web\n- Tech stack: Next.js, Vite, React, TypeScript, Tailwind, Vitest\n\n## Features\n\n- Dashboard — Real-time summary cards, quick action buttons, and recent records overview\n- Record Management (CRUD) — Create, read, update, archive, restore, and soft-delete productivity entries\n- RTL & Typography — Native Right-To-Left layout with the Almarai font family\n- Search & Filter — Debounced search, category filter, date range, and status filter\n- Data Export — Export active records as JSON, CSV, or Markdown (Obsidian-compatible)\n- n8n Webhook Sync — Send structured JSON payloads to user-configured n8n endpoints\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- No conventional test directory was detected.\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document.",
      "ar": "# galsat\n\nتطبيق إدارة الإنتاجية للمحترفين عن بُعد — Desk & Desk Space Booking for Remote Workers.\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Web\n- Tech stack: Next.js, Vite, React, TypeScript, Tailwind, Vitest\n\n## Features\n\n- Dashboard — Real-time summary cards, quick action buttons, and recent records overview\n- Record Management (CRUD) — Create, read, update, archive, restore, and soft-delete productivity entries\n- RTL & Typography — Native Right-To-Left layout with the Almarai font family\n- Search & Filter — Debounced search, category filter, date range, and status filter\n- Data Export — Export active records as JSON, CSV, or Markdown (Obsidian-compatible)\n- n8n Webhook Sync — Send structured JSON payloads to user-configured n8n endpoints\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- No conventional test directory was detected.\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Next.js",
      "Vite",
      "React",
      "TypeScript",
      "Tailwind",
      "Vitest",
      "in-progress"
    ],
    "status": "in-progress",
    "features": [
      {
        "en": "Dashboard — Real-time summary cards, quick action buttons, and recent records overview",
        "ar": "Dashboard — Real-time summary cards, quick action buttons, and recent records overview"
      },
      {
        "en": "Record Management (CRUD) — Create, read, update, archive, restore, and soft-delete productivity entries",
        "ar": "Record Management (CRUD) — Create, read, update, archive, restore, and soft-delete productivity entries"
      },
      {
        "en": "RTL & Typography — Native Right-To-Left layout with the Almarai font family",
        "ar": "RTL & Typography — Native Right-To-Left layout with the Almarai font family"
      },
      {
        "en": "Search & Filter — Debounced search, category filter, date range, and status filter",
        "ar": "Search & Filter — Debounced search, category filter, date range, and status filter"
      },
      {
        "en": "Data Export — Export active records as JSON, CSV, or Markdown (Obsidian-compatible)",
        "ar": "Data Export — Export active records as JSON, CSV, or Markdown (Obsidian-compatible)"
      },
      {
        "en": "n8n Webhook Sync — Send structured JSON payloads to user-configured n8n endpoints",
        "ar": "n8n Webhook Sync — Send structured JSON payloads to user-configured n8n endpoints"
      }
    ],
    "progress": {
      "en": "Classified as in progress by Dev Stage; implementation and scope are still evolving.",
      "ar": "Classified as in progress by Dev Stage; implementation and scope are still evolving."
    },
    "issues": [
      {
        "en": "No conventional test directory was detected.",
        "ar": "No conventional test directory was detected."
      },
      {
        "en": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.",
        "ar": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace."
      }
    ],
    "suggestions": [
      {
        "en": "Record the next milestone and known blockers in this portfolio document.",
        "ar": "Record the next milestone and known blockers in this portfolio document."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "parent-workspace"
    },
    "source": {
      "workspace": "workspace/galsat",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "business"
  },
  {
    "id": "apexyard-qessati",
    "slug": "qessati",
    "title": {
      "en": "qessati",
      "ar": "qessati"
    },
    "description": {
      "en": "> Egyptian Arabic-first, fully offline, local-first Markdown daily journal. Sync to your own Obsidian vault through n8n.",
      "ar": "> Egyptian Arabic-first, fully offline, local-first Markdown daily journal. Sync to your own Obsidian vault through n8n."
    },
    "meta": {
      "en": "Expo • React Native • React • TypeScript",
      "ar": "Expo • React Native • React • TypeScript"
    },
    "category": "Mobile",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20750%22%3E%3Crect%20width%3D%221200%22%20height%3D%22750%22%20fill%3D%22%231A1A1A%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2232%22%20width%3D%221136%22%20height%3D%22686%22%20fill%3D%22none%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22410%22%20fill%3D%22%23F4F2ED%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%22180%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%3EQE%3C%2Ftext%3E%3C%2Fsvg%3E",
    "galleryImages": [],
    "contentMDX": {
      "en": "# qessati\n\n> Egyptian Arabic-first, fully offline, local-first Markdown daily journal. Sync to your own Obsidian vault through n8n.\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Mobile\n- Tech stack: Expo, React Native, React, TypeScript\n\n## Features\n\n- Almarai font files (Google Fonts, OFL) are bundled at `assets/fonts/`.\n- A development build is acceptable for native features; the brief does not require a release-grade `eas build`.\n- iOS + Android are both targets; web runs but is not the primary focus.\n- The user supplies their own n8n endpoint; the app does not provide one.\n- Light theme is the default; dark is offered as a user setting.\n- PRODUCT.md — durable product truth\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document.",
      "ar": "# qessati\n\n> Egyptian Arabic-first, fully offline, local-first Markdown daily journal. Sync to your own Obsidian vault through n8n.\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Mobile\n- Tech stack: Expo, React Native, React, TypeScript\n\n## Features\n\n- Almarai font files (Google Fonts, OFL) are bundled at `assets/fonts/`.\n- A development build is acceptable for native features; the brief does not require a release-grade `eas build`.\n- iOS + Android are both targets; web runs but is not the primary focus.\n- The user supplies their own n8n endpoint; the app does not provide one.\n- Light theme is the default; dark is offered as a user setting.\n- PRODUCT.md — durable product truth\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Expo",
      "React Native",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "features": [
      {
        "en": "Almarai font files (Google Fonts, OFL) are bundled at `assets/fonts/`.",
        "ar": "Almarai font files (Google Fonts, OFL) are bundled at `assets/fonts/`."
      },
      {
        "en": "A development build is acceptable for native features; the brief does not require a release-grade `eas build`.",
        "ar": "A development build is acceptable for native features; the brief does not require a release-grade `eas build`."
      },
      {
        "en": "iOS + Android are both targets; web runs but is not the primary focus.",
        "ar": "iOS + Android are both targets; web runs but is not the primary focus."
      },
      {
        "en": "The user supplies their own n8n endpoint; the app does not provide one.",
        "ar": "The user supplies their own n8n endpoint; the app does not provide one."
      },
      {
        "en": "Light theme is the default; dark is offered as a user setting.",
        "ar": "Light theme is the default; dark is offered as a user setting."
      },
      {
        "en": "PRODUCT.md — durable product truth",
        "ar": "PRODUCT.md — durable product truth"
      }
    ],
    "progress": {
      "en": "Classified as in progress by Dev Stage; implementation and scope are still evolving.",
      "ar": "Classified as in progress by Dev Stage; implementation and scope are still evolving."
    },
    "issues": [
      {
        "en": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.",
        "ar": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace."
      }
    ],
    "suggestions": [
      {
        "en": "Record the next milestone and known blockers in this portfolio document.",
        "ar": "Record the next milestone and known blockers in this portfolio document."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "parent-workspace"
    },
    "source": {
      "workspace": "workspace/qessati",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "productivity"
  },
  {
    "id": "apexyard-branch-scope",
    "slug": "branch-scope",
    "title": {
      "en": "branch-scope",
      "ar": "branch-scope"
    },
    "description": {
      "en": "Local-first, responsive web app: Feature Branch Change Impact Atlas",
      "ar": "Local-first, responsive web app: Feature Branch Change Impact Atlas"
    },
    "meta": {
      "en": "Vite • React • TypeScript • Vitest",
      "ar": "Vite • React • TypeScript • Vitest"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20750%22%3E%3Crect%20width%3D%221200%22%20height%3D%22750%22%20fill%3D%22%231A1A1A%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2232%22%20width%3D%221136%22%20height%3D%22686%22%20fill%3D%22none%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22410%22%20fill%3D%22%23F4F2ED%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%22180%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%3EBS%3C%2Ftext%3E%3C%2Fsvg%3E",
    "galleryImages": [],
    "contentMDX": {
      "en": "# branch-scope\n\nLocal-first, responsive web app: Feature Branch Change Impact Atlas\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Web\n- Tech stack: Vite, React, TypeScript, Vitest\n\n## Features\n\n- which routes, components, tests, styles, flags, and\n- a dependency + route impact graph with a hierarchical text alternative;\n- an editable evidence-based risk rubric (every score shows its formula,\n- a scoped review checklist you can use to record decisions and export.\n- Source code, diffs, logs, and imported files stay in your browser.\n- There is no account, no cloud sync, no AI call, no telemetry.\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- No GitHub remote is configured; updates remain local.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document.",
      "ar": "# branch-scope\n\nLocal-first, responsive web app: Feature Branch Change Impact Atlas\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Web\n- Tech stack: Vite, React, TypeScript, Vitest\n\n## Features\n\n- which routes, components, tests, styles, flags, and\n- a dependency + route impact graph with a hierarchical text alternative;\n- an editable evidence-based risk rubric (every score shows its formula,\n- a scoped review checklist you can use to record decisions and export.\n- Source code, diffs, logs, and imported files stay in your browser.\n- There is no account, no cloud sync, no AI call, no telemetry.\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- No GitHub remote is configured; updates remain local.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "Vitest",
      "in-progress"
    ],
    "status": "in-progress",
    "features": [
      {
        "en": "which routes, components, tests, styles, flags, and",
        "ar": "which routes, components, tests, styles, flags, and"
      },
      {
        "en": "a dependency + route impact graph with a hierarchical text alternative;",
        "ar": "a dependency + route impact graph with a hierarchical text alternative;"
      },
      {
        "en": "an editable evidence-based risk rubric (every score shows its formula,",
        "ar": "an editable evidence-based risk rubric (every score shows its formula,"
      },
      {
        "en": "a scoped review checklist you can use to record decisions and export.",
        "ar": "a scoped review checklist you can use to record decisions and export."
      },
      {
        "en": "Source code, diffs, logs, and imported files stay in your browser.",
        "ar": "Source code, diffs, logs, and imported files stay in your browser."
      },
      {
        "en": "There is no account, no cloud sync, no AI call, no telemetry.",
        "ar": "There is no account, no cloud sync, no AI call, no telemetry."
      }
    ],
    "progress": {
      "en": "Classified as in progress by Dev Stage; implementation and scope are still evolving.",
      "ar": "Classified as in progress by Dev Stage; implementation and scope are still evolving."
    },
    "issues": [
      {
        "en": "No GitHub remote is configured; updates remain local.",
        "ar": "No GitHub remote is configured; updates remain local."
      }
    ],
    "suggestions": [
      {
        "en": "Record the next milestone and known blockers in this portfolio document.",
        "ar": "Record the next milestone and known blockers in this portfolio document."
      }
    ],
    "repository": {
      "branch": "master",
      "sync": "local-only"
    },
    "source": {
      "workspace": "workspace/branch-scope",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "developer"
  },
  {
    "id": "apexyard-loop-engineer",
    "slug": "loop-engineer",
    "title": {
      "en": "loop-engineer",
      "ar": "loop-engineer"
    },
    "description": {
      "en": "A project managed in the Dev Stage workspace.",
      "ar": "A project managed in the Dev Stage workspace."
    },
    "meta": {
      "en": "IN-PROGRESS",
      "ar": "IN-PROGRESS"
    },
    "category": "Tools",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20750%22%3E%3Crect%20width%3D%221200%22%20height%3D%22750%22%20fill%3D%22%231A1A1A%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2232%22%20width%3D%221136%22%20height%3D%22686%22%20fill%3D%22none%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22410%22%20fill%3D%22%23F4F2ED%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%22180%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%3ELE%3C%2Ftext%3E%3C%2Fsvg%3E",
    "galleryImages": [],
    "contentMDX": {
      "en": "# loop-engineer\n\nA project managed in the Dev Stage workspace.\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Tools\n- Tech stack: Not detected\n\n## Features\n\n- Current feature inventory: Unknown / verify.\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- No application manifest was detected in the workspace.\n- No test command is declared in package.json.\n- No conventional test directory was detected.\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Add a focused automated test command for the highest-risk behavior.\n- Record the next milestone and known blockers in this portfolio document.",
      "ar": "# loop-engineer\n\nA project managed in the Dev Stage workspace.\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Tools\n- Tech stack: Not detected\n\n## Features\n\n- Current feature inventory: Unknown / verify.\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- No application manifest was detected in the workspace.\n- No test command is declared in package.json.\n- No conventional test directory was detected.\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Add a focused automated test command for the highest-risk behavior.\n- Record the next milestone and known blockers in this portfolio document."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [
      {
        "en": "Current feature inventory: Unknown / verify.",
        "ar": "Current feature inventory: Unknown / verify."
      }
    ],
    "progress": {
      "en": "Classified as in progress by Dev Stage; implementation and scope are still evolving.",
      "ar": "Classified as in progress by Dev Stage; implementation and scope are still evolving."
    },
    "issues": [
      {
        "en": "No application manifest was detected in the workspace.",
        "ar": "No application manifest was detected in the workspace."
      },
      {
        "en": "No test command is declared in package.json.",
        "ar": "No test command is declared in package.json."
      },
      {
        "en": "No conventional test directory was detected.",
        "ar": "No conventional test directory was detected."
      },
      {
        "en": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.",
        "ar": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace."
      }
    ],
    "suggestions": [
      {
        "en": "Add a focused automated test command for the highest-risk behavior.",
        "ar": "Add a focused automated test command for the highest-risk behavior."
      },
      {
        "en": "Record the next milestone and known blockers in this portfolio document.",
        "ar": "Record the next milestone and known blockers in this portfolio document."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "parent-workspace"
    },
    "source": {
      "workspace": "workspace/loop-engineer",
      "last_reviewed": "2026-07-29"
    },
    "portfolioVisibility": "unlisted"
  },
  {
    "id": "apexyard-linkedin-project",
    "slug": "linkedin-project",
    "title": {
      "en": "linkedin-project",
      "ar": "linkedin-project"
    },
    "description": {
      "en": "Bootstrap repository for a repo-owned, semi-automated LinkedIn content workflow.",
      "ar": "Bootstrap repository for a repo-owned, semi-automated LinkedIn content workflow."
    },
    "meta": {
      "en": "Vite • TypeScript • Vitest",
      "ar": "Vite • TypeScript • Vitest"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20750%22%3E%3Crect%20width%3D%221200%22%20height%3D%22750%22%20fill%3D%22%231A1A1A%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2232%22%20width%3D%221136%22%20height%3D%22686%22%20fill%3D%22none%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22410%22%20fill%3D%22%23F4F2ED%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%22180%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%3ELP%3C%2Ftext%3E%3C%2Fsvg%3E",
    "galleryImages": [],
    "contentMDX": {
      "en": "# linkedin-project\n\nBootstrap repository for a repo-owned, semi-automated LinkedIn content workflow.\n\n## Project snapshot\n\n- Status: prototype\n- Category: Web\n- Tech stack: Vite, TypeScript, Vitest\n\n## Features\n\n- TypeScript CLI bootstrap\n- config-driven source registry\n- file-based project storage\n- seed history and manual-note paths\n- live Phase 2 source collection for GitHub Atom, RSS, and manual notes\n- `pnpm collect` now fetches live source entries and writes normalized candidates plus raw source snapshots under `data/candidates/`.\n\n## Progress\n\nClassified as a prototype by Dev Stage; evidence and scope remain early-stage.\n\n## Issues / troubles\n\n- Unknown / verify — no issue inventory was found in the current repository sources.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document.",
      "ar": "# linkedin-project\n\nBootstrap repository for a repo-owned, semi-automated LinkedIn content workflow.\n\n## Project snapshot\n\n- Status: prototype\n- Category: Web\n- Tech stack: Vite, TypeScript, Vitest\n\n## Features\n\n- TypeScript CLI bootstrap\n- config-driven source registry\n- file-based project storage\n- seed history and manual-note paths\n- live Phase 2 source collection for GitHub Atom, RSS, and manual notes\n- `pnpm collect` now fetches live source entries and writes normalized candidates plus raw source snapshots under `data/candidates/`.\n\n## Progress\n\nClassified as a prototype by Dev Stage; evidence and scope remain early-stage.\n\n## Issues / troubles\n\n- Unknown / verify — no issue inventory was found in the current repository sources.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "TypeScript",
      "Vitest",
      "prototype"
    ],
    "status": "prototype",
    "features": [
      {
        "en": "TypeScript CLI bootstrap",
        "ar": "TypeScript CLI bootstrap"
      },
      {
        "en": "config-driven source registry",
        "ar": "config-driven source registry"
      },
      {
        "en": "file-based project storage",
        "ar": "file-based project storage"
      },
      {
        "en": "seed history and manual-note paths",
        "ar": "seed history and manual-note paths"
      },
      {
        "en": "live Phase 2 source collection for GitHub Atom, RSS, and manual notes",
        "ar": "live Phase 2 source collection for GitHub Atom, RSS, and manual notes"
      },
      {
        "en": "`pnpm collect` now fetches live source entries and writes normalized candidates plus raw source snapshots under `data/candidates/`.",
        "ar": "`pnpm collect` now fetches live source entries and writes normalized candidates plus raw source snapshots under `data/candidates/`."
      }
    ],
    "progress": {
      "en": "Classified as a prototype by Dev Stage; evidence and scope remain early-stage.",
      "ar": "Classified as a prototype by Dev Stage; evidence and scope remain early-stage."
    },
    "issues": [
      {
        "en": "Unknown / verify — no issue inventory was found in the current repository sources.",
        "ar": "Unknown / verify — no issue inventory was found in the current repository sources."
      }
    ],
    "suggestions": [
      {
        "en": "Record the next milestone and known blockers in this portfolio document.",
        "ar": "Record the next milestone and known blockers in this portfolio document."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "github",
      "github": "https://github.com/Hany-R-Mahmoud/linkedin-project"
    },
    "source": {
      "workspace": "workspace/linkedin-project",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "creative"
  },
  {
    "id": "apexyard-focussessionflow",
    "slug": "focussessionflow",
    "title": {
      "en": "Focus Flow",
      "ar": "Focus Flow"
    },
    "description": {
      "en": "An offline-first focus session planner for students, freelancers, and knowledge workers. Plan focused work sessions, track your time, capture distractions, and review patterns—all locally, without requiring an account or internet connection. Coordinate focus sessions with others ",
      "ar": "An offline-first focus session planner for students, freelancers, and knowledge workers. Plan focused work sessions, track your time, capture distractions, and review patterns—all locally, without requiring an account or internet connection. Coordinate focus sessions with others "
    },
    "meta": {
      "en": "Next.js • Vite • React • TypeScript • Supabase • Tailwind • Vitest",
      "ar": "Next.js • Vite • React • TypeScript • Supabase • Tailwind • Vitest"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://focus-session-flow.vercel.app/",
    "logoSrc": "https://focus-session-flow.vercel.app/brand/focus-flow-mark.png",
    "imageSrc": "/projects/focussessionflow/cover.jpg",
    "galleryImages": [
      "/projects/focussessionflow/experience.jpg",
      "/projects/focussessionflow/landing.jpg"
    ],
    "contentMDX": {
      "en": "# Focus Flow\n\nAn offline-first focus session planner for students, freelancers, and knowledge workers. Plan focused work sessions, track your time, capture distractions, and review patterns—all locally, without requiring an account or internet connection. Coordinate focus sessions with others \n\n## Project snapshot\n\n- Status: showcase\n- Category: Web\n- Tech stack: Next.js, Vite, React, TypeScript, Supabase, Tailwind, Vitest\n\n## Features\n\n- Session Templates: Create reusable focus session templates (e.g., \"Deep Work 90min\", \"Quick Focus 25min\")\n- Active Timer: Start sessions with a countdown timer, pause/resume, and track elapsed time\n- Distraction Capture: Log distractions during sessions (phone, email, social media, thoughts, other)\n- Task Intention & Outcome: Record what you're focusing on and what you accomplished\n- Session History: View all completed sessions with details, outcomes, and distraction counts\n- Daily Review: Reflect on your focus day with session stats and personal notes\n\n## Progress\n\nClassified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.\n\n## Issues / troubles\n\n- Unknown / verify — no issue inventory was found in the current repository sources.\n\n## Suggested next steps\n\n- Add reviewed screenshots and a fuller case study when visual evidence is available.",
      "ar": "# Focus Flow\n\nAn offline-first focus session planner for students, freelancers, and knowledge workers. Plan focused work sessions, track your time, capture distractions, and review patterns—all locally, without requiring an account or internet connection. Coordinate focus sessions with others \n\n## Project snapshot\n\n- Status: showcase\n- Category: Web\n- Tech stack: Next.js, Vite, React, TypeScript, Supabase, Tailwind, Vitest\n\n## Features\n\n- Session Templates: Create reusable focus session templates (e.g., \"Deep Work 90min\", \"Quick Focus 25min\")\n- Active Timer: Start sessions with a countdown timer, pause/resume, and track elapsed time\n- Distraction Capture: Log distractions during sessions (phone, email, social media, thoughts, other)\n- Task Intention & Outcome: Record what you're focusing on and what you accomplished\n- Session History: View all completed sessions with details, outcomes, and distraction counts\n- Daily Review: Reflect on your focus day with session stats and personal notes\n\n## Progress\n\nClassified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.\n\n## Issues / troubles\n\n- Unknown / verify — no issue inventory was found in the current repository sources.\n\n## Suggested next steps\n\n- Add reviewed screenshots and a fuller case study when visual evidence is available."
    },
    "isPublished": true,
    "featured": true,
    "tags": [
      "Next.js",
      "Vite",
      "React",
      "TypeScript",
      "Supabase",
      "Tailwind",
      "Vitest",
      "showcase"
    ],
    "status": "showcase",
    "features": [
      {
        "en": "Session Templates: Create reusable focus session templates (e.g., \"Deep Work 90min\", \"Quick Focus 25min\")",
        "ar": "Session Templates: Create reusable focus session templates (e.g., \"Deep Work 90min\", \"Quick Focus 25min\")"
      },
      {
        "en": "Active Timer: Start sessions with a countdown timer, pause/resume, and track elapsed time",
        "ar": "Active Timer: Start sessions with a countdown timer, pause/resume, and track elapsed time"
      },
      {
        "en": "Distraction Capture: Log distractions during sessions (phone, email, social media, thoughts, other)",
        "ar": "Distraction Capture: Log distractions during sessions (phone, email, social media, thoughts, other)"
      },
      {
        "en": "Task Intention & Outcome: Record what you're focusing on and what you accomplished",
        "ar": "Task Intention & Outcome: Record what you're focusing on and what you accomplished"
      },
      {
        "en": "Session History: View all completed sessions with details, outcomes, and distraction counts",
        "ar": "Session History: View all completed sessions with details, outcomes, and distraction counts"
      },
      {
        "en": "Daily Review: Reflect on your focus day with session stats and personal notes",
        "ar": "Daily Review: Reflect on your focus day with session stats and personal notes"
      }
    ],
    "progress": {
      "en": "Classified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.",
      "ar": "Classified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence."
    },
    "issues": [
      {
        "en": "Unknown / verify — no issue inventory was found in the current repository sources.",
        "ar": "Unknown / verify — no issue inventory was found in the current repository sources."
      }
    ],
    "suggestions": [
      {
        "en": "Add reviewed screenshots and a fuller case study when visual evidence is available.",
        "ar": "Add reviewed screenshots and a fuller case study when visual evidence is available."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "github",
      "github": "https://github.com/Hany-R-Mahmoud/focus-flow"
    },
    "source": {
      "workspace": "workspace/focussessionflow",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "productivity",
    "showcasePriority": 0
  },
  {
    "id": "apexyard-sub-tracker",
    "slug": "sub-tracker",
    "title": {
      "en": "sub-tracker",
      "ar": "sub-tracker"
    },
    "description": {
      "en": "> See every renewal before it hits. Track subscriptions, trials, price > changes, and cancellation notes — locally on your device. Your data > stays yours.",
      "ar": "> See every renewal before it hits. Track subscriptions, trials, price > changes, and cancellation notes — locally on your device. Your data > stays yours."
    },
    "meta": {
      "en": "Expo • React Native • React",
      "ar": "Expo • React Native • React"
    },
    "category": "Mobile",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20750%22%3E%3Crect%20width%3D%221200%22%20height%3D%22750%22%20fill%3D%22%231A1A1A%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2232%22%20width%3D%221136%22%20height%3D%22686%22%20fill%3D%22none%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22410%22%20fill%3D%22%23F4F2ED%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%22180%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%3EST%3C%2Ftext%3E%3C%2Fsvg%3E",
    "galleryImages": [],
    "contentMDX": {
      "en": "# sub-tracker\n\n> See every renewal before it hits. Track subscriptions, trials, price > changes, and cancellation notes — locally on your device. Your data > stays yours.\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Mobile\n- Tech stack: Expo, React Native, React\n\n## Features\n\n- Onboarding — first-run choice of sample data or empty start.\n- Dashboard — estimated monthly/quarterly/yearly totals, next\n- Subscriptions list — debounced search, status and category\n- Subscription detail — header, next renewal, price history,\n- Add/Edit form — zod-validated, duplicate-submit guard,\n- Renewal schedule — upcoming and overdue events grouped by month.\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document.",
      "ar": "# sub-tracker\n\n> See every renewal before it hits. Track subscriptions, trials, price > changes, and cancellation notes — locally on your device. Your data > stays yours.\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Mobile\n- Tech stack: Expo, React Native, React\n\n## Features\n\n- Onboarding — first-run choice of sample data or empty start.\n- Dashboard — estimated monthly/quarterly/yearly totals, next\n- Subscriptions list — debounced search, status and category\n- Subscription detail — header, next renewal, price history,\n- Add/Edit form — zod-validated, duplicate-submit guard,\n- Renewal schedule — upcoming and overdue events grouped by month.\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Expo",
      "React Native",
      "React",
      "in-progress"
    ],
    "status": "in-progress",
    "features": [
      {
        "en": "Onboarding — first-run choice of sample data or empty start.",
        "ar": "Onboarding — first-run choice of sample data or empty start."
      },
      {
        "en": "Dashboard — estimated monthly/quarterly/yearly totals, next",
        "ar": "Dashboard — estimated monthly/quarterly/yearly totals, next"
      },
      {
        "en": "Subscriptions list — debounced search, status and category",
        "ar": "Subscriptions list — debounced search, status and category"
      },
      {
        "en": "Subscription detail — header, next renewal, price history,",
        "ar": "Subscription detail — header, next renewal, price history,"
      },
      {
        "en": "Add/Edit form — zod-validated, duplicate-submit guard,",
        "ar": "Add/Edit form — zod-validated, duplicate-submit guard,"
      },
      {
        "en": "Renewal schedule — upcoming and overdue events grouped by month.",
        "ar": "Renewal schedule — upcoming and overdue events grouped by month."
      }
    ],
    "progress": {
      "en": "Classified as in progress by Dev Stage; implementation and scope are still evolving.",
      "ar": "Classified as in progress by Dev Stage; implementation and scope are still evolving."
    },
    "issues": [
      {
        "en": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.",
        "ar": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace."
      }
    ],
    "suggestions": [
      {
        "en": "Record the next milestone and known blockers in this portfolio document.",
        "ar": "Record the next milestone and known blockers in this portfolio document."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "parent-workspace"
    },
    "source": {
      "workspace": "workspace/sub-tracker",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "finance"
  },
  {
    "id": "apexyard-rihla",
    "slug": "rihla",
    "title": {
      "en": "rihla",
      "ar": "rihla"
    },
    "description": {
      "en": "A project managed in the Dev Stage workspace.",
      "ar": "A project managed in the Dev Stage workspace."
    },
    "meta": {
      "en": "IN-PROGRESS",
      "ar": "IN-PROGRESS"
    },
    "category": "Tools",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20750%22%3E%3Crect%20width%3D%221200%22%20height%3D%22750%22%20fill%3D%22%231A1A1A%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2232%22%20width%3D%221136%22%20height%3D%22686%22%20fill%3D%22none%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22410%22%20fill%3D%22%23F4F2ED%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%22180%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%3ERI%3C%2Ftext%3E%3C%2Fsvg%3E",
    "galleryImages": [],
    "contentMDX": {
      "en": "# rihla\n\nA project managed in the Dev Stage workspace.\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Tools\n- Tech stack: Not detected\n\n## Features\n\n- Current feature inventory: Unknown / verify.\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- No application manifest was detected in the workspace.\n- No test command is declared in package.json.\n- No conventional test directory was detected.\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Add a focused automated test command for the highest-risk behavior.\n- Record the next milestone and known blockers in this portfolio document.",
      "ar": "# rihla\n\nA project managed in the Dev Stage workspace.\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Tools\n- Tech stack: Not detected\n\n## Features\n\n- Current feature inventory: Unknown / verify.\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- No application manifest was detected in the workspace.\n- No test command is declared in package.json.\n- No conventional test directory was detected.\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Add a focused automated test command for the highest-risk behavior.\n- Record the next milestone and known blockers in this portfolio document."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [
      {
        "en": "Current feature inventory: Unknown / verify.",
        "ar": "Current feature inventory: Unknown / verify."
      }
    ],
    "progress": {
      "en": "Classified as in progress by Dev Stage; implementation and scope are still evolving.",
      "ar": "Classified as in progress by Dev Stage; implementation and scope are still evolving."
    },
    "issues": [
      {
        "en": "No application manifest was detected in the workspace.",
        "ar": "No application manifest was detected in the workspace."
      },
      {
        "en": "No test command is declared in package.json.",
        "ar": "No test command is declared in package.json."
      },
      {
        "en": "No conventional test directory was detected.",
        "ar": "No conventional test directory was detected."
      },
      {
        "en": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.",
        "ar": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace."
      }
    ],
    "suggestions": [
      {
        "en": "Add a focused automated test command for the highest-risk behavior.",
        "ar": "Add a focused automated test command for the highest-risk behavior."
      },
      {
        "en": "Record the next milestone and known blockers in this portfolio document.",
        "ar": "Record the next milestone and known blockers in this portfolio document."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "parent-workspace"
    },
    "source": {
      "workspace": "workspace/rihla",
      "last_reviewed": "2026-07-29"
    },
    "portfolioVisibility": "unlisted"
  },
  {
    "id": "apexyard-hikayat",
    "slug": "hikayat",
    "title": {
      "en": "hikayat",
      "ar": "hikayat"
    },
    "description": {
      "en": "Hikayat is an Arabic-first (Egyptian Arabic) web application for recording, managing, searching, and archiving oral histories and folk tales. It replaces fragmented WhatsApp groups, spreadsheets, and paper notes used by Egypt's culture sector.",
      "ar": "Hikayat is an Arabic-first (Egyptian Arabic) web application for recording, managing, searching, and archiving oral histories and folk tales. It replaces fragmented WhatsApp groups, spreadsheets, and paper notes used by Egypt's culture sector."
    },
    "meta": {
      "en": "Next.js • Vite • React • TypeScript • Tailwind • Vitest",
      "ar": "Next.js • Vite • React • TypeScript • Tailwind • Vitest"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20750%22%3E%3Crect%20width%3D%221200%22%20height%3D%22750%22%20fill%3D%22%231A1A1A%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2232%22%20width%3D%221136%22%20height%3D%22686%22%20fill%3D%22none%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22410%22%20fill%3D%22%23F4F2ED%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%22180%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%3EHI%3C%2Ftext%3E%3C%2Fsvg%3E",
    "galleryImages": [],
    "contentMDX": {
      "en": "# hikayat\n\nHikayat is an Arabic-first (Egyptian Arabic) web application for recording, managing, searching, and archiving oral histories and folk tales. It replaces fragmented WhatsApp groups, spreadsheets, and paper notes used by Egypt's culture sector.\n\n## Project snapshot\n\n- Status: prototype\n- Category: Web\n- Tech stack: Next.js, Vite, React, TypeScript, Tailwind, Vitest\n\n## Features\n\n- Docker (for PostgreSQL)\n- Database: PostgreSQL 16 via Docker (local development)\n- Auth: NextAuth.js v5 beta with JWT sessions\n- ORM: Prisma for type-safe database access\n- Validation: Zod schemas for all form inputs\n- UI: Tailwind CSS 3 + custom components\n\n## Progress\n\nClassified as a prototype by Dev Stage; evidence and scope remain early-stage.\n\n## Issues / troubles\n\n- No conventional test directory was detected.\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document.",
      "ar": "# hikayat\n\nHikayat is an Arabic-first (Egyptian Arabic) web application for recording, managing, searching, and archiving oral histories and folk tales. It replaces fragmented WhatsApp groups, spreadsheets, and paper notes used by Egypt's culture sector.\n\n## Project snapshot\n\n- Status: prototype\n- Category: Web\n- Tech stack: Next.js, Vite, React, TypeScript, Tailwind, Vitest\n\n## Features\n\n- Docker (for PostgreSQL)\n- Database: PostgreSQL 16 via Docker (local development)\n- Auth: NextAuth.js v5 beta with JWT sessions\n- ORM: Prisma for type-safe database access\n- Validation: Zod schemas for all form inputs\n- UI: Tailwind CSS 3 + custom components\n\n## Progress\n\nClassified as a prototype by Dev Stage; evidence and scope remain early-stage.\n\n## Issues / troubles\n\n- No conventional test directory was detected.\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Next.js",
      "Vite",
      "React",
      "TypeScript",
      "Tailwind",
      "Vitest",
      "prototype"
    ],
    "status": "prototype",
    "features": [
      {
        "en": "Docker (for PostgreSQL)",
        "ar": "Docker (for PostgreSQL)"
      },
      {
        "en": "Database: PostgreSQL 16 via Docker (local development)",
        "ar": "Database: PostgreSQL 16 via Docker (local development)"
      },
      {
        "en": "Auth: NextAuth.js v5 beta with JWT sessions",
        "ar": "Auth: NextAuth.js v5 beta with JWT sessions"
      },
      {
        "en": "ORM: Prisma for type-safe database access",
        "ar": "ORM: Prisma for type-safe database access"
      },
      {
        "en": "Validation: Zod schemas for all form inputs",
        "ar": "Validation: Zod schemas for all form inputs"
      },
      {
        "en": "UI: Tailwind CSS 3 + custom components",
        "ar": "UI: Tailwind CSS 3 + custom components"
      }
    ],
    "progress": {
      "en": "Classified as a prototype by Dev Stage; evidence and scope remain early-stage.",
      "ar": "Classified as a prototype by Dev Stage; evidence and scope remain early-stage."
    },
    "issues": [
      {
        "en": "No conventional test directory was detected.",
        "ar": "No conventional test directory was detected."
      },
      {
        "en": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.",
        "ar": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace."
      }
    ],
    "suggestions": [
      {
        "en": "Record the next milestone and known blockers in this portfolio document.",
        "ar": "Record the next milestone and known blockers in this portfolio document."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "parent-workspace"
    },
    "source": {
      "workspace": "workspace/hikayat",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "life"
  },
  {
    "id": "apexyard-al-rawi",
    "slug": "al-rawi",
    "title": {
      "en": "Al-Rawi",
      "ar": "Al-Rawi"
    },
    "description": {
      "en": "Al-Rawi is a bilingual, local-first RSS reader. Feed subscriptions and preferences stay in the browser; fresh articles are fetched into memory and discarded when the session ends.",
      "ar": "Al-Rawi is a bilingual, local-first RSS reader. Feed subscriptions and preferences stay in the browser; fresh articles are fetched into memory and discarded when the session ends."
    },
    "meta": {
      "en": "Next.js • React • TypeScript • Tailwind",
      "ar": "Next.js • React • TypeScript • Tailwind"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://al-rawi-rss.vercel.app/",
    "logoSrc": "/al-rawi-logo.png",
    "imageSrc": "/projects/al-rawi/cover.jpg",
    "galleryImages": [
      "/projects/al-rawi/experience.jpg",
      "/projects/al-rawi/landing.jpg"
    ],
    "contentMDX": {
      "en": "# al-rawi\n\nAl-Rawi is a bilingual, local-first RSS reader. Feed subscriptions and preferences stay in the browser; fresh articles are fetched into memory and discarded when the session ends.\n\n## Project snapshot\n\n- Status: showcase\n- Category: Web\n- Tech stack: Next.js, React, TypeScript, Tailwind\n\n## Features\n\n- Next.js App Router, TypeScript, Tailwind CSS\n- LocalStorage for feed URLs, folders, and OPML-compatible subscriptions\n- Stateless Next.js routes for public RSS and article extraction\n- `rss-parser`, `iconv-lite`, `@mozilla/readability`, and `jsdom`\n- Only feed subscriptions are persisted locally.\n- Article lists and extracted article HTML are memory-only.\n\n## Progress\n\nClassified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.\n\n## Issues / troubles\n\n- No test command is declared in package.json.\n- No conventional test directory was detected.\n- No GitHub remote is configured; updates remain local.\n\n## Suggested next steps\n\n- Add a focused automated test command for the highest-risk behavior.\n- Add reviewed screenshots and a fuller case study when visual evidence is available.\n\n## Media review — October 2026\n\nPublic feeds loaded, but the clean article pane remained loading during the media review. Screenshots show the working feed list.",
      "ar": "# al-rawi\n\nAl-Rawi is a bilingual, local-first RSS reader. Feed subscriptions and preferences stay in the browser; fresh articles are fetched into memory and discarded when the session ends.\n\n## Project snapshot\n\n- Status: showcase\n- Category: Web\n- Tech stack: Next.js, React, TypeScript, Tailwind\n\n## Features\n\n- Next.js App Router, TypeScript, Tailwind CSS\n- LocalStorage for feed URLs, folders, and OPML-compatible subscriptions\n- Stateless Next.js routes for public RSS and article extraction\n- `rss-parser`, `iconv-lite`, `@mozilla/readability`, and `jsdom`\n- Only feed subscriptions are persisted locally.\n- Article lists and extracted article HTML are memory-only.\n\n## Progress\n\nClassified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.\n\n## Issues / troubles\n\n- No test command is declared in package.json.\n- No conventional test directory was detected.\n- No GitHub remote is configured; updates remain local.\n\n## Suggested next steps\n\n- Add a focused automated test command for the highest-risk behavior.\n- Add reviewed screenshots and a fuller case study when visual evidence is available.\n\n## Media review — October 2026\n\nتم تحميل الخلاصات العامة، لكن عرض المقال المبسط ظل قيد التحميل أثناء مراجعة الصور. تعرض اللقطات قائمة المقالات التي عملت."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind",
      "showcase"
    ],
    "status": "showcase",
    "features": [
      {
        "en": "Next.js App Router, TypeScript, Tailwind CSS",
        "ar": "Next.js App Router, TypeScript, Tailwind CSS"
      },
      {
        "en": "LocalStorage for feed URLs, folders, and OPML-compatible subscriptions",
        "ar": "LocalStorage for feed URLs, folders, and OPML-compatible subscriptions"
      },
      {
        "en": "Stateless Next.js routes for public RSS and article extraction",
        "ar": "Stateless Next.js routes for public RSS and article extraction"
      },
      {
        "en": "`rss-parser`, `iconv-lite`, `@mozilla/readability`, and `jsdom`",
        "ar": "`rss-parser`, `iconv-lite`, `@mozilla/readability`, and `jsdom`"
      },
      {
        "en": "Only feed subscriptions are persisted locally.",
        "ar": "Only feed subscriptions are persisted locally."
      },
      {
        "en": "Article lists and extracted article HTML are memory-only.",
        "ar": "Article lists and extracted article HTML are memory-only."
      }
    ],
    "progress": {
      "en": "Classified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.",
      "ar": "Classified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence."
    },
    "issues": [
      {
        "en": "No test command is declared in package.json.",
        "ar": "No test command is declared in package.json."
      },
      {
        "en": "No conventional test directory was detected.",
        "ar": "No conventional test directory was detected."
      },
      {
        "en": "No GitHub remote is configured; updates remain local.",
        "ar": "No GitHub remote is configured; updates remain local."
      },
      {
        "en": "Public feeds loaded, but the clean article pane remained loading during the media review. Screenshots show the working feed list.",
        "ar": "تم تحميل الخلاصات العامة، لكن عرض المقال المبسط ظل قيد التحميل أثناء مراجعة الصور. تعرض اللقطات قائمة المقالات التي عملت."
      }
    ],
    "suggestions": [
      {
        "en": "Add a focused automated test command for the highest-risk behavior.",
        "ar": "Add a focused automated test command for the highest-risk behavior."
      },
      {
        "en": "Add reviewed screenshots and a fuller case study when visual evidence is available.",
        "ar": "Add reviewed screenshots and a fuller case study when visual evidence is available."
      }
    ],
    "repository": {
      "branch": "master",
      "sync": "local-only"
    },
    "source": {
      "workspace": "workspace/al-rawi",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "productivity"
  },
  {
    "id": "apexyard-react2native",
    "slug": "react2native",
    "title": {
      "en": "React2Native",
      "ar": "React2Native"
    },
    "description": {
      "en": "A local-first React Native and Expo learning companion for developers moving from React web to native app development.",
      "ar": "رفيق تعليمي محلي أولًا لـ React Native وExpo، يساعد مطوري React للويب على الانتقال إلى تطوير التطبيقات الأصلية."
    },
    "meta": {
      "en": "Expo • React Native • TypeScript • Local-first",
      "ar": "Expo • React Native • TypeScript • محلي أولًا"
    },
    "category": "Mobile",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://react-2native.vercel.app/",
    "imageSrc": "/projects/react2native/cover.jpg",
    "galleryImages": [
      "/projects/react2native/experience.jpg",
      "/projects/react2native/landing.jpg"
    ],
    "contentMDX": {
      "en": "# React2Native\n\nA local-first React Native and Expo learning companion for developers moving from React web to native app development.\n\n## Features\n\n- Learn native platform mental models through a bundled curriculum.\n- Practice concepts and prepare for React Native interviews.\n- Keep bookmarks, notes, progress, and review history on the local device or browser.",
      "ar": "# React2Native\n\nرفيق تعليمي محلي أولًا لـ React Native وExpo، يساعد مطوري React للويب على الانتقال إلى تطوير التطبيقات الأصلية.\n\n## الميزات\n\n- تعلم النماذج الذهنية للمنصات الأصلية عبر منهج مدمج.\n- ممارسة المفاهيم والاستعداد لمقابلات React Native.\n- حفظ العلامات والملاحظات والتقدم وسجل المراجعة محليًا على الجهاز أو المتصفح."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Expo",
      "React Native",
      "TypeScript",
      "Education",
      "Local-first",
      "showcase"
    ],
    "status": "showcase",
    "stage": "published",
    "features": [
      {
        "en": "Bundled curriculum focused on native platform mental models",
        "ar": "منهج مدمج يركز على النماذج الذهنية للمنصات الأصلية"
      },
      {
        "en": "Practice and interview preparation for React Native developers",
        "ar": "تدريب واستعداد لمقابلات مطوري React Native"
      },
      {
        "en": "Local bookmarks, notes, progress, and review history",
        "ar": "علامات وملاحظات وتقدم وسجل مراجعة محفوظ محليًا"
      }
    ],
    "progress": {
      "en": "Classified as showcase-ready after reviewing the project repository, live deployment, and supplied screenshots on 2026-08-15.",
      "ar": "تم تصنيف المشروع كجاهز للعرض بعد مراجعة المستودع والنشر المباشر ولقطات الشاشة المقدمة في 2026-08-15."
    },
    "issues": [
      {
        "en": "Unknown / verify — no issue inventory was provided with the showcase materials.",
        "ar": "لا توجد قائمة مشكلات مؤكدة ضمن مواد العرض المتاحة."
      }
    ],
    "suggestions": [
      {
        "en": "Continue expanding advanced native-platform lessons and practice scenarios.",
        "ar": "مواصلة توسيع دروس المنصات الأصلية المتقدمة وسيناريوهات التدريب."
      }
    ],
    "source": {
      "workspace": "workspace/react2native",
      "last_reviewed": "2026-08-15"
    },
    "primaryCategoryId": "learning"
  },
  {
    "id": "apexyard-khareeta",
    "slug": "khareeta",
    "title": {
      "en": "khareeta",
      "ar": "khareeta"
    },
    "description": {
      "en": "A project managed in the Dev Stage workspace.",
      "ar": "A project managed in the Dev Stage workspace."
    },
    "meta": {
      "en": "PROTOTYPE",
      "ar": "PROTOTYPE"
    },
    "category": "Tools",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20750%22%3E%3Crect%20width%3D%221200%22%20height%3D%22750%22%20fill%3D%22%231A1A1A%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2232%22%20width%3D%221136%22%20height%3D%22686%22%20fill%3D%22none%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22410%22%20fill%3D%22%23F4F2ED%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%22180%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%3EKH%3C%2Ftext%3E%3C%2Fsvg%3E",
    "galleryImages": [],
    "contentMDX": {
      "en": "# khareeta\n\nA project managed in the Dev Stage workspace.\n\n## Project snapshot\n\n- Status: prototype\n- Category: Tools\n- Tech stack: Not detected\n\n## Features\n\n- Current feature inventory: Unknown / verify.\n\n## Progress\n\nClassified as a prototype by Dev Stage; evidence and scope remain early-stage.\n\n## Issues / troubles\n\n- No application manifest was detected in the workspace.\n- No test command is declared in package.json.\n- No conventional test directory was detected.\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Add a focused automated test command for the highest-risk behavior.\n- Record the next milestone and known blockers in this portfolio document.",
      "ar": "# khareeta\n\nA project managed in the Dev Stage workspace.\n\n## Project snapshot\n\n- Status: prototype\n- Category: Tools\n- Tech stack: Not detected\n\n## Features\n\n- Current feature inventory: Unknown / verify.\n\n## Progress\n\nClassified as a prototype by Dev Stage; evidence and scope remain early-stage.\n\n## Issues / troubles\n\n- No application manifest was detected in the workspace.\n- No test command is declared in package.json.\n- No conventional test directory was detected.\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Add a focused automated test command for the highest-risk behavior.\n- Record the next milestone and known blockers in this portfolio document."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "prototype"
    ],
    "status": "prototype",
    "features": [
      {
        "en": "Current feature inventory: Unknown / verify.",
        "ar": "Current feature inventory: Unknown / verify."
      }
    ],
    "progress": {
      "en": "Classified as a prototype by Dev Stage; evidence and scope remain early-stage.",
      "ar": "Classified as a prototype by Dev Stage; evidence and scope remain early-stage."
    },
    "issues": [
      {
        "en": "No application manifest was detected in the workspace.",
        "ar": "No application manifest was detected in the workspace."
      },
      {
        "en": "No test command is declared in package.json.",
        "ar": "No test command is declared in package.json."
      },
      {
        "en": "No conventional test directory was detected.",
        "ar": "No conventional test directory was detected."
      },
      {
        "en": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.",
        "ar": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace."
      }
    ],
    "suggestions": [
      {
        "en": "Add a focused automated test command for the highest-risk behavior.",
        "ar": "Add a focused automated test command for the highest-risk behavior."
      },
      {
        "en": "Record the next milestone and known blockers in this portfolio document.",
        "ar": "Record the next milestone and known blockers in this portfolio document."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "parent-workspace"
    },
    "source": {
      "workspace": "workspace/khareeta",
      "last_reviewed": "2026-07-29"
    },
    "portfolioVisibility": "unlisted"
  },
  {
    "id": "apexyard-hesab",
    "slug": "hesab",
    "title": {
      "en": "hesab",
      "ar": "hesab"
    },
    "description": {
      "en": "> Egyptian Arabic-first mobile point-of-sale for kiosk vendors. Works fully > offline, syncs to n8n when online, renders every label in **Almarai** with > strict **RTL** layout, and stores everything in local SQLite.",
      "ar": "> Egyptian Arabic-first mobile point-of-sale for kiosk vendors. Works fully > offline, syncs to n8n when online, renders every label in **Almarai** with > strict **RTL** layout, and stores everything in local SQLite."
    },
    "meta": {
      "en": "Expo • React Native • React • TypeScript",
      "ar": "Expo • React Native • React • TypeScript"
    },
    "category": "Mobile",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20750%22%3E%3Crect%20width%3D%221200%22%20height%3D%22750%22%20fill%3D%22%231A1A1A%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2232%22%20width%3D%221136%22%20height%3D%22686%22%20fill%3D%22none%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22410%22%20fill%3D%22%23F4F2ED%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%22180%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%3EHE%3C%2Ftext%3E%3C%2Fsvg%3E",
    "galleryImages": [],
    "contentMDX": {
      "en": "# hesab\n\n> Egyptian Arabic-first mobile point-of-sale for kiosk vendors. Works fully > offline, syncs to n8n when online, renders every label in **Almarai** with > strict **RTL** layout, and stores everything in local SQLite.\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Mobile\n- Tech stack: Expo, React Native, React, TypeScript\n\n## Features\n\n- Runtime: Node.js 24 / npm 10\n- Framework: Expo SDK 54 (React Native 0.81, React 19)\n- Language: TypeScript 5.9\n- Router: `expo-router` 6 (file-based, tabs, dynamic routes)\n- UI: Tamagui 1.127, Almarai typeface\n- Storage: `expo-sqlite` 16 with portable SQL migrations\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document.",
      "ar": "# hesab\n\n> Egyptian Arabic-first mobile point-of-sale for kiosk vendors. Works fully > offline, syncs to n8n when online, renders every label in **Almarai** with > strict **RTL** layout, and stores everything in local SQLite.\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Mobile\n- Tech stack: Expo, React Native, React, TypeScript\n\n## Features\n\n- Runtime: Node.js 24 / npm 10\n- Framework: Expo SDK 54 (React Native 0.81, React 19)\n- Language: TypeScript 5.9\n- Router: `expo-router` 6 (file-based, tabs, dynamic routes)\n- UI: Tamagui 1.127, Almarai typeface\n- Storage: `expo-sqlite` 16 with portable SQL migrations\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Expo",
      "React Native",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "features": [
      {
        "en": "Runtime: Node.js 24 / npm 10",
        "ar": "Runtime: Node.js 24 / npm 10"
      },
      {
        "en": "Framework: Expo SDK 54 (React Native 0.81, React 19)",
        "ar": "Framework: Expo SDK 54 (React Native 0.81, React 19)"
      },
      {
        "en": "Language: TypeScript 5.9",
        "ar": "Language: TypeScript 5.9"
      },
      {
        "en": "Router: `expo-router` 6 (file-based, tabs, dynamic routes)",
        "ar": "Router: `expo-router` 6 (file-based, tabs, dynamic routes)"
      },
      {
        "en": "UI: Tamagui 1.127, Almarai typeface",
        "ar": "UI: Tamagui 1.127, Almarai typeface"
      },
      {
        "en": "Storage: `expo-sqlite` 16 with portable SQL migrations",
        "ar": "Storage: `expo-sqlite` 16 with portable SQL migrations"
      }
    ],
    "progress": {
      "en": "Classified as in progress by Dev Stage; implementation and scope are still evolving.",
      "ar": "Classified as in progress by Dev Stage; implementation and scope are still evolving."
    },
    "issues": [
      {
        "en": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.",
        "ar": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace."
      }
    ],
    "suggestions": [
      {
        "en": "Record the next milestone and known blockers in this portfolio document.",
        "ar": "Record the next milestone and known blockers in this portfolio document."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "parent-workspace"
    },
    "source": {
      "workspace": "workspace/hesab",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "business"
  },
  {
    "id": "apexyard-routine",
    "slug": "routine",
    "title": {
      "en": "routine",
      "ar": "routine"
    },
    "description": {
      "en": "```bash pnpm install pnpm dev ```",
      "ar": "```bash pnpm install pnpm dev ```"
    },
    "meta": {
      "en": "Vite • Expo • React Native • React • TypeScript • Vitest",
      "ar": "Vite • Expo • React Native • React • TypeScript • Vitest"
    },
    "category": "Mobile",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20750%22%3E%3Crect%20width%3D%221200%22%20height%3D%22750%22%20fill%3D%22%231A1A1A%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2232%22%20width%3D%221136%22%20height%3D%22686%22%20fill%3D%22none%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22410%22%20fill%3D%22%23F4F2ED%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%22180%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%3ERO%3C%2Ftext%3E%3C%2Fsvg%3E",
    "galleryImages": [],
    "contentMDX": {
      "en": "# routine\n\n```bash pnpm install pnpm dev ```\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Mobile\n- Tech stack: Vite, Expo, React Native, React, TypeScript, Vitest\n\n## Features\n\n- `src/storage/storage.ts` — AsyncStorage repository (habits, completions, meta). Only module touching storage.\n- `src/storage/seed.ts` — First-launch seed (Nadia's 5 habits with synthetic completion history).\n- `src/lib/dates.ts` — DateKey helpers (YYYY-MM-DD), date arithmetic\n- `src/lib/frequency.ts` — isDueOn (daily vs weekday-specific)\n- `src/lib/streaks.ts` — currentStreak, bestStreak (consecutive due days)\n- `src/lib/heatmap.ts` — dayStatus, buildHeatmap (4-week color grid)\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document.",
      "ar": "# routine\n\n```bash pnpm install pnpm dev ```\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Mobile\n- Tech stack: Vite, Expo, React Native, React, TypeScript, Vitest\n\n## Features\n\n- `src/storage/storage.ts` — AsyncStorage repository (habits, completions, meta). Only module touching storage.\n- `src/storage/seed.ts` — First-launch seed (Nadia's 5 habits with synthetic completion history).\n- `src/lib/dates.ts` — DateKey helpers (YYYY-MM-DD), date arithmetic\n- `src/lib/frequency.ts` — isDueOn (daily vs weekday-specific)\n- `src/lib/streaks.ts` — currentStreak, bestStreak (consecutive due days)\n- `src/lib/heatmap.ts` — dayStatus, buildHeatmap (4-week color grid)\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "Expo",
      "React Native",
      "React",
      "TypeScript",
      "Vitest",
      "in-progress"
    ],
    "status": "in-progress",
    "features": [
      {
        "en": "`src/storage/storage.ts` — AsyncStorage repository (habits, completions, meta). Only module touching storage.",
        "ar": "`src/storage/storage.ts` — AsyncStorage repository (habits, completions, meta). Only module touching storage."
      },
      {
        "en": "`src/storage/seed.ts` — First-launch seed (Nadia's 5 habits with synthetic completion history).",
        "ar": "`src/storage/seed.ts` — First-launch seed (Nadia's 5 habits with synthetic completion history)."
      },
      {
        "en": "`src/lib/dates.ts` — DateKey helpers (YYYY-MM-DD), date arithmetic",
        "ar": "`src/lib/dates.ts` — DateKey helpers (YYYY-MM-DD), date arithmetic"
      },
      {
        "en": "`src/lib/frequency.ts` — isDueOn (daily vs weekday-specific)",
        "ar": "`src/lib/frequency.ts` — isDueOn (daily vs weekday-specific)"
      },
      {
        "en": "`src/lib/streaks.ts` — currentStreak, bestStreak (consecutive due days)",
        "ar": "`src/lib/streaks.ts` — currentStreak, bestStreak (consecutive due days)"
      },
      {
        "en": "`src/lib/heatmap.ts` — dayStatus, buildHeatmap (4-week color grid)",
        "ar": "`src/lib/heatmap.ts` — dayStatus, buildHeatmap (4-week color grid)"
      }
    ],
    "progress": {
      "en": "Classified as in progress by Dev Stage; implementation and scope are still evolving.",
      "ar": "Classified as in progress by Dev Stage; implementation and scope are still evolving."
    },
    "issues": [
      {
        "en": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.",
        "ar": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace."
      }
    ],
    "suggestions": [
      {
        "en": "Record the next milestone and known blockers in this portfolio document.",
        "ar": "Record the next milestone and known blockers in this portfolio document."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "parent-workspace"
    },
    "source": {
      "workspace": "workspace/routine",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "productivity"
  },
  {
    "id": "apexyard-supabase-bootstrap",
    "slug": "supabase-bootstrap",
    "title": {
      "en": "supabase-bootstrap",
      "ar": "supabase-bootstrap"
    },
    "description": {
      "en": "A local setup assistant that inspects a web project and generates a minimal portable Supabase or local-PostgreSQL backend foundation",
      "ar": "A local setup assistant that inspects a web project and generates a minimal portable Supabase or local-PostgreSQL backend foundation"
    },
    "meta": {
      "en": "Vite • TypeScript • Vitest",
      "ar": "Vite • TypeScript • Vitest"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20750%22%3E%3Crect%20width%3D%221200%22%20height%3D%22750%22%20fill%3D%22%231A1A1A%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2232%22%20width%3D%221136%22%20height%3D%22686%22%20fill%3D%22none%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22410%22%20fill%3D%22%23F4F2ED%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%22180%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%3ESB%3C%2Ftext%3E%3C%2Fsvg%3E",
    "galleryImages": [],
    "contentMDX": {
      "en": "# supabase-bootstrap\n\nA local setup assistant that inspects a web project and generates a minimal portable Supabase or local-PostgreSQL backend foundation\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Web\n- Tech stack: Vite, TypeScript, Vitest\n\n## Features\n\n- Plans a minimal backend: proposes tables, indexes, environment variables, and an auth provider based on what the target actually needs.\n- Generates portable PostgreSQL `CREATE TABLE` migrations, deterministic seed SQL (using fictional users), and a least-privilege auth rules document.\n- Verifies the plan: structural checks, env-var coverage, \"no real secrets embedded\" guardrail, migration/seed/auth completeness.\n- Exports the plan as a reviewable Markdown or JSON document, with secrets redacted.\n- `inspections` — one row per inspected project path (unique on path)\n- `plans` — the backend plan; tracks target, auth provider, status, version\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document.",
      "ar": "# supabase-bootstrap\n\nA local setup assistant that inspects a web project and generates a minimal portable Supabase or local-PostgreSQL backend foundation\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Web\n- Tech stack: Vite, TypeScript, Vitest\n\n## Features\n\n- Plans a minimal backend: proposes tables, indexes, environment variables, and an auth provider based on what the target actually needs.\n- Generates portable PostgreSQL `CREATE TABLE` migrations, deterministic seed SQL (using fictional users), and a least-privilege auth rules document.\n- Verifies the plan: structural checks, env-var coverage, \"no real secrets embedded\" guardrail, migration/seed/auth completeness.\n- Exports the plan as a reviewable Markdown or JSON document, with secrets redacted.\n- `inspections` — one row per inspected project path (unique on path)\n- `plans` — the backend plan; tracks target, auth provider, status, version\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "TypeScript",
      "Vitest",
      "in-progress"
    ],
    "status": "in-progress",
    "features": [
      {
        "en": "Plans a minimal backend: proposes tables, indexes, environment variables, and an auth provider based on what the target actually needs.",
        "ar": "Plans a minimal backend: proposes tables, indexes, environment variables, and an auth provider based on what the target actually needs."
      },
      {
        "en": "Generates portable PostgreSQL `CREATE TABLE` migrations, deterministic seed SQL (using fictional users), and a least-privilege auth rules document.",
        "ar": "Generates portable PostgreSQL `CREATE TABLE` migrations, deterministic seed SQL (using fictional users), and a least-privilege auth rules document."
      },
      {
        "en": "Verifies the plan: structural checks, env-var coverage, \"no real secrets embedded\" guardrail, migration/seed/auth completeness.",
        "ar": "Verifies the plan: structural checks, env-var coverage, \"no real secrets embedded\" guardrail, migration/seed/auth completeness."
      },
      {
        "en": "Exports the plan as a reviewable Markdown or JSON document, with secrets redacted.",
        "ar": "Exports the plan as a reviewable Markdown or JSON document, with secrets redacted."
      },
      {
        "en": "`inspections` — one row per inspected project path (unique on path)",
        "ar": "`inspections` — one row per inspected project path (unique on path)"
      },
      {
        "en": "`plans` — the backend plan; tracks target, auth provider, status, version",
        "ar": "`plans` — the backend plan; tracks target, auth provider, status, version"
      }
    ],
    "progress": {
      "en": "Classified as in progress by Dev Stage; implementation and scope are still evolving.",
      "ar": "Classified as in progress by Dev Stage; implementation and scope are still evolving."
    },
    "issues": [
      {
        "en": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.",
        "ar": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace."
      }
    ],
    "suggestions": [
      {
        "en": "Record the next milestone and known blockers in this portfolio document.",
        "ar": "Record the next milestone and known blockers in this portfolio document."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "parent-workspace"
    },
    "source": {
      "workspace": "workspace/supabase-bootstrap",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "developer"
  },
  {
    "id": "apexyard-jadwal",
    "slug": "jadwal",
    "title": {
      "en": "jadwal",
      "ar": "جدول"
    },
    "description": {
      "en": "jadwal is a calm, local-first workspace for turning meaningful goals into daily action, decisions, and weekly reviews.",
      "ar": "جدول مساحة عمل هادئة ومحلية أولاً لتحويل الأهداف المهمة إلى خطوات يومية وقرارات ومراجعات أسبوعية."
    },
    "meta": {
      "en": "Vite • React • TypeScript • IndexedDB • PWA",
      "ar": "Vite • React • TypeScript • IndexedDB • PWA"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://jad-wal.vercel.app/",
    "logoSrc": "https://jad-wal.vercel.app/favicon.svg",
    "imageSrc": "/projects/jadwal/cover.jpg",
    "galleryImages": [
      "/projects/jadwal/experience.jpg",
      "/projects/jadwal/landing.jpg"
    ],
    "contentMDX": {
      "en": "# jadwal\n\njadwal — جدول — is a calm, local-first workspace for turning meaningful goals into daily action, decisions, and weekly reviews.\n\n## Project snapshot\n\n- Status: showcase\n- Category: Web\n- Tech stack: Vite, React, TypeScript, IndexedDB, PWA\n\n## Features\n\n- Goal shaping: define an outcome, horizon, and usable definition of progress.\n- Milestones and daily plans: turn milestones into a focused next move.\n- Today workspace: capture tasks and keep a top-five focus list.\n- Review Center and Decision Journal: keep weekly evidence and decisions close to the work.\n- Search and archive: revisit stored work without a cloud workspace.\n- Local-first privacy: goals, tasks, decisions, and reviews stay in browser storage with no account required.\n- Backup, restore, export, and installable PWA support.\n\n## Progress\n\nClassified as showcase-ready after reviewing the rebranded live product and its updated visual assets on 2026-08-15.\n\n## Issues / troubles\n\n- The public deployment was reviewed through its live UI; repository-level test coverage and internal implementation details were not available in this portfolio workspace.\n\n## Suggested next steps\n\n- Add a fuller case study with measurable workflow outcomes and usage insights.",
      "ar": "# جدول\n\nجدول مساحة عمل هادئة ومحلية أولاً لتحويل الأهداف المهمة إلى خطوات يومية وقرارات ومراجعات أسبوعية.\n\n## ملخص المشروع\n\n- الحالة: معرض\n- الفئة: ويب\n- التقنيات: Vite، React، TypeScript، IndexedDB، PWA\n\n## الميزات\n\n- صياغة الهدف: تحديد النتيجة والأفق الزمني وتعريف عملي للتقدم.\n- المراحل والخطط اليومية: تحويل المراحل إلى خطوة تالية مركزة.\n- مساحة اليوم: التقاط المهام والحفاظ على قائمة تركيز من خمسة عناصر.\n- مركز المراجعة ومذكرات القرارات: إبقاء الأدلة الأسبوعية والقرارات قريبة من العمل.\n- البحث والأرشيف: العودة إلى الأعمال المحفوظة بدون مساحة سحابية.\n- الخصوصية المحلية أولاً: تبقى الأهداف والمهام والقرارات والمراجعات في تخزين المتصفح بدون الحاجة إلى حساب.\n- النسخ الاحتياطي والاستعادة والتصدير ودعم التثبيت كتطبيق PWA.\n\n## التقدم\n\nتم تصنيف المشروع كجاهز للعرض بعد مراجعة المنتج المباشر بهويته الجديدة وأصوله المرئية المحدثة في 2026-08-15.\n\n## المشكلات والصعوبات\n\n- تمت مراجعة النشر العام من خلال واجهته المباشرة؛ ولم تتوفر تفاصيل اختبارات المستودع والتنفيذ الداخلي داخل مساحة معرض المشاريع.\n\n## الخطوات المقترحة\n\n- إضافة دراسة حالة أوسع تتضمن نتائج قابلة للقياس ورؤى حول الاستخدام."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "IndexedDB",
      "PWA",
      "showcase"
    ],
    "status": "showcase",
    "stage": "published",
    "features": [
      {
        "en": "Goal shaping: define an outcome, horizon, and usable definition of progress.",
        "ar": "صياغة الهدف: تحديد النتيجة والأفق الزمني وتعريف عملي للتقدم."
      },
      {
        "en": "Milestones and daily plans: turn milestones into a focused next move.",
        "ar": "المراحل والخطط اليومية: تحويل المراحل إلى خطوة تالية مركزة."
      },
      {
        "en": "Today workspace: capture tasks and keep a top-five focus list.",
        "ar": "مساحة اليوم: التقاط المهام والحفاظ على قائمة تركيز من خمسة عناصر."
      },
      {
        "en": "Review Center and Decision Journal: keep weekly evidence and decisions close to the work.",
        "ar": "مركز المراجعة ومذكرات القرارات: إبقاء الأدلة الأسبوعية والقرارات قريبة من العمل."
      },
      {
        "en": "Search and archive: revisit stored work without a cloud workspace.",
        "ar": "البحث والأرشيف: العودة إلى الأعمال المحفوظة بدون مساحة سحابية."
      },
      {
        "en": "Local-first privacy: goals, tasks, decisions, and reviews stay in browser storage with no account required.",
        "ar": "الخصوصية المحلية أولاً: تبقى الأهداف والمهام والقرارات والمراجعات في تخزين المتصفح بدون الحاجة إلى حساب."
      },
      {
        "en": "Backup, restore, export, and installable PWA support.",
        "ar": "النسخ الاحتياطي والاستعادة والتصدير ودعم التثبيت كتطبيق PWA."
      }
    ],
    "progress": {
      "en": "Classified as showcase-ready after reviewing the rebranded live product and its updated visual assets on 2026-08-15.",
      "ar": "تم تصنيف المشروع كجاهز للعرض بعد مراجعة المنتج المباشر بهويته الجديدة وأصوله المرئية المحدثة في 2026-08-15."
    },
    "issues": [
      {
        "en": "The public deployment was reviewed through its live UI; repository-level test coverage and internal implementation details were not available in this portfolio workspace.",
        "ar": "تمت مراجعة النشر العام من خلال واجهته المباشرة؛ ولم تتوفر تفاصيل اختبارات المستودع والتنفيذ الداخلي داخل مساحة معرض المشاريع."
      }
    ],
    "suggestions": [
      {
        "en": "Add a fuller case study with measurable workflow outcomes and usage insights.",
        "ar": "إضافة دراسة حالة أوسع تتضمن نتائج قابلة للقياس ورؤى حول الاستخدام."
      }
    ],
    "primaryCategoryId": "productivity"
  },
  {
    "id": "apexyard-tabeeb-flow",
    "slug": "tabeeb-flow",
    "title": {
      "en": "Tabeeb Flow",
      "ar": "Tabeeb Flow"
    },
    "description": {
      "en": "A connected clinic workspace for doctors and reception teams, with an interactive demo for exploring fictional clinic workflows.",
      "ar": "مساحة عمل متصلة للعيادات تجمع الأطباء وفرق الاستقبال، مع عرض تفاعلي لاستكشاف سير العمل ببيانات عيادة تجريبية."
    },
    "meta": {
      "en": "React • TypeScript • Vite • Supabase",
      "ar": "React • TypeScript • Vite • Supabase"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://tabeeb-flow.vercel.app/",
    "logoSrc": "https://tabeeb-flow.vercel.app/favicon.png",
    "imageSrc": "/projects/tabeeb-flow/cover.jpg",
    "galleryImages": [
      "/projects/tabeeb-flow/experience.jpg",
      "/projects/tabeeb-flow/landing.jpg"
    ],
    "contentMDX": {
      "en": "# Tabeeb Flow\n\nA connected clinic workspace for doctors and reception teams, with an interactive demo for exploring fictional clinic workflows.\n\n## Project snapshot\n\n- Status: showcase\n- Category: Web\n- Tech stack: React, TypeScript, Vite, Supabase\n\n## Features\n\n- Connected clinic workspace for doctors and reception teams.\n- Interactive product tour with fictional clinic data and no account required.\n- Dedicated doctor portal and reception portal demo workflows.\n\n## Progress\n\nClassified as showcase-ready after reviewing the live deployment and supplied project screenshots on 2026-08-02.\n\n## Issues / troubles\n\n- Unknown / verify — no issue inventory was provided with the showcase materials.\n\n## Suggested next steps\n\n- Add reviewed screenshots and a fuller case study when visual evidence is available.",
      "ar": "# Tabeeb Flow\n\nمساحة عمل متصلة للعيادات تجمع الأطباء وفرق الاستقبال، مع عرض تفاعلي لاستكشاف سير العمل ببيانات عيادة تجريبية.\n\n## ملخص المشروع\n\n- الحالة: معرض\n- الفئة: ويب\n- التقنيات: React، TypeScript، Vite، Supabase\n\n## الميزات\n\n- مساحة عمل متصلة للعيادات والأطباء وفرق الاستقبال.\n- جولة تفاعلية ببيانات عيادة تجريبية دون الحاجة إلى حساب.\n- مسارات تجريبية مخصصة للطبيب والاستقبال.\n\n## التقدم\n\nتم تصنيف المشروع كجاهز للعرض بعد مراجعة النشر المباشر ولقطات المشروع المقدمة في 2026-08-02.\n\n## المشكلات والصعوبات\n\n- لا توجد قائمة مشكلات مؤكدة ضمن مواد العرض المتاحة.\n\n## الخطوات المقترحة\n\n- إضافة لقطات شاشة مراجعة ودراسة حالة أوسع عند توفر الأدلة البصرية."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "React",
      "TypeScript",
      "Vite",
      "Supabase",
      "showcase"
    ],
    "status": "showcase",
    "stage": "published",
    "features": [
      {
        "en": "Connected clinic workspace for doctors and reception teams",
        "ar": "مساحة عمل متصلة للعيادات والأطباء وفرق الاستقبال"
      },
      {
        "en": "Interactive product tour with fictional clinic data and no account required",
        "ar": "جولة تفاعلية ببيانات عيادة تجريبية دون الحاجة إلى حساب"
      },
      {
        "en": "Dedicated doctor portal and reception portal demo workflows",
        "ar": "مسارات تجريبية مخصصة للطبيب والاستقبال"
      }
    ],
    "progress": {
      "en": "Classified as showcase-ready after reviewing the live deployment and supplied project screenshots on 2026-08-02.",
      "ar": "تم تصنيف المشروع كجاهز للعرض بعد مراجعة النشر المباشر ولقطات المشروع المقدمة في 2026-08-02."
    },
    "issues": [
      {
        "en": "Unknown / verify — no issue inventory was provided with the showcase materials.",
        "ar": "لا توجد قائمة مشكلات مؤكدة ضمن مواد العرض المتاحة."
      }
    ],
    "suggestions": [
      {
        "en": "Add reviewed screenshots and a fuller case study when visual evidence is available.",
        "ar": "إضافة لقطات شاشة مراجعة ودراسة حالة أوسع عند توفر الأدلة البصرية."
      }
    ],
    "source": {
      "workspace": "external/tabeeb-flow",
      "last_reviewed": "2026-08-02"
    },
    "primaryCategoryId": "health"
  },
  {
    "id": "apexyard-mzawedi",
    "slug": "mzawedi",
    "title": {
      "en": "mzawedi",
      "ar": "mzawedi"
    },
    "description": {
      "en": "Arabic Freelancer Service Rate Card Builder (Starter tier).",
      "ar": "Arabic Freelancer Service Rate Card Builder (Starter tier)."
    },
    "meta": {
      "en": "Next.js • Vite • React • TypeScript • Tailwind • Vitest",
      "ar": "Next.js • Vite • React • TypeScript • Tailwind • Vitest"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20750%22%3E%3Crect%20width%3D%221200%22%20height%3D%22750%22%20fill%3D%22%231A1A1A%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2232%22%20width%3D%221136%22%20height%3D%22686%22%20fill%3D%22none%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22410%22%20fill%3D%22%23F4F2ED%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%22180%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%3EMZ%3C%2Ftext%3E%3C%2Fsvg%3E",
    "galleryImages": [],
    "contentMDX": {
      "en": "# mzawedi\n\nArabic Freelancer Service Rate Card Builder (Starter tier).\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Web\n- Tech stack: Next.js, Vite, React, TypeScript, Tailwind, Vitest\n\n## Features\n\n- Next.js 14 (App Router)\n- @react-pdf/renderer (A4 RTL PDF export)\n- @dnd-kit (drag-to-reorder)\n- localStorage (persistence, no backend)\n- Vitest + Testing Library (TDD on pure logic)\n- Service form — up to 12 services, drag to reorder.\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- No conventional test directory was detected.\n- No GitHub remote is configured; updates remain local.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document.",
      "ar": "# mzawedi\n\nArabic Freelancer Service Rate Card Builder (Starter tier).\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Web\n- Tech stack: Next.js, Vite, React, TypeScript, Tailwind, Vitest\n\n## Features\n\n- Next.js 14 (App Router)\n- @react-pdf/renderer (A4 RTL PDF export)\n- @dnd-kit (drag-to-reorder)\n- localStorage (persistence, no backend)\n- Vitest + Testing Library (TDD on pure logic)\n- Service form — up to 12 services, drag to reorder.\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- No conventional test directory was detected.\n- No GitHub remote is configured; updates remain local.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Next.js",
      "Vite",
      "React",
      "TypeScript",
      "Tailwind",
      "Vitest",
      "in-progress"
    ],
    "status": "in-progress",
    "features": [
      {
        "en": "Next.js 14 (App Router)",
        "ar": "Next.js 14 (App Router)"
      },
      {
        "en": "@react-pdf/renderer (A4 RTL PDF export)",
        "ar": "@react-pdf/renderer (A4 RTL PDF export)"
      },
      {
        "en": "@dnd-kit (drag-to-reorder)",
        "ar": "@dnd-kit (drag-to-reorder)"
      },
      {
        "en": "localStorage (persistence, no backend)",
        "ar": "localStorage (persistence, no backend)"
      },
      {
        "en": "Vitest + Testing Library (TDD on pure logic)",
        "ar": "Vitest + Testing Library (TDD on pure logic)"
      },
      {
        "en": "Service form — up to 12 services, drag to reorder.",
        "ar": "Service form — up to 12 services, drag to reorder."
      }
    ],
    "progress": {
      "en": "Classified as in progress by Dev Stage; implementation and scope are still evolving.",
      "ar": "Classified as in progress by Dev Stage; implementation and scope are still evolving."
    },
    "issues": [
      {
        "en": "No conventional test directory was detected.",
        "ar": "No conventional test directory was detected."
      },
      {
        "en": "No GitHub remote is configured; updates remain local.",
        "ar": "No GitHub remote is configured; updates remain local."
      }
    ],
    "suggestions": [
      {
        "en": "Record the next milestone and known blockers in this portfolio document.",
        "ar": "Record the next milestone and known blockers in this portfolio document."
      }
    ],
    "repository": {
      "branch": "master",
      "sync": "local-only"
    },
    "source": {
      "workspace": "workspace/mzawedi",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "business"
  },
  {
    "id": "apexyard-the-agency-mobile-game",
    "slug": "the-agency-mobile-game",
    "title": {
      "en": "the-agency-mobile-game",
      "ar": "the-agency-mobile-game"
    },
    "description": {
      "en": "The Agency: Command Ops is a mobile-first strategy game built with React, TypeScript, Vite, Zustand, and Capacitor for Android packaging.",
      "ar": "The Agency: Command Ops is a mobile-first strategy game built with React, TypeScript, Vite, Zustand, and Capacitor for Android packaging."
    },
    "meta": {
      "en": "Vite • React • TypeScript • Capacitor",
      "ar": "Vite • React • TypeScript • Capacitor"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20750%22%3E%3Crect%20width%3D%221200%22%20height%3D%22750%22%20fill%3D%22%231A1A1A%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2232%22%20width%3D%221136%22%20height%3D%22686%22%20fill%3D%22none%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22410%22%20fill%3D%22%23F4F2ED%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%22180%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%3ETAM%3C%2Ftext%3E%3C%2Fsvg%3E",
    "galleryImages": [],
    "contentMDX": {
      "en": "# the-agency-mobile-game\n\nThe Agency: Command Ops is a mobile-first strategy game built with React, TypeScript, Vite, Zustand, and Capacitor for Android packaging.\n\n## Project snapshot\n\n- Status: showcase\n- Category: Web\n- Tech stack: Vite, React, TypeScript, Capacitor\n\n## Features\n\n- 19 named specialist agents with unique roles, voice lines, skills, and department assignments\n- 6 departments that shape mission flavor, load, morale, and progression\n- Story-driven operations with multi-step decision points\n- Trust, synergy, rivalry, rank, XP, credits, and upgrade systems\n- Mobile-first single-screen UI designed to feel like a command console\n- Android packaging via Capacitor so the web app can be built into an installable APK\n\n## Progress\n\nClassified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.\n\n## Issues / troubles\n\n- No test command is declared in package.json.\n- No conventional test directory was detected.\n\n## Suggested next steps\n\n- Add a focused automated test command for the highest-risk behavior.\n- Add reviewed screenshots and a fuller case study when visual evidence is available.",
      "ar": "# the-agency-mobile-game\n\nThe Agency: Command Ops is a mobile-first strategy game built with React, TypeScript, Vite, Zustand, and Capacitor for Android packaging.\n\n## Project snapshot\n\n- Status: showcase\n- Category: Web\n- Tech stack: Vite, React, TypeScript, Capacitor\n\n## Features\n\n- 19 named specialist agents with unique roles, voice lines, skills, and department assignments\n- 6 departments that shape mission flavor, load, morale, and progression\n- Story-driven operations with multi-step decision points\n- Trust, synergy, rivalry, rank, XP, credits, and upgrade systems\n- Mobile-first single-screen UI designed to feel like a command console\n- Android packaging via Capacitor so the web app can be built into an installable APK\n\n## Progress\n\nClassified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.\n\n## Issues / troubles\n\n- No test command is declared in package.json.\n- No conventional test directory was detected.\n\n## Suggested next steps\n\n- Add a focused automated test command for the highest-risk behavior.\n- Add reviewed screenshots and a fuller case study when visual evidence is available."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "Capacitor",
      "showcase"
    ],
    "status": "showcase",
    "features": [
      {
        "en": "19 named specialist agents with unique roles, voice lines, skills, and department assignments",
        "ar": "19 named specialist agents with unique roles, voice lines, skills, and department assignments"
      },
      {
        "en": "6 departments that shape mission flavor, load, morale, and progression",
        "ar": "6 departments that shape mission flavor, load, morale, and progression"
      },
      {
        "en": "Story-driven operations with multi-step decision points",
        "ar": "Story-driven operations with multi-step decision points"
      },
      {
        "en": "Trust, synergy, rivalry, rank, XP, credits, and upgrade systems",
        "ar": "Trust, synergy, rivalry, rank, XP, credits, and upgrade systems"
      },
      {
        "en": "Mobile-first single-screen UI designed to feel like a command console",
        "ar": "Mobile-first single-screen UI designed to feel like a command console"
      },
      {
        "en": "Android packaging via Capacitor so the web app can be built into an installable APK",
        "ar": "Android packaging via Capacitor so the web app can be built into an installable APK"
      }
    ],
    "progress": {
      "en": "Classified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.",
      "ar": "Classified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence."
    },
    "issues": [
      {
        "en": "No test command is declared in package.json.",
        "ar": "No test command is declared in package.json."
      },
      {
        "en": "No conventional test directory was detected.",
        "ar": "No conventional test directory was detected."
      }
    ],
    "suggestions": [
      {
        "en": "Add a focused automated test command for the highest-risk behavior.",
        "ar": "Add a focused automated test command for the highest-risk behavior."
      },
      {
        "en": "Add reviewed screenshots and a fuller case study when visual evidence is available.",
        "ar": "Add reviewed screenshots and a fuller case study when visual evidence is available."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "github",
      "github": "https://github.com/Hany-R-Mahmoud/the-agency-mobile-game"
    },
    "source": {
      "workspace": "workspace/the-agency-mobile-game",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "games"
  },
  {
    "id": "apexyard-dep-audit",
    "slug": "dep-audit",
    "title": {
      "en": "dependency-audit",
      "ar": "dependency-audit"
    },
    "description": {
      "en": "Dependency risk and license compliance dashboard for Node.js projects.",
      "ar": "Dependency risk and license compliance dashboard for Node.js projects."
    },
    "meta": {
      "en": "Vite • TypeScript • Vitest",
      "ar": "Vite • TypeScript • Vitest"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20750%22%3E%3Crect%20width%3D%221200%22%20height%3D%22750%22%20fill%3D%22%231A1A1A%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2232%22%20width%3D%221136%22%20height%3D%22686%22%20fill%3D%22none%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22410%22%20fill%3D%22%23F4F2ED%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%22180%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%3EDA%3C%2Ftext%3E%3C%2Fsvg%3E",
    "galleryImages": [],
    "contentMDX": {
      "en": "# dependency-audit\n\nDependency risk and license compliance dashboard for Node.js projects.\n\n## Project snapshot\n\n- Status: showcase\n- Category: Web\n- Tech stack: Vite, TypeScript, Vitest\n\n## Features\n\n- Monorepo support — auto-detects npm/pnpm/yarn/bun/Nx/Lerna workspaces, scans\n- Vulnerabilities — `npm audit` results, deduplicated, normalized, with\n- Outdated — `npm outdated` results with current / wanted / latest\n- License compliance — walks `nodemodules`, compares every license\n- Risk score — per-package and project-wide, with documented\n- Dependency tree — hierarchical indented tree (VS Code explorer style).\n\n## Progress\n\nClassified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.\n\n## Issues / troubles\n\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Add reviewed screenshots and a fuller case study when visual evidence is available.",
      "ar": "# dependency-audit\n\nDependency risk and license compliance dashboard for Node.js projects.\n\n## Project snapshot\n\n- Status: showcase\n- Category: Web\n- Tech stack: Vite, TypeScript, Vitest\n\n## Features\n\n- Monorepo support — auto-detects npm/pnpm/yarn/bun/Nx/Lerna workspaces, scans\n- Vulnerabilities — `npm audit` results, deduplicated, normalized, with\n- Outdated — `npm outdated` results with current / wanted / latest\n- License compliance — walks `nodemodules`, compares every license\n- Risk score — per-package and project-wide, with documented\n- Dependency tree — hierarchical indented tree (VS Code explorer style).\n\n## Progress\n\nClassified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.\n\n## Issues / troubles\n\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Add reviewed screenshots and a fuller case study when visual evidence is available."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "TypeScript",
      "Vitest",
      "showcase"
    ],
    "status": "showcase",
    "features": [
      {
        "en": "Monorepo support — auto-detects npm/pnpm/yarn/bun/Nx/Lerna workspaces, scans",
        "ar": "Monorepo support — auto-detects npm/pnpm/yarn/bun/Nx/Lerna workspaces, scans"
      },
      {
        "en": "Vulnerabilities — `npm audit` results, deduplicated, normalized, with",
        "ar": "Vulnerabilities — `npm audit` results, deduplicated, normalized, with"
      },
      {
        "en": "Outdated — `npm outdated` results with current / wanted / latest",
        "ar": "Outdated — `npm outdated` results with current / wanted / latest"
      },
      {
        "en": "License compliance — walks `nodemodules`, compares every license",
        "ar": "License compliance — walks `nodemodules`, compares every license"
      },
      {
        "en": "Risk score — per-package and project-wide, with documented",
        "ar": "Risk score — per-package and project-wide, with documented"
      },
      {
        "en": "Dependency tree — hierarchical indented tree (VS Code explorer style).",
        "ar": "Dependency tree — hierarchical indented tree (VS Code explorer style)."
      }
    ],
    "progress": {
      "en": "Classified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.",
      "ar": "Classified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence."
    },
    "issues": [
      {
        "en": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.",
        "ar": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace."
      }
    ],
    "suggestions": [
      {
        "en": "Add reviewed screenshots and a fuller case study when visual evidence is available.",
        "ar": "Add reviewed screenshots and a fuller case study when visual evidence is available."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "parent-workspace"
    },
    "source": {
      "workspace": "workspace/dependency-audit",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "developer"
  },
  {
    "id": "apexyard-token-tracker-dashboard",
    "slug": "token-tracker-dashboard",
    "title": {
      "en": "token-tracker-dashboard",
      "ar": "token-tracker-dashboard"
    },
    "description": {
      "en": "<div align=\"center\"> <img src=\"./public/logo.png\" alt=\"Token Tracker Dashboard logo\" width=\"96\" /> <h1>Token Tracker Dashboard</h1> <p><strong>The web command center for monitoring AI token usage, provider health, session quality, and team activity.</strong></p> <p> <img alt=\"Rea",
      "ar": "<div align=\"center\"> <img src=\"./public/logo.png\" alt=\"Token Tracker Dashboard logo\" width=\"96\" /> <h1>Token Tracker Dashboard</h1> <p><strong>The web command center for monitoring AI token usage, provider health, session quality, and team activity.</strong></p> <p> <img alt=\"Rea"
    },
    "meta": {
      "en": "Next.js • Vite • React • TypeScript • Tailwind • Vitest",
      "ar": "Next.js • Vite • React • TypeScript • Tailwind • Vitest"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20750%22%3E%3Crect%20width%3D%221200%22%20height%3D%22750%22%20fill%3D%22%231A1A1A%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2232%22%20width%3D%221136%22%20height%3D%22686%22%20fill%3D%22none%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22410%22%20fill%3D%22%23F4F2ED%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%22180%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%3ETTD%3C%2Ftext%3E%3C%2Fsvg%3E",
    "galleryImages": [],
    "contentMDX": {
      "en": "# token-tracker-dashboard\n\n<div align=\"center\"> <img src=\"./public/logo.png\" alt=\"Token Tracker Dashboard logo\" width=\"96\" /> <h1>Token Tracker Dashboard</h1> <p><strong>The web command center for monitoring AI token usage, provider health, session quality, and team activity.</strong></p> <p> <img alt=\"Rea\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Web\n- Tech stack: Next.js, Vite, React, TypeScript, Tailwind, Vitest\n\n## Features\n\n- Spend, token, latency, and throughput visibility\n- Provider integrity and health-state monitoring\n- Session investigation and triage workflows\n- Team leaderboard and usage patterns\n- Analytics views for trends, composition, and operational cadence\n- Settings and admin surfaces prepared for deeper backend wiring\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- No conventional test directory was detected.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document.",
      "ar": "# token-tracker-dashboard\n\n<div align=\"center\"> <img src=\"./public/logo.png\" alt=\"Token Tracker Dashboard logo\" width=\"96\" /> <h1>Token Tracker Dashboard</h1> <p><strong>The web command center for monitoring AI token usage, provider health, session quality, and team activity.</strong></p> <p> <img alt=\"Rea\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Web\n- Tech stack: Next.js, Vite, React, TypeScript, Tailwind, Vitest\n\n## Features\n\n- Spend, token, latency, and throughput visibility\n- Provider integrity and health-state monitoring\n- Session investigation and triage workflows\n- Team leaderboard and usage patterns\n- Analytics views for trends, composition, and operational cadence\n- Settings and admin surfaces prepared for deeper backend wiring\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- No conventional test directory was detected.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Next.js",
      "Vite",
      "React",
      "TypeScript",
      "Tailwind",
      "Vitest",
      "in-progress"
    ],
    "status": "in-progress",
    "features": [
      {
        "en": "Spend, token, latency, and throughput visibility",
        "ar": "Spend, token, latency, and throughput visibility"
      },
      {
        "en": "Provider integrity and health-state monitoring",
        "ar": "Provider integrity and health-state monitoring"
      },
      {
        "en": "Session investigation and triage workflows",
        "ar": "Session investigation and triage workflows"
      },
      {
        "en": "Team leaderboard and usage patterns",
        "ar": "Team leaderboard and usage patterns"
      },
      {
        "en": "Analytics views for trends, composition, and operational cadence",
        "ar": "Analytics views for trends, composition, and operational cadence"
      },
      {
        "en": "Settings and admin surfaces prepared for deeper backend wiring",
        "ar": "Settings and admin surfaces prepared for deeper backend wiring"
      }
    ],
    "progress": {
      "en": "Classified as in progress by Dev Stage; implementation and scope are still evolving.",
      "ar": "Classified as in progress by Dev Stage; implementation and scope are still evolving."
    },
    "issues": [
      {
        "en": "No conventional test directory was detected.",
        "ar": "No conventional test directory was detected."
      }
    ],
    "suggestions": [
      {
        "en": "Record the next milestone and known blockers in this portfolio document.",
        "ar": "Record the next milestone and known blockers in this portfolio document."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "github",
      "github": "https://github.com/Hany-R-Mahmoud/token-tracker-dashboard"
    },
    "source": {
      "workspace": "workspace/token-tracker-dashboard",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "developer"
  },
  {
    "id": "apexyard-rihlaty",
    "slug": "rihlaty",
    "title": {
      "en": "Rihlaty",
      "ar": "رحلتي"
    },
    "description": {
      "en": "A local Egypt trip planner for organizing destinations, itineraries, fuel, expenses, bookings, and packing lists.",
      "ar": "مخطط رحلات محلي داخل مصر لتنظيم الوجهات والبرامج والوقود والمصروفات والحجوزات وقوائم التجهيزات."
    },
    "meta": {
      "en": "React • Vite • TypeScript",
      "ar": "React • Vite • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://rihlaty.vercel.app/",
    "logoSrc": "https://rihlaty.vercel.app/icons/icon-32.png",
    "imageSrc": "/projects/rihlaty/cover.jpg",
    "galleryImages": [
      "/projects/rihlaty/experience.jpg",
      "/projects/rihlaty/landing.jpg"
    ],
    "contentMDX": {
      "en": "# Rihlaty\n\nA local Egypt trip planner for organizing destinations, itineraries, fuel, expenses, bookings, and packing lists.\n\n## Features\n\n- Organize Egypt destinations and day-by-day itineraries.\n- Estimate fuel costs and track trip expenses.\n- Keep bookings and packing checklists in one place.",
      "ar": "# رحلتي\n\nمخطط رحلات محلي داخل مصر لتنظيم الوجهات والبرامج والوقود والمصروفات والحجوزات وقوائم التجهيزات.\n\n## الميزات\n\n- تنظيم الوجهات المصرية والبرامج اليومية.\n- تقدير تكلفة الوقود وتتبع مصروفات الرحلة.\n- جمع الحجوزات وقوائم التجهيزات في مكان واحد."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "React",
      "Vite",
      "TypeScript",
      "showcase"
    ],
    "status": "showcase",
    "stage": "published",
    "features": [
      {
        "en": "Organize Egypt destinations and day-by-day itineraries",
        "ar": "تنظيم الوجهات المصرية والبرامج اليومية"
      },
      {
        "en": "Estimate fuel costs and track trip expenses",
        "ar": "تقدير تكلفة الوقود وتتبع مصروفات الرحلة"
      },
      {
        "en": "Keep bookings and packing checklists in one place",
        "ar": "جمع الحجوزات وقوائم التجهيزات في مكان واحد"
      }
    ],
    "source": {
      "workspace": "external/rihlaty",
      "last_reviewed": "2026-08-08"
    },
    "primaryCategoryId": "community"
  },
  {
    "id": "apexyard-study-circle",
    "slug": "study-circle",
    "title": {
      "en": "study-circle",
      "ar": "study-circle"
    },
    "description": {
      "en": "This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).",
      "ar": "This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app)."
    },
    "meta": {
      "en": "Expo • React Native • React • TypeScript",
      "ar": "Expo • React Native • React • TypeScript"
    },
    "category": "Mobile",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20750%22%3E%3Crect%20width%3D%221200%22%20height%3D%22750%22%20fill%3D%22%231A1A1A%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2232%22%20width%3D%221136%22%20height%3D%22686%22%20fill%3D%22none%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22410%22%20fill%3D%22%23F4F2ED%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%22180%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%3ESC%3C%2Ftext%3E%3C%2Fsvg%3E",
    "galleryImages": [],
    "contentMDX": {
      "en": "# study-circle\n\nThis is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).\n\n## Project snapshot\n\n- Status: prototype\n- Category: Mobile\n- Tech stack: Expo, React Native, React, TypeScript\n\n## Features\n\n- Install dependencies\n- Start the app\n- development build\n- Android emulator\n- iOS simulator\n- Expo Go, a limited sandbox for trying out app development with Expo\n\n## Progress\n\nClassified as a prototype by Dev Stage; evidence and scope remain early-stage.\n\n## Issues / troubles\n\n- No conventional test directory was detected.\n- No GitHub remote is configured; updates remain local.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document.",
      "ar": "# study-circle\n\nThis is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).\n\n## Project snapshot\n\n- Status: prototype\n- Category: Mobile\n- Tech stack: Expo, React Native, React, TypeScript\n\n## Features\n\n- Install dependencies\n- Start the app\n- development build\n- Android emulator\n- iOS simulator\n- Expo Go, a limited sandbox for trying out app development with Expo\n\n## Progress\n\nClassified as a prototype by Dev Stage; evidence and scope remain early-stage.\n\n## Issues / troubles\n\n- No conventional test directory was detected.\n- No GitHub remote is configured; updates remain local.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Expo",
      "React Native",
      "React",
      "TypeScript",
      "prototype"
    ],
    "status": "prototype",
    "features": [
      {
        "en": "Install dependencies",
        "ar": "Install dependencies"
      },
      {
        "en": "Start the app",
        "ar": "Start the app"
      },
      {
        "en": "development build",
        "ar": "development build"
      },
      {
        "en": "Android emulator",
        "ar": "Android emulator"
      },
      {
        "en": "iOS simulator",
        "ar": "iOS simulator"
      },
      {
        "en": "Expo Go, a limited sandbox for trying out app development with Expo",
        "ar": "Expo Go, a limited sandbox for trying out app development with Expo"
      }
    ],
    "progress": {
      "en": "Classified as a prototype by Dev Stage; evidence and scope remain early-stage.",
      "ar": "Classified as a prototype by Dev Stage; evidence and scope remain early-stage."
    },
    "issues": [
      {
        "en": "No conventional test directory was detected.",
        "ar": "No conventional test directory was detected."
      },
      {
        "en": "No GitHub remote is configured; updates remain local.",
        "ar": "No GitHub remote is configured; updates remain local."
      }
    ],
    "suggestions": [
      {
        "en": "Record the next milestone and known blockers in this portfolio document.",
        "ar": "Record the next milestone and known blockers in this portfolio document."
      }
    ],
    "repository": {
      "branch": "master",
      "sync": "local-only"
    },
    "source": {
      "workspace": "workspace/study-circle",
      "last_reviewed": "2026-07-29"
    },
    "portfolioVisibility": "unlisted"
  },
  {
    "id": "apexyard-solo-consultants",
    "slug": "solo-consultants",
    "title": {
      "en": "solo-consultants",
      "ar": "solo-consultants"
    },
    "description": {
      "en": "MicroCrmForge is a local-first CRM for solo consultants. MVP v1 is a device-only Expo app with one local workspace, durable task-first work, core CRM records, planning, local export/import, and privacy/reset controls.",
      "ar": "MicroCrmForge is a local-first CRM for solo consultants. MVP v1 is a device-only Expo app with one local workspace, durable task-first work, core CRM records, planning, local export/import, and privacy/reset controls."
    },
    "meta": {
      "en": "Expo • React Native • React • TypeScript",
      "ar": "Expo • React Native • React • TypeScript"
    },
    "category": "Mobile",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20750%22%3E%3Crect%20width%3D%221200%22%20height%3D%22750%22%20fill%3D%22%231A1A1A%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2232%22%20width%3D%221136%22%20height%3D%22686%22%20fill%3D%22none%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22410%22%20fill%3D%22%23F4F2ED%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%22180%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%3ESC%3C%2Ftext%3E%3C%2Fsvg%3E",
    "galleryImages": [],
    "contentMDX": {
      "en": "# solo-consultants\n\nMicroCrmForge is a local-first CRM for solo consultants. MVP v1 is a device-only Expo app with one local workspace, durable task-first work, core CRM records, planning, local export/import, and privacy/reset controls.\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Mobile\n- Tech stack: Expo, React Native, React, TypeScript\n\n## Features\n\n- Expo React Native + TypeScript + Expo Router + React Native Web.\n- Responsive five-area navigation: Home, Tasks, Records, Planning, Settings.\n- Bento-derived semantic tokens and shared UI primitives.\n- AsyncStorage local repository seam.\n- Task create, link, edit, complete, reopen, search, filter, sort, and basic recovery states.\n- Core contacts, companies, opportunities, projects, interactions, task history, planning, archive/restore, local export/import, and privacy/reset flows.\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document.",
      "ar": "# solo-consultants\n\nMicroCrmForge is a local-first CRM for solo consultants. MVP v1 is a device-only Expo app with one local workspace, durable task-first work, core CRM records, planning, local export/import, and privacy/reset controls.\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Mobile\n- Tech stack: Expo, React Native, React, TypeScript\n\n## Features\n\n- Expo React Native + TypeScript + Expo Router + React Native Web.\n- Responsive five-area navigation: Home, Tasks, Records, Planning, Settings.\n- Bento-derived semantic tokens and shared UI primitives.\n- AsyncStorage local repository seam.\n- Task create, link, edit, complete, reopen, search, filter, sort, and basic recovery states.\n- Core contacts, companies, opportunities, projects, interactions, task history, planning, archive/restore, local export/import, and privacy/reset flows.\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Expo",
      "React Native",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "features": [
      {
        "en": "Expo React Native + TypeScript + Expo Router + React Native Web.",
        "ar": "Expo React Native + TypeScript + Expo Router + React Native Web."
      },
      {
        "en": "Responsive five-area navigation: Home, Tasks, Records, Planning, Settings.",
        "ar": "Responsive five-area navigation: Home, Tasks, Records, Planning, Settings."
      },
      {
        "en": "Bento-derived semantic tokens and shared UI primitives.",
        "ar": "Bento-derived semantic tokens and shared UI primitives."
      },
      {
        "en": "AsyncStorage local repository seam.",
        "ar": "AsyncStorage local repository seam."
      },
      {
        "en": "Task create, link, edit, complete, reopen, search, filter, sort, and basic recovery states.",
        "ar": "Task create, link, edit, complete, reopen, search, filter, sort, and basic recovery states."
      },
      {
        "en": "Core contacts, companies, opportunities, projects, interactions, task history, planning, archive/restore, local export/import, and privacy/reset flows.",
        "ar": "Core contacts, companies, opportunities, projects, interactions, task history, planning, archive/restore, local export/import, and privacy/reset flows."
      }
    ],
    "progress": {
      "en": "Classified as in progress by Dev Stage; implementation and scope are still evolving.",
      "ar": "Classified as in progress by Dev Stage; implementation and scope are still evolving."
    },
    "issues": [
      {
        "en": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.",
        "ar": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace."
      }
    ],
    "suggestions": [
      {
        "en": "Record the next milestone and known blockers in this portfolio document.",
        "ar": "Record the next milestone and known blockers in this portfolio document."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "parent-workspace"
    },
    "source": {
      "workspace": "workspace/solo-consultants",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "business"
  },
  {
    "id": "apexyard-ship-sink",
    "slug": "ship-sink",
    "title": {
      "en": "ship-sink",
      "ar": "ship-sink"
    },
    "description": {
      "en": "A project managed in the Dev Stage workspace.",
      "ar": "A project managed in the Dev Stage workspace."
    },
    "meta": {
      "en": "IN-PROGRESS",
      "ar": "IN-PROGRESS"
    },
    "category": "Tools",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20750%22%3E%3Crect%20width%3D%221200%22%20height%3D%22750%22%20fill%3D%22%231A1A1A%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2232%22%20width%3D%221136%22%20height%3D%22686%22%20fill%3D%22none%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22410%22%20fill%3D%22%23F4F2ED%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%22180%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%3ESS%3C%2Ftext%3E%3C%2Fsvg%3E",
    "galleryImages": [],
    "contentMDX": {
      "en": "# ship-sink\n\nA project managed in the Dev Stage workspace.\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Tools\n- Tech stack: Not detected\n\n## Features\n\n- Current feature inventory: Unknown / verify.\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- No application manifest was detected in the workspace.\n- No test command is declared in package.json.\n- No conventional test directory was detected.\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Add a focused automated test command for the highest-risk behavior.\n- Record the next milestone and known blockers in this portfolio document.",
      "ar": "# ship-sink\n\nA project managed in the Dev Stage workspace.\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Tools\n- Tech stack: Not detected\n\n## Features\n\n- Current feature inventory: Unknown / verify.\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- No application manifest was detected in the workspace.\n- No test command is declared in package.json.\n- No conventional test directory was detected.\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Add a focused automated test command for the highest-risk behavior.\n- Record the next milestone and known blockers in this portfolio document."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [
      {
        "en": "Current feature inventory: Unknown / verify.",
        "ar": "Current feature inventory: Unknown / verify."
      }
    ],
    "progress": {
      "en": "Classified as in progress by Dev Stage; implementation and scope are still evolving.",
      "ar": "Classified as in progress by Dev Stage; implementation and scope are still evolving."
    },
    "issues": [
      {
        "en": "No application manifest was detected in the workspace.",
        "ar": "No application manifest was detected in the workspace."
      },
      {
        "en": "No test command is declared in package.json.",
        "ar": "No test command is declared in package.json."
      },
      {
        "en": "No conventional test directory was detected.",
        "ar": "No conventional test directory was detected."
      },
      {
        "en": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.",
        "ar": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace."
      }
    ],
    "suggestions": [
      {
        "en": "Add a focused automated test command for the highest-risk behavior.",
        "ar": "Add a focused automated test command for the highest-risk behavior."
      },
      {
        "en": "Record the next milestone and known blockers in this portfolio document.",
        "ar": "Record the next milestone and known blockers in this portfolio document."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "parent-workspace"
    },
    "source": {
      "workspace": "workspace/ship-sink",
      "last_reviewed": "2026-07-29"
    },
    "portfolioVisibility": "unlisted"
  },
  {
    "id": "apexyard-spec-flow",
    "slug": "spec-flow",
    "title": {
      "en": "Spec Flow AI",
      "ar": "Spec Flow AI"
    },
    "description": {
      "en": "SpecFlow AI turns scattered product input into a guided workflow for breakdowns, structured stories, review, and export-ready handoff.",
      "ar": "يحوّل SpecFlow AI مدخلات المنتجات المبعثرة إلى سير عمل موجّه للتقسيم والقصص المنظمة والمراجعة والتسليم الجاهز للتصدير."
    },
    "meta": {
      "en": "TypeScript",
      "ar": "TypeScript"
    },
    "category": "Tools",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://spec-flow-ai.vercel.app/",
    "logoSrc": "https://spec-flow-ai.vercel.app/favicon.svg",
    "imageSrc": "/projects/spec-flow/cover.jpg",
    "galleryImages": [
      "/projects/spec-flow/experience.jpg",
      "/projects/spec-flow/landing.jpg"
    ],
    "contentMDX": {
      "en": "# Spec Flow AI\n\nSpecFlow AI turns scattered product input into a guided workflow for breakdowns, structured stories, review, and export-ready handoff.\n\n## Project snapshot\n\n- Status: showcase\n- Category: Tools\n- Tech stack: TypeScript\n\n## Features\n\n- Public landing experience for explaining the product and routing users into the app\n- Authenticated web app for running breakdown workflows\n- Express API server for auth-scoped application behavior\n- Shared API contracts and generated client packages\n- Shared database schema package for the Supabase-hosted Postgres runtime\n- Repo-owned docs in `docs/`\n\n## Progress\n\nClassified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.\n\n## Issues / troubles\n\n- No test command is declared in package.json.\n- No conventional test directory was detected.\n\n## Suggested next steps\n\n- Add a focused automated test command for the highest-risk behavior.\n- Add reviewed screenshots and a fuller case study when visual evidence is available.\n\n## Media review — October 2026\n\nCampaign screenshots show the public landing and workflow preview; authenticated breakdown and export flows were not verified.",
      "ar": "# Spec Flow AI\n\nيحوّل SpecFlow AI مدخلات المنتجات المبعثرة إلى سير عمل موجّه للتقسيم والقصص المنظمة والمراجعة والتسليم الجاهز للتصدير.\n\n## Project snapshot\n\n- Status: showcase\n- Category: Tools\n- Tech stack: TypeScript\n\n## Features\n\n- Public landing experience for explaining the product and routing users into the app\n- Authenticated web app for running breakdown workflows\n- Express API server for auth-scoped application behavior\n- Shared API contracts and generated client packages\n- Shared database schema package for the Supabase-hosted Postgres runtime\n- Repo-owned docs in `docs/`\n\n## Progress\n\nClassified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.\n\n## Issues / troubles\n\n- No test command is declared in package.json.\n- No conventional test directory was detected.\n\n## Suggested next steps\n\n- Add a focused automated test command for the highest-risk behavior.\n- Add reviewed screenshots and a fuller case study when visual evidence is available.\n\n## Media review — October 2026\n\nتعرض صور الحملة الصفحة العامة ومعاينة سير العمل؛ لم يتم التحقق من خطوات التقسيم والتصدير بعد تسجيل الدخول."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TypeScript",
      "showcase"
    ],
    "status": "showcase",
    "features": [
      {
        "en": "Public landing experience for explaining the product and routing users into the app",
        "ar": "Public landing experience for explaining the product and routing users into the app"
      },
      {
        "en": "Authenticated web app for running breakdown workflows",
        "ar": "Authenticated web app for running breakdown workflows"
      },
      {
        "en": "Express API server for auth-scoped application behavior",
        "ar": "Express API server for auth-scoped application behavior"
      },
      {
        "en": "Shared API contracts and generated client packages",
        "ar": "Shared API contracts and generated client packages"
      },
      {
        "en": "Shared database schema package for the Supabase-hosted Postgres runtime",
        "ar": "Shared database schema package for the Supabase-hosted Postgres runtime"
      },
      {
        "en": "Repo-owned docs in `docs/`",
        "ar": "Repo-owned docs in `docs/`"
      }
    ],
    "progress": {
      "en": "Classified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.",
      "ar": "Classified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence."
    },
    "issues": [
      {
        "en": "No test command is declared in package.json.",
        "ar": "No test command is declared in package.json."
      },
      {
        "en": "No conventional test directory was detected.",
        "ar": "No conventional test directory was detected."
      },
      {
        "en": "Campaign screenshots show the public landing and workflow preview; authenticated breakdown and export flows were not verified.",
        "ar": "تعرض صور الحملة الصفحة العامة ومعاينة سير العمل؛ لم يتم التحقق من خطوات التقسيم والتصدير بعد تسجيل الدخول."
      }
    ],
    "suggestions": [
      {
        "en": "Add a focused automated test command for the highest-risk behavior.",
        "ar": "Add a focused automated test command for the highest-risk behavior."
      },
      {
        "en": "Add reviewed screenshots and a fuller case study when visual evidence is available.",
        "ar": "Add reviewed screenshots and a fuller case study when visual evidence is available."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "github",
      "github": "https://github.com/Hany-R-Mahmoud/spec-flow"
    },
    "source": {
      "workspace": "workspace/spec-flow",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "developer"
  },
  {
    "id": "apexyard-skills-agency",
    "slug": "skills-agency",
    "title": {
      "en": "skills-agency",
      "ar": "skills-agency"
    },
    "description": {
      "en": "A public directory of AI agent capabilities. Explore departments and specialist profiles to understand their scope, expertise, and fit for the work.",
      "ar": "دليل عام لقدرات وكلاء الذكاء الاصطناعي. استكشف الأقسام وملفات المتخصصين لمعرفة نطاق العمل والخبرة والاختيار المناسب للمهمة."
    },
    "meta": {
      "en": "Next.js • React • TypeScript",
      "ar": "Next.js • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://skills-agency.vercel.app/",
    "logoSrc": "https://skills-agency.vercel.app/favicon.ico?favicon.0x3dzn~oxb6tn.ico",
    "imageSrc": "/projects/skills-agency/cover.jpg",
    "galleryImages": [
      "/projects/skills-agency/experience.jpg",
      "/projects/skills-agency/landing.jpg"
    ],
    "contentMDX": {
      "en": "# skills-agency\n\nA public directory of AI agent capabilities. Explore departments and specialist profiles to understand their scope, expertise, and fit for the work.\n\n## Project snapshot\n\n- Status: showcase\n- Category: Web\n- Tech stack: Next.js, React, TypeScript\n\n## Features\n\n- spec-kit (`.specify`, `.agents`, `.opencode`)\n- `src/app`: app routes and root layout\n- `src/components`: layout, department, agent, and shared UI components\n- `src/data/skills.json`: starter agency data\n- `src/lib`: types, utilities, and future audio placeholder\n- `src/styles`: global theme tokens and Ant Design config\n\n## Progress\n\nClassified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.\n\n## Issues / troubles\n\n- No test command is declared in package.json.\n- No conventional test directory was detected.\n\n## Suggested next steps\n\n- Add a focused automated test command for the highest-risk behavior.\n- Add reviewed screenshots and a fuller case study when visual evidence is available.",
      "ar": "# skills-agency\n\nدليل عام لقدرات وكلاء الذكاء الاصطناعي. استكشف الأقسام وملفات المتخصصين لمعرفة نطاق العمل والخبرة والاختيار المناسب للمهمة.\n\n## Project snapshot\n\n- Status: showcase\n- Category: Web\n- Tech stack: Next.js, React, TypeScript\n\n## Features\n\n- spec-kit (`.specify`, `.agents`, `.opencode`)\n- `src/app`: app routes and root layout\n- `src/components`: layout, department, agent, and shared UI components\n- `src/data/skills.json`: starter agency data\n- `src/lib`: types, utilities, and future audio placeholder\n- `src/styles`: global theme tokens and Ant Design config\n\n## Progress\n\nClassified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.\n\n## Issues / troubles\n\n- No test command is declared in package.json.\n- No conventional test directory was detected.\n\n## Suggested next steps\n\n- Add a focused automated test command for the highest-risk behavior.\n- Add reviewed screenshots and a fuller case study when visual evidence is available."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Next.js",
      "React",
      "TypeScript",
      "showcase"
    ],
    "status": "showcase",
    "features": [
      {
        "en": "spec-kit (`.specify`, `.agents`, `.opencode`)",
        "ar": "spec-kit (`.specify`, `.agents`, `.opencode`)"
      },
      {
        "en": "`src/app`: app routes and root layout",
        "ar": "`src/app`: app routes and root layout"
      },
      {
        "en": "`src/components`: layout, department, agent, and shared UI components",
        "ar": "`src/components`: layout, department, agent, and shared UI components"
      },
      {
        "en": "`src/data/skills.json`: starter agency data",
        "ar": "`src/data/skills.json`: starter agency data"
      },
      {
        "en": "`src/lib`: types, utilities, and future audio placeholder",
        "ar": "`src/lib`: types, utilities, and future audio placeholder"
      },
      {
        "en": "`src/styles`: global theme tokens and Ant Design config",
        "ar": "`src/styles`: global theme tokens and Ant Design config"
      }
    ],
    "progress": {
      "en": "Classified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.",
      "ar": "Classified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence."
    },
    "issues": [
      {
        "en": "No test command is declared in package.json.",
        "ar": "No test command is declared in package.json."
      },
      {
        "en": "No conventional test directory was detected.",
        "ar": "No conventional test directory was detected."
      }
    ],
    "suggestions": [
      {
        "en": "Add a focused automated test command for the highest-risk behavior.",
        "ar": "Add a focused automated test command for the highest-risk behavior."
      },
      {
        "en": "Add reviewed screenshots and a fuller case study when visual evidence is available.",
        "ar": "Add reviewed screenshots and a fuller case study when visual evidence is available."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "github",
      "github": "https://github.com/Hany-R-Mahmoud/skills-agency"
    },
    "source": {
      "workspace": "workspace/skills-agency",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "developer"
  },
  {
    "id": "apexyard-dev2ops",
    "slug": "dev2ops",
    "title": {
      "en": "Dev2ops",
      "ar": "dev2ops"
    },
    "description": {
      "en": "dev2ops is a browser-simulated DevOps learning game for safe, evidence-led operational practice. It turns real operational moments into guided terminal quests without executing commands on a host.",
      "ar": "dev2ops لعبة تعليمية في DevOps تحاكي الطرفية داخل المتصفح لتدريب آمن قائم على الأدلة، وتحول المواقف التشغيلية الواقعية إلى مهام إرشادية دون تنفيذ الأوامر على جهاز حقيقي."
    },
    "meta": {
      "en": "React • TypeScript • Vite • Express • tRPC • Tailwind CSS",
      "ar": "React • TypeScript • Vite • Express • tRPC • Tailwind CSS"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://dev2ops.vercel.app/",
    "logoSrc": "https://dev2ops.vercel.app/brand/dev2ops-logo.png",
    "imageSrc": "/projects/dev2ops/cover.jpg",
    "galleryImages": [
      "/projects/dev2ops/experience.jpg",
      "/projects/dev2ops/landing.jpg"
    ],
    "contentMDX": {
      "en": "# Dev2ops\n\ndev2ops is a browser-simulated DevOps learning game for safe, evidence-led operational practice. Learners turn real operational moments into guided terminal quests in a complete browser simulation.\n\n## Project snapshot\n\n- Status: showcase\n- Category: Web\n- Tech stack: React, TypeScript, Vite, Express, tRPC, Tailwind CSS, Vitest\n- Scale: 15 learning tracks, 45+ quests, and 0 real execution\n\n## Features\n\n- Deterministic browser simulator with state-based validation.\n- Source-backed DevOps curriculum with prerequisite-aware learning paths.\n- Guided practice across Linux, Git, networking, automation, CI/CD, containers, Kubernetes, and related operational domains.\n- Responsive quest workspace with command reference, evidence checks, hints, weekly goals, and learning-path recommendations.\n- Local progress with JSON backup and restore; no account is required for the current release.\n- Installable PWA with branded icons, splash screen, bounded offline shell, and install guidance.\n\n## Progress\n\nClassified as showcase-ready after reviewing the live deployment and repository evidence on 2026-08-01.\n\n## Issues / troubles\n\n- Learner progress is browser-local; account synchronization and server persistence are not part of the current release.\n- CI policy, production secret provisioning, and release artifacts remain Unknown / verify; the Vercel target and repository deployment configuration are documented in vercel.json.\n\n## Suggested next steps\n\n- Consider optional account-backed sync if cross-device learning becomes a requirement.\n- Keep curriculum references and simulation command coverage under periodic review as tracks expand.",
      "ar": "# Dev2ops\n\ndev2ops لعبة تعليمية في DevOps تحاكي الطرفية داخل المتصفح لتدريب آمن قائم على الأدلة. يحوّل المشروع المواقف التشغيلية الواقعية إلى مهام إرشادية ضمن محاكاة كاملة داخل المتصفح.\n\n## ملخص المشروع\n\n- الحالة: معرض\n- الفئة: ويب\n- التقنيات: React، TypeScript، Vite، Express، tRPC، Tailwind CSS، Vitest\n- الحجم: 15 مسار تعلم، وأكثر من 45 مهمة، و0 تنفيذ حقيقي\n\n## الميزات\n\n- محاكي متصفح حتمي مع تحقق قائم على الحالة.\n- منهج DevOps موثق بالمصادر مع مسارات تعلم تراعي المتطلبات السابقة.\n- تدريب إرشادي على Linux وGit والشبكات والأتمتة وCI/CD والحاويات وKubernetes ومجالات تشغيلية مرتبطة.\n- مساحة مهام متجاوبة مع مرجع للأوامر وأدلة تحقق وتلميحات وأهداف أسبوعية وتوصيات لمسارات التعلم.\n- حفظ التقدم محليًا مع النسخ الاحتياطي والاستعادة بصيغة JSON، دون الحاجة إلى حساب في الإصدار الحالي.\n- تطبيق ويب تقدمي قابل للتثبيت مع أيقونات وشاشة بداية ذات هوية بصرية وقشرة عمل دون اتصال محدودة وإرشادات للتثبيت.\n\n## التقدم\n\nتم تصنيف المشروع كجاهز للعرض بعد مراجعة النشر المباشر وأدلة المستودع في 2026-08-01.\n\n## المشكلات والصعوبات\n\n- تقدم المتعلم محلي داخل المتصفح؛ ولا يتضمن الإصدار الحالي مزامنة الحسابات أو التخزين على الخادم.\n- لا تزال سياسة CI وتجهيز أسرار الإنتاج وملفات الإصدار بحاجة إلى التحقق؛ بينما تم توثيق هدف Vercel وإعدادات النشر في ملف vercel.json.\n\n## الخطوات المقترحة\n\n- دراسة إضافة مزامنة اختيارية مرتبطة بالحساب إذا أصبح التعلم عبر أجهزة متعددة مطلبًا.\n- مراجعة مراجع المنهج وتغطية أوامر المحاكاة دوريًا مع توسع مسارات التعلم."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "React",
      "TypeScript",
      "Vite",
      "Express",
      "tRPC",
      "Tailwind CSS",
      "Vitest",
      "showcase"
    ],
    "status": "showcase",
    "stage": "published",
    "features": [
      {
        "en": "Deterministic browser simulator with state-based validation",
        "ar": "محاكي متصفح حتمي مع تحقق قائم على الحالة"
      },
      {
        "en": "Source-backed DevOps curriculum",
        "ar": "منهج DevOps موثق بالمصادر"
      },
      {
        "en": "Prerequisite-aware learning paths across connected tracks",
        "ar": "مسارات تعلم تراعي المتطلبات السابقة عبر مسارات مترابطة"
      },
      {
        "en": "Responsive accessible quest workspace with command reference and evidence",
        "ar": "مساحة مهام متجاوبة وميسّرة مع مرجع للأوامر وأدلة تحقق"
      },
      {
        "en": "Local progress with JSON backup and restore",
        "ar": "تقدم محلي مع نسخ JSON احتياطية واستعادة"
      },
      {
        "en": "Dashboard analytics, weekly goals, hints, and learning-path recommendations",
        "ar": "تحليلات لوحة التحكم والأهداف الأسبوعية والتلميحات وتوصيات مسارات التعلم"
      },
      {
        "en": "Installable PWA with bounded offline shell and install guidance",
        "ar": "تطبيق ويب تقدمي قابل للتثبيت مع قشرة عمل دون اتصال محدودة وإرشادات للتثبيت"
      }
    ],
    "progress": {
      "en": "Classified as showcase-ready after reviewing the live deployment and repository evidence on 2026-08-01.",
      "ar": "تم تصنيف المشروع كجاهز للعرض بعد مراجعة النشر المباشر وأدلة المستودع في 2026-08-01."
    },
    "issues": [
      {
        "en": "Learner progress is browser-local; account synchronization and server persistence are not part of the current release.",
        "ar": "تقدم المتعلم محلي داخل المتصفح؛ ولا يتضمن الإصدار الحالي مزامنة الحسابات أو التخزين على الخادم."
      },
      {
        "en": "CI policy, production secret provisioning, and release artifacts remain Unknown / verify; the Vercel target and repository deployment configuration are documented in vercel.json.",
        "ar": "لا تزال سياسة CI وتجهيز أسرار الإنتاج وملفات الإصدار بحاجة إلى التحقق؛ بينما تم توثيق هدف Vercel وإعدادات النشر في ملف vercel.json."
      }
    ],
    "suggestions": [
      {
        "en": "Consider optional account-backed sync if cross-device learning becomes a requirement.",
        "ar": "دراسة إضافة مزامنة اختيارية مرتبطة بالحساب إذا أصبح التعلم عبر أجهزة متعددة مطلبًا."
      },
      {
        "en": "Keep curriculum references and simulation command coverage under periodic review as tracks expand.",
        "ar": "مراجعة مراجع المنهج وتغطية أوامر المحاكاة دوريًا مع توسع مسارات التعلم."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "github",
      "github": "https://github.com/Hany-R-Mahmoud/dev2ops"
    },
    "source": {
      "workspace": "workspace/dev2ops",
      "last_reviewed": "2026-08-01"
    },
    "primaryCategoryId": "games"
  },
  {
    "id": "apexyard-token-tracker-mobile",
    "slug": "token-tracker-mobile",
    "title": {
      "en": "token-tracker-mobile",
      "ar": "token-tracker-mobile"
    },
    "description": {
      "en": "<div align=\"center\"> <img src=\"./assets/images/logo.png\" alt=\"Token Tracker Mobile logo\" width=\"96\" /> <h1>Token Tracker Mobile</h1> <p><strong>The mobile companion for monitoring AI token usage, provider health, session quality, and team activity on the go.</strong></p> <p> <img",
      "ar": "<div align=\"center\"> <img src=\"./assets/images/logo.png\" alt=\"Token Tracker Mobile logo\" width=\"96\" /> <h1>Token Tracker Mobile</h1> <p><strong>The mobile companion for monitoring AI token usage, provider health, session quality, and team activity on the go.</strong></p> <p> <img"
    },
    "meta": {
      "en": "Expo • React Native • React • TypeScript",
      "ar": "Expo • React Native • React • TypeScript"
    },
    "category": "Mobile",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20750%22%3E%3Crect%20width%3D%221200%22%20height%3D%22750%22%20fill%3D%22%231A1A1A%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2232%22%20width%3D%221136%22%20height%3D%22686%22%20fill%3D%22none%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22410%22%20fill%3D%22%23F4F2ED%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%22180%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%3ETTM%3C%2Ftext%3E%3C%2Fsvg%3E",
    "galleryImages": [],
    "contentMDX": {
      "en": "# token-tracker-mobile\n\n<div align=\"center\"> <img src=\"./assets/images/logo.png\" alt=\"Token Tracker Mobile logo\" width=\"96\" /> <h1>Token Tracker Mobile</h1> <p><strong>The mobile companion for monitoring AI token usage, provider health, session quality, and team activity on the go.</strong></p> <p> <img\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Mobile\n- Tech stack: Expo, React Native, React, TypeScript\n\n## Features\n\n- Mobile-first overview of key AI operations metrics\n- Analytics and trend monitoring on smaller screens\n- Team and leaderboard visibility\n- Shared visual identity with the dashboard repo\n- Native Android build output for device testing\n- Expo Router structure for continued mobile feature delivery\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- No test command is declared in package.json.\n- No conventional test directory was detected.\n\n## Suggested next steps\n\n- Add a focused automated test command for the highest-risk behavior.\n- Record the next milestone and known blockers in this portfolio document.",
      "ar": "# token-tracker-mobile\n\n<div align=\"center\"> <img src=\"./assets/images/logo.png\" alt=\"Token Tracker Mobile logo\" width=\"96\" /> <h1>Token Tracker Mobile</h1> <p><strong>The mobile companion for monitoring AI token usage, provider health, session quality, and team activity on the go.</strong></p> <p> <img\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Mobile\n- Tech stack: Expo, React Native, React, TypeScript\n\n## Features\n\n- Mobile-first overview of key AI operations metrics\n- Analytics and trend monitoring on smaller screens\n- Team and leaderboard visibility\n- Shared visual identity with the dashboard repo\n- Native Android build output for device testing\n- Expo Router structure for continued mobile feature delivery\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- No test command is declared in package.json.\n- No conventional test directory was detected.\n\n## Suggested next steps\n\n- Add a focused automated test command for the highest-risk behavior.\n- Record the next milestone and known blockers in this portfolio document."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Expo",
      "React Native",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "features": [
      {
        "en": "Mobile-first overview of key AI operations metrics",
        "ar": "Mobile-first overview of key AI operations metrics"
      },
      {
        "en": "Analytics and trend monitoring on smaller screens",
        "ar": "Analytics and trend monitoring on smaller screens"
      },
      {
        "en": "Team and leaderboard visibility",
        "ar": "Team and leaderboard visibility"
      },
      {
        "en": "Shared visual identity with the dashboard repo",
        "ar": "Shared visual identity with the dashboard repo"
      },
      {
        "en": "Native Android build output for device testing",
        "ar": "Native Android build output for device testing"
      },
      {
        "en": "Expo Router structure for continued mobile feature delivery",
        "ar": "Expo Router structure for continued mobile feature delivery"
      }
    ],
    "progress": {
      "en": "Classified as in progress by Dev Stage; implementation and scope are still evolving.",
      "ar": "Classified as in progress by Dev Stage; implementation and scope are still evolving."
    },
    "issues": [
      {
        "en": "No test command is declared in package.json.",
        "ar": "No test command is declared in package.json."
      },
      {
        "en": "No conventional test directory was detected.",
        "ar": "No conventional test directory was detected."
      }
    ],
    "suggestions": [
      {
        "en": "Add a focused automated test command for the highest-risk behavior.",
        "ar": "Add a focused automated test command for the highest-risk behavior."
      },
      {
        "en": "Record the next milestone and known blockers in this portfolio document.",
        "ar": "Record the next milestone and known blockers in this portfolio document."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "github",
      "github": "https://github.com/Hany-R-Mahmoud/token-tracker-mobile"
    },
    "source": {
      "workspace": "workspace/token-tracker-mobile",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "developer"
  },
  {
    "id": "apexyard-skills-agency-mobile",
    "slug": "skills-agency-mobile",
    "title": {
      "en": "skills-agency-mobile",
      "ar": "skills-agency-mobile"
    },
    "description": {
      "en": "Native mobile app for The Agency, built with Expo, Expo Router, and React Native.",
      "ar": "Native mobile app for The Agency, built with Expo, Expo Router, and React Native."
    },
    "meta": {
      "en": "Expo • React Native • React • TypeScript",
      "ar": "Expo • React Native • React • TypeScript"
    },
    "category": "Mobile",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20750%22%3E%3Crect%20width%3D%221200%22%20height%3D%22750%22%20fill%3D%22%231A1A1A%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2232%22%20width%3D%221136%22%20height%3D%22686%22%20fill%3D%22none%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22410%22%20fill%3D%22%23F4F2ED%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%22180%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%3ESAM%3C%2Ftext%3E%3C%2Fsvg%3E",
    "galleryImages": [],
    "contentMDX": {
      "en": "# skills-agency-mobile\n\nNative mobile app for The Agency, built with Expo, Expo Router, and React Native.\n\n## Project snapshot\n\n- Status: showcase\n- Category: Mobile\n- Tech stack: Expo, React Native, React, TypeScript\n\n## Features\n\n- React Native 0.81\n- Android Studio with Android SDK installed\n- The app resolves downloadable pack links to the live website at skills-agency.vercel.app.\n- Build artifacts, local machine metadata, and generated APK files are ignored by Git on purpose.\n\n## Progress\n\nClassified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.\n\n## Issues / troubles\n\n- No test command is declared in package.json.\n- No conventional test directory was detected.\n\n## Suggested next steps\n\n- Add a focused automated test command for the highest-risk behavior.\n- Add reviewed screenshots and a fuller case study when visual evidence is available.",
      "ar": "# skills-agency-mobile\n\nNative mobile app for The Agency, built with Expo, Expo Router, and React Native.\n\n## Project snapshot\n\n- Status: showcase\n- Category: Mobile\n- Tech stack: Expo, React Native, React, TypeScript\n\n## Features\n\n- React Native 0.81\n- Android Studio with Android SDK installed\n- The app resolves downloadable pack links to the live website at skills-agency.vercel.app.\n- Build artifacts, local machine metadata, and generated APK files are ignored by Git on purpose.\n\n## Progress\n\nClassified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.\n\n## Issues / troubles\n\n- No test command is declared in package.json.\n- No conventional test directory was detected.\n\n## Suggested next steps\n\n- Add a focused automated test command for the highest-risk behavior.\n- Add reviewed screenshots and a fuller case study when visual evidence is available."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Expo",
      "React Native",
      "React",
      "TypeScript",
      "showcase"
    ],
    "status": "showcase",
    "features": [
      {
        "en": "React Native 0.81",
        "ar": "React Native 0.81"
      },
      {
        "en": "Android Studio with Android SDK installed",
        "ar": "Android Studio with Android SDK installed"
      },
      {
        "en": "The app resolves downloadable pack links to the live website at skills-agency.vercel.app.",
        "ar": "The app resolves downloadable pack links to the live website at skills-agency.vercel.app."
      },
      {
        "en": "Build artifacts, local machine metadata, and generated APK files are ignored by Git on purpose.",
        "ar": "Build artifacts, local machine metadata, and generated APK files are ignored by Git on purpose."
      }
    ],
    "progress": {
      "en": "Classified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.",
      "ar": "Classified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence."
    },
    "issues": [
      {
        "en": "No test command is declared in package.json.",
        "ar": "No test command is declared in package.json."
      },
      {
        "en": "No conventional test directory was detected.",
        "ar": "No conventional test directory was detected."
      }
    ],
    "suggestions": [
      {
        "en": "Add a focused automated test command for the highest-risk behavior.",
        "ar": "Add a focused automated test command for the highest-risk behavior."
      },
      {
        "en": "Add reviewed screenshots and a fuller case study when visual evidence is available.",
        "ar": "Add reviewed screenshots and a fuller case study when visual evidence is available."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "github",
      "github": "https://github.com/Hany-R-Mahmoud/skills-agency-mobile"
    },
    "source": {
      "workspace": "workspace/skills-agency-mobile",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "developer"
  },
  {
    "id": "apexyard-retro-board",
    "slug": "retro-board",
    "title": {
      "en": "retro-board",
      "ar": "retro-board"
    },
    "description": {
      "en": "Run private team retrospectives with categorized prompts, anonymous note capture, grouping, dot-voting, discussion timers, and action items.",
      "ar": "Run private team retrospectives with categorized prompts, anonymous note capture, grouping, dot-voting, discussion timers, and action items."
    },
    "meta": {
      "en": "Next.js • Vite • React • TypeScript • Tailwind • Vitest",
      "ar": "Next.js • Vite • React • TypeScript • Tailwind • Vitest"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20750%22%3E%3Crect%20width%3D%221200%22%20height%3D%22750%22%20fill%3D%22%231A1A1A%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2232%22%20width%3D%221136%22%20height%3D%22686%22%20fill%3D%22none%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22410%22%20fill%3D%22%23F4F2ED%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%22180%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%3ERB%3C%2Ftext%3E%3C%2Fsvg%3E",
    "galleryImages": [],
    "contentMDX": {
      "en": "# retro-board\n\nRun private team retrospectives with categorized prompts, anonymous note capture, grouping, dot-voting, discussion timers, and action items.\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Web\n- Tech stack: Next.js, Vite, React, TypeScript, Tailwind, Vitest\n\n## Features\n\n- Frontend: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, shadcn/ui (Base UI)\n- Database: PostgreSQL with Drizzle ORM\n- Dev tools: pnpm, Docker Compose (optional)\n- PostgreSQL (local or Docker)\n- Capture — Team adds anonymous notes by category. Content hidden from others.\n- Reveal — All notes become visible in their categories.\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document.",
      "ar": "# retro-board\n\nRun private team retrospectives with categorized prompts, anonymous note capture, grouping, dot-voting, discussion timers, and action items.\n\n## Project snapshot\n\n- Status: in-progress\n- Category: Web\n- Tech stack: Next.js, Vite, React, TypeScript, Tailwind, Vitest\n\n## Features\n\n- Frontend: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, shadcn/ui (Base UI)\n- Database: PostgreSQL with Drizzle ORM\n- Dev tools: pnpm, Docker Compose (optional)\n- PostgreSQL (local or Docker)\n- Capture — Team adds anonymous notes by category. Content hidden from others.\n- Reveal — All notes become visible in their categories.\n\n## Progress\n\nClassified as in progress by Dev Stage; implementation and scope are still evolving.\n\n## Issues / troubles\n\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Next.js",
      "Vite",
      "React",
      "TypeScript",
      "Tailwind",
      "Vitest",
      "in-progress"
    ],
    "status": "in-progress",
    "features": [
      {
        "en": "Frontend: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, shadcn/ui (Base UI)",
        "ar": "Frontend: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, shadcn/ui (Base UI)"
      },
      {
        "en": "Database: PostgreSQL with Drizzle ORM",
        "ar": "Database: PostgreSQL with Drizzle ORM"
      },
      {
        "en": "Dev tools: pnpm, Docker Compose (optional)",
        "ar": "Dev tools: pnpm, Docker Compose (optional)"
      },
      {
        "en": "PostgreSQL (local or Docker)",
        "ar": "PostgreSQL (local or Docker)"
      },
      {
        "en": "Capture — Team adds anonymous notes by category. Content hidden from others.",
        "ar": "Capture — Team adds anonymous notes by category. Content hidden from others."
      },
      {
        "en": "Reveal — All notes become visible in their categories.",
        "ar": "Reveal — All notes become visible in their categories."
      }
    ],
    "progress": {
      "en": "Classified as in progress by Dev Stage; implementation and scope are still evolving.",
      "ar": "Classified as in progress by Dev Stage; implementation and scope are still evolving."
    },
    "issues": [
      {
        "en": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.",
        "ar": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace."
      }
    ],
    "suggestions": [
      {
        "en": "Record the next milestone and known blockers in this portfolio document.",
        "ar": "Record the next milestone and known blockers in this portfolio document."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "parent-workspace"
    },
    "source": {
      "workspace": "workspace/retro-board",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "business"
  },
  {
    "id": "apexyard-hafiz",
    "slug": "hafiz",
      "portfolioVisibility": "unlisted",
      "mergedInto": {
        "projectSlug": "dawr"
      },
    "title": {
      "en": "hafiz",
      "ar": "hafiz"
    },
    "description": {
      "en": "Egyptian-Arabic-first React Native (Expo) app for tracking Quran memorization and repetition. Fully offline, RTL, Almarai typography, local SQLite persistence, JSON/CSV/Markdown export, optional n8n webhook sync.",
      "ar": "Egyptian-Arabic-first React Native (Expo) app for tracking Quran memorization and repetition. Fully offline, RTL, Almarai typography, local SQLite persistence, JSON/CSV/Markdown export, optional n8n webhook sync."
    },
    "meta": {
      "en": "Expo • React Native • React • TypeScript",
      "ar": "Expo • React Native • React • TypeScript"
    },
    "category": "Mobile",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20750%22%3E%3Crect%20width%3D%221200%22%20height%3D%22750%22%20fill%3D%22%231A1A1A%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2232%22%20width%3D%221136%22%20height%3D%22686%22%20fill%3D%22none%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22410%22%20fill%3D%22%23F4F2ED%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%22180%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%3EHA%3C%2Ftext%3E%3C%2Fsvg%3E",
    "galleryImages": [],
    "contentMDX": {
      "en": "# hafiz\n\nEgyptian-Arabic-first React Native (Expo) app for tracking Quran memorization and repetition. Fully offline, RTL, Almarai typography, local SQLite persistence, JSON/CSV/Markdown export, optional n8n webhook sync.\n\n## Project snapshot\n\n- Status: prototype\n- Category: Mobile\n- Tech stack: Expo, React Native, React, TypeScript\n\n## Features\n\n- `primaryrecords` — title, description, category, status, amountminor, repetitions, tagsjson, timestamps, deletedat.\n- `usersettings` — singleton row holding theme, language, webhook URL/token, export preference.\n- `auditlog` — per-record create/update/delete/restore/archive events with optional JSON payload.\n- Repository / schema / adapter layer (`tests/product-critical.test.ts`,\n- Visual / config layer (`tests/product-critical.test.ts`\n- Test 1 — creating a valid record persists, appears in the list, and writes an audit log entry.\n\n## Progress\n\nClassified as a prototype by Dev Stage; evidence and scope remain early-stage.\n\n## Issues / troubles\n\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document.",
      "ar": "# hafiz\n\nEgyptian-Arabic-first React Native (Expo) app for tracking Quran memorization and repetition. Fully offline, RTL, Almarai typography, local SQLite persistence, JSON/CSV/Markdown export, optional n8n webhook sync.\n\n## Project snapshot\n\n- Status: prototype\n- Category: Mobile\n- Tech stack: Expo, React Native, React, TypeScript\n\n## Features\n\n- `primaryrecords` — title, description, category, status, amountminor, repetitions, tagsjson, timestamps, deletedat.\n- `usersettings` — singleton row holding theme, language, webhook URL/token, export preference.\n- `auditlog` — per-record create/update/delete/restore/archive events with optional JSON payload.\n- Repository / schema / adapter layer (`tests/product-critical.test.ts`,\n- Visual / config layer (`tests/product-critical.test.ts`\n- Test 1 — creating a valid record persists, appears in the list, and writes an audit log entry.\n\n## Progress\n\nClassified as a prototype by Dev Stage; evidence and scope remain early-stage.\n\n## Issues / troubles\n\n- This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.\n\n## Suggested next steps\n\n- Record the next milestone and known blockers in this portfolio document."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Expo",
      "React Native",
      "React",
      "TypeScript",
      "prototype"
    ],
    "status": "prototype",
    "features": [
      {
        "en": "`primaryrecords` — title, description, category, status, amountminor, repetitions, tagsjson, timestamps, deletedat.",
        "ar": "`primaryrecords` — title, description, category, status, amountminor, repetitions, tagsjson, timestamps, deletedat."
      },
      {
        "en": "`usersettings` — singleton row holding theme, language, webhook URL/token, export preference.",
        "ar": "`usersettings` — singleton row holding theme, language, webhook URL/token, export preference."
      },
      {
        "en": "`auditlog` — per-record create/update/delete/restore/archive events with optional JSON payload.",
        "ar": "`auditlog` — per-record create/update/delete/restore/archive events with optional JSON payload."
      },
      {
        "en": "Repository / schema / adapter layer (`tests/product-critical.test.ts`,",
        "ar": "Repository / schema / adapter layer (`tests/product-critical.test.ts`,"
      },
      {
        "en": "Visual / config layer (`tests/product-critical.test.ts`",
        "ar": "Visual / config layer (`tests/product-critical.test.ts`"
      },
      {
        "en": "Test 1 — creating a valid record persists, appears in the list, and writes an audit log entry.",
        "ar": "Test 1 — creating a valid record persists, appears in the list, and writes an audit log entry."
      }
    ],
    "progress": {
      "en": "Classified as a prototype by Dev Stage; evidence and scope remain early-stage.",
      "ar": "Classified as a prototype by Dev Stage; evidence and scope remain early-stage."
    },
    "issues": [
      {
        "en": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.",
        "ar": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace."
      }
    ],
    "suggestions": [
      {
        "en": "Record the next milestone and known blockers in this portfolio document.",
        "ar": "Record the next milestone and known blockers in this portfolio document."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "parent-workspace"
    },
    "source": {
      "workspace": "workspace/hafiz",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "learning"
  },
  {
    "id": "apexyard-dev-hq",
    "slug": "dev-hq",
    "title": {
      "en": "Dev HQ",
      "ar": "مرصد المشاريع"
    },
    "description": {
      "en": "A private Dev HQ workspace combining uptime monitoring, visitor feedback, repository health, performance audits, Arabic/RTL code review, and structured build briefs.",
      "ar": "مساحة خاصة لكل مستخدم تجمع متابعة تشغيل المشاريع وآراء الزوار وصحة المستودعات وتدقيق الأداء وكود الواجهات العربية وكراسات البناء."
    },
    "meta": {
      "en": "Vite • React • TypeScript",
      "ar": "Vite • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://the-dev-hq.vercel.app/",
    "imageSrc": "/projects/dev-hq/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Dev HQ\n\nA project observatory bringing uptime monitoring, visitor feedback, and website checks into one owner workspace.\n\n## Features\n\n- Uptime monitoring\n- Visitor feedback and Telegram alerts\n- Performance, links, and Arabic SEO checks",
      "ar": "# مرصد المشاريع\n\nمرصد يجمع متابعة تشغيل المشاريع وآراء الزوار وفحوص المواقع في مساحة واحدة لصاحب المشاريع.\n\n## الميزات\n\n- متابعة تشغيل المشاريع\n- آراء الزوار وتنبيهات تيليجرام\n- فحوص الأداء والروابط وتهيئة البحث بالعربية"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Uptime monitoring",
        "ar": "متابعة تشغيل المشاريع"
      },
      {
        "en": "Visitor feedback and Telegram alerts",
        "ar": "آراء الزوار وتنبيهات تيليجرام"
      },
      {
        "en": "Performance, links, and Arabic SEO checks",
        "ar": "فحوص الأداء والروابط وتهيئة البحث بالعربية"
      },
      {
        "en": "Repository Health: dependency, security and maintenance insights",
        "ar": "صحة المستودعات: التبعيات والأمان ومؤشرات الصيانة"
      },
      {
        "en": "Mobile and desktop website performance audits",
        "ar": "تدقيق أداء المواقع على الموبايل والكمبيوتر"
      },
      {
        "en": "Arabic and RTL React code auditing",
        "ar": "مراجعة كود React للعربية واتجاه الواجهة"
      },
      {
        "en": "Guided build briefs with saved drafts",
        "ar": "كراسات بناء موجّهة مع حفظ المسودات"
      }
    ],
    "progress": {
      "en": "Live public page reviewed and product screenshots captured on 2026-10-28.",
      "ar": "تمت مراجعة الصفحة العامة والتقاط صور حقيقية للمشروع في ٢٨ أكتوبر ٢٠٢٦."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/dev-hq",
      "last_reviewed": "2026-10-28"
    },
    "primaryCategoryId": "developer",
    "showcasePriority": 0
  },
  {
    "id": "apexyard-yalla-nakol",
    "slug": "yalla-nakol",
    "title": {
      "en": "Yalla Nakol",
      "ar": "يلا ناكل"
    },
    "description": {
      "en": "Organize group food orders, vote on restaurants, collect each person's choices, and review how the bill is split.",
      "ar": "نظّم طلبات الأكل الجماعية وصوّت على المطعم واجمع اختيارات كل شخص وراجع تقسيم الفاتورة."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://yalla-nakoll.vercel.app/",
    "imageSrc": "/projects/yalla-nakol/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Yalla Nakol\n\nOrganize group food orders, vote on restaurants, collect each person's choices, and review how the bill is split.\n\n## Features\n\n- Restaurant voting\n- Individual orders and instructions\n- Shared bill review",
      "ar": "# يلا ناكل\n\nنظّم طلبات الأكل الجماعية وصوّت على المطعم واجمع اختيارات كل شخص وراجع تقسيم الفاتورة.\n\n## الميزات\n\n- تصويت على المطعم\n- طلبات وتعليمات كل شخص\n- مراجعة الفاتورة المشتركة"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Restaurant voting",
        "ar": "تصويت على المطعم"
      },
      {
        "en": "Individual orders and instructions",
        "ar": "طلبات وتعليمات كل شخص"
      },
      {
        "en": "Shared bill review",
        "ar": "مراجعة الفاتورة المشتركة"
      }
    ],
    "progress": {
      "en": "Live public page reviewed and product screenshots captured on 2026-10-28.",
      "ar": "تمت مراجعة الصفحة العامة والتقاط صور حقيقية للمشروع في ٢٨ أكتوبر ٢٠٢٦."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/yalla-nakol",
      "last_reviewed": "2026-10-28"
    },
    "primaryCategoryId": "life"
  },
  {
    "id": "apexyard-harness-atlas",
    "slug": "harness-atlas",
    "title": {
      "en": "Harness Atlas",
      "ar": "أطلس هارنس"
    },
    "description": {
      "en": "An interactive map of the tools, memory, permissions, and other capabilities that make an AI agent work.",
      "ar": "خريطة تفاعلية للأدوات والذاكرة والصلاحيات والقدرات التي تساعد وكيل الذكاء الاصطناعي على العمل."
    },
    "meta": {
      "en": "Vite • React • TypeScript",
      "ar": "Vite • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://harnessatlas.vercel.app/",
    "imageSrc": "/projects/harness-atlas/cover-2026-11-24.webp",
    "galleryImages": [
      "/projects/harness-atlas/map.webp",
      "/projects/harness-atlas/compare.webp",
      "/projects/harness-atlas/mobile.webp"
    ],
    "contentMDX": {
      "en": "# Harness Atlas\n\nAn interactive map of the tools, memory, permissions, and other capabilities that make an AI agent work.\n\n## Features\n\n- Interactive capability map\n- Explore agent hosts and tools\n- Analyze and organize your stack",
      "ar": "# أطلس هارنس\n\nخريطة تفاعلية للأدوات والذاكرة والصلاحيات والقدرات التي تساعد وكيل الذكاء الاصطناعي على العمل.\n\n## الميزات\n\n- خريطة تفاعلية للقدرات\n- استكشاف بيئات الوكلاء وأدواتها\n- تحليل مجموعة أدواتك وتنظيمها"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Interactive capability map",
        "ar": "خريطة تفاعلية للقدرات"
      },
      {
        "en": "Explore agent hosts and tools",
        "ar": "استكشاف بيئات الوكلاء وأدواتها"
      },
      {
        "en": "Analyze and organize your stack",
        "ar": "تحليل مجموعة أدواتك وتنظيمها"
      }
    ],
    "progress": {
      "en": "Live public page reviewed and product screenshots captured on 2026-10-28.",
      "ar": "تمت مراجعة الصفحة العامة والتقاط صور حقيقية للمشروع في ٢٨ أكتوبر ٢٠٢٦."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/harness-atlas",
      "last_reviewed": "2026-10-28"
    },
    "primaryCategoryId": "developer"
  },
  {
    "id": "apexyard-bikheer",
    "slug": "bikheer",
    "title": {
      "en": "Bikheer",
      "ar": "بخير"
    },
    "description": {
      "en": "A calm daily wellbeing journal for water, breaks, movement, sleep, meals, and how you feel.",
      "ar": "دفتر يومي هادئ للمياه والاستراحات والحركة والنوم والأكل وتسجيل إحساسك."
    },
    "meta": {
      "en": "Vite • React • TypeScript",
      "ar": "Vite • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://bikheer.vercel.app/",
    "imageSrc": "/projects/bikheer/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Bikheer\n\nA calm daily wellbeing journal for water, breaks, movement, sleep, meals, and how you feel.\n\n## Features\n\n- Daily timeline and wellbeing logs\n- Routines, circles, and summaries\n- Arabic and English interface",
      "ar": "# بخير\n\nدفتر يومي هادئ للمياه والاستراحات والحركة والنوم والأكل وتسجيل إحساسك.\n\n## الميزات\n\n- خط يومي وتسجيلات للعادات اليومية\n- روتينات ودوائر وملخصات\n- واجهة عربية وإنجليزية"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Daily timeline and wellbeing logs",
        "ar": "خط يومي وتسجيلات للعادات اليومية"
      },
      {
        "en": "Routines, circles, and summaries",
        "ar": "روتينات ودوائر وملخصات"
      },
      {
        "en": "Arabic and English interface",
        "ar": "واجهة عربية وإنجليزية"
      }
    ],
    "progress": {
      "en": "Live public page reviewed and product screenshots captured on 2026-10-28.",
      "ar": "تمت مراجعة الصفحة العامة والتقاط صور حقيقية للمشروع في ٢٨ أكتوبر ٢٠٢٦."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/bikheer",
      "last_reviewed": "2026-10-28"
    },
    "primaryCategoryId": "health"
  },
  {
    "id": "apexyard-lost-island",
    "slug": "lost-island",
    "title": {
      "en": "The Returning Island",
      "ar": "الجزيرة العائدة"
    },
    "description": {
      "en": "A story adventure on the fictional island of Nerida, where exploration, crafts, and shared decisions shape a return home.",
      "ar": "مغامرة قصصية على جزيرة نيريدا الخيالية، يتشكل فيها الرجوع للبيت بالاستكشاف والحِرف والقرارات المشتركة."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://lost-island-zeta.vercel.app/",
    "imageSrc": "/projects/lost-island/cover.webp",
    "galleryImages": [
      "/projects/lost-island/gameplay.webp"
    ],
    "contentMDX": {
      "en": "# The Returning Island\n\nA story adventure on the fictional island of Nerida, where exploration, crafts, and shared decisions shape a return home.\n\n## Features\n\n- Explore illustrated island locations\n- Quests, tides, and local characters\n- Save slots, journal, and achievements",
      "ar": "# الجزيرة العائدة\n\nمغامرة قصصية على جزيرة نيريدا الخيالية، يتشكل فيها الرجوع للبيت بالاستكشاف والحِرف والقرارات المشتركة.\n\n## الميزات\n\n- استكشاف أماكن الجزيرة المصوّرة\n- مهام ومد وجزر وشخصيات محلية\n- خانات حفظ ودفتر وإنجازات"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "Games",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Explore illustrated island locations",
        "ar": "استكشاف أماكن الجزيرة المصوّرة"
      },
      {
        "en": "Quests, tides, and local characters",
        "ar": "مهام ومد وجزر وشخصيات محلية"
      },
      {
        "en": "Save slots, journal, and achievements",
        "ar": "خانات حفظ ودفتر وإنجازات"
      }
    ],
    "progress": {
      "en": "Live public page reviewed and product screenshots captured on 2026-10-28.",
      "ar": "تمت مراجعة الصفحة العامة والتقاط صور حقيقية للمشروع في ٢٨ أكتوبر ٢٠٢٦."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/lost-island",
      "last_reviewed": "2026-10-28"
    },
    "primaryCategoryId": "games"
  },
  {
    "id": "apexyard-meuseum-impossible-journeys",
    "slug": "meuseum-impossible-journeys",
    "title": {
      "en": "The Museum of Impossible Journeys",
      "ar": "متحف الرحلات المستحيلة"
    },
    "description": {
      "en": "An evidence adventure about six museum objects, conflicting records, and the care needed to tell their stories honestly.",
      "ar": "مغامرة أدلة عن ست قطع متحفية وسجلات متعارضة وكيف نحكي قصصها بأمانة."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://meuseum-impossible-journeys.vercel.app/",
    "imageSrc": "/projects/meuseum-impossible-journeys/cover.webp",
    "galleryImages": [
      "/projects/meuseum-impossible-journeys/gameplay.webp"
    ],
    "contentMDX": {
      "en": "# The Museum of Impossible Journeys\n\nAn evidence adventure about six museum objects, conflicting records, and the care needed to tell their stories honestly.\n\n## Features\n\n- Six object dossiers\n- Evidence reading and imagined reconstructions\n- Guided difficulty and save slots",
      "ar": "# متحف الرحلات المستحيلة\n\nمغامرة أدلة عن ست قطع متحفية وسجلات متعارضة وكيف نحكي قصصها بأمانة.\n\n## الميزات\n\n- ستة ملفات لقطع متحفية\n- قراءة الأدلة وإعادة تصورات خيالية\n- مستوى إرشادي وخانات حفظ"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "Games",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Six object dossiers",
        "ar": "ستة ملفات لقطع متحفية"
      },
      {
        "en": "Evidence reading and imagined reconstructions",
        "ar": "قراءة الأدلة وإعادة تصورات خيالية"
      },
      {
        "en": "Guided difficulty and save slots",
        "ar": "مستوى إرشادي وخانات حفظ"
      }
    ],
    "progress": {
      "en": "Live public page reviewed and product screenshots captured on 2026-10-28.",
      "ar": "تمت مراجعة الصفحة العامة والتقاط صور حقيقية للمشروع في ٢٨ أكتوبر ٢٠٢٦."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/meuseum-impossible-journeys",
      "last_reviewed": "2026-10-28"
    },
    "primaryCategoryId": "games"
  },
  {
    "id": "apexyard-mi3ad",
    "slug": "mi3ad",
    "title": {
      "en": "Mi3ad",
      "ar": "ميعاد"
    },
    "description": {
      "en": "Arabic scheduling polls: suggest times, share a link, and find a time that works for everyone in their own timezone.",
      "ar": "استطلاعات مواعيد بالعربي: اقترح أوقات وشارك الرابط واختار الوقت المناسب للجميع بتوقيت كل شخص."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://mi3ad.vercel.app/",
    "imageSrc": "/projects/mi3ad/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Mi3ad\n\nArabic scheduling polls: suggest times, share a link, and find a time that works for everyone in their own timezone.\n\n## Features\n\n- Account-free scheduling polls\n- Timezone-aware time choices\n- Live votes and availability",
      "ar": "# ميعاد\n\nاستطلاعات مواعيد بالعربي: اقترح أوقات وشارك الرابط واختار الوقت المناسب للجميع بتوقيت كل شخص.\n\n## الميزات\n\n- استطلاعات مواعيد دون حساب\n- مواعيد حسب المنطقة الزمنية\n- أصوات وتوافر لحظي"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Account-free scheduling polls",
        "ar": "استطلاعات مواعيد دون حساب"
      },
      {
        "en": "Timezone-aware time choices",
        "ar": "مواعيد حسب المنطقة الزمنية"
      },
      {
        "en": "Live votes and availability",
        "ar": "أصوات وتوافر لحظي"
      }
    ],
    "progress": {
      "en": "Live public page reviewed and product screenshots captured on 2026-10-28.",
      "ar": "تمت مراجعة الصفحة العامة والتقاط صور حقيقية للمشروع في ٢٨ أكتوبر ٢٠٢٦."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/mi3ad",
      "last_reviewed": "2026-10-28"
    },
    "primaryCategoryId": "community",
    "mergedInto": {
      "projectSlug": "monasabati"
    }
  },
  {
    "id": "apexyard-dayra",
    "slug": "dayra",
    "title": {
      "en": "Dayra",
      "ar": "دايرة"
    },
    "description": {
      "en": "An invitation-only space for a community to coordinate needs, shifts, and shared decisions.",
      "ar": "مساحة بالدعوة فقط لتنسيق احتياجات المجموعة والورديات والقرارات المشتركة."
    },
    "meta": {
      "en": "Vite • React • TypeScript",
      "ar": "Vite • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://al-dayra.vercel.app/",
    "imageSrc": "/projects/dayra/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Dayra\n\nAn invitation-only space for a community to coordinate needs, shifts, and shared decisions.\n\n## Features\n\n- Private community circles\n- Shared needs and shifts\n- Arabic and English landing page",
      "ar": "# دايرة\n\nمساحة بالدعوة فقط لتنسيق احتياجات المجموعة والورديات والقرارات المشتركة.\n\n## الميزات\n\n- دوائر خاصة للمجموعات\n- احتياجات وورديات مشتركة\n- صفحة عربية وإنجليزية"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Private community circles",
        "ar": "دوائر خاصة للمجموعات"
      },
      {
        "en": "Shared needs and shifts",
        "ar": "احتياجات وورديات مشتركة"
      },
      {
        "en": "Arabic and English landing page",
        "ar": "صفحة عربية وإنجليزية"
      }
    ],
    "progress": {
      "en": "Live public page reviewed and product screenshots captured on 2026-10-28.",
      "ar": "تمت مراجعة الصفحة العامة والتقاط صور حقيقية للمشروع في ٢٨ أكتوبر ٢٠٢٦."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/dayra",
      "last_reviewed": "2026-10-28"
    },
    "primaryCategoryId": "community"
  },
  {
    "id": "apexyard-stollen-constillation",
    "slug": "stollen-constillation",
    "title": {
      "en": "The Stolen Constellations",
      "ar": "الكوكبات المسروقة"
    },
    "description": {
      "en": "A celestial navigation mystery: the stars remain, but their map is missing.",
      "ar": "لغز في الملاحة السماوية: النجوم ما زالت موجودة، لكن خريطتها مفقودة."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://stollen-constillation.vercel.app/",
    "imageSrc": "/projects/stollen-constillation/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# The Stolen Constellations\n\nA celestial navigation mystery: the stars remain, but their map is missing.\n\n## Features\n\n- Celestial navigation mystery\n- Three local save slots\n- Language and theme controls",
      "ar": "# الكوكبات المسروقة\n\nلغز في الملاحة السماوية: النجوم ما زالت موجودة، لكن خريطتها مفقودة.\n\n## الميزات\n\n- لغز ملاحة سماوية\n- ثلاث خانات حفظ محلية\n- اختيار اللغة والمظهر"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "Games",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Celestial navigation mystery",
        "ar": "لغز ملاحة سماوية"
      },
      {
        "en": "Three local save slots",
        "ar": "ثلاث خانات حفظ محلية"
      },
      {
        "en": "Language and theme controls",
        "ar": "اختيار اللغة والمظهر"
      }
    ],
    "progress": {
      "en": "Live public page reviewed and product screenshots captured on 2026-10-28.",
      "ar": "تمت مراجعة الصفحة العامة والتقاط صور حقيقية للمشروع في ٢٨ أكتوبر ٢٠٢٦."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/stollen-constillation",
      "last_reviewed": "2026-10-28"
    },
    "primaryCategoryId": "games"
  },
  {
    "id": "apexyard-minasat-nashr",
    "slug": "minasat-nashr",
    "mergedInto": {
      "projectSlug": "growth-kit",
      "mergedAt": "2026-12-01"
    },
    "title": {
      "en": "Minasat",
      "ar": "منصات"
    },
    "description": {
      "en": "An Arabic directory of product launch platforms with audience filters, dated information, and a personal launch plan.",
      "ar": "دليل عربي لمنصات إطلاق المنتجات مع تصفية الجمهور ومعلومات مؤرخة وخطة إطلاق شخصية."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://minasat-nashr.vercel.app/",
    "imageSrc": "/projects/minasat-nashr/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Minasat\n\nAn Arabic directory of product launch platforms with audience filters, dated information, and a personal launch plan.\n\n## Features\n\n- Curated launch-platform directory\n- Audience and pricing filters\n- Build a launch plan",
      "ar": "# منصات\n\nدليل عربي لمنصات إطلاق المنتجات مع تصفية الجمهور ومعلومات مؤرخة وخطة إطلاق شخصية.\n\n## الميزات\n\n- دليل منسّق لمنصات الإطلاق\n- تصفية الجمهور والتكلفة\n- تجميع خطة إطلاق"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Curated launch-platform directory",
        "ar": "دليل منسّق لمنصات الإطلاق"
      },
      {
        "en": "Audience and pricing filters",
        "ar": "تصفية الجمهور والتكلفة"
      },
      {
        "en": "Build a launch plan",
        "ar": "تجميع خطة إطلاق"
      }
    ],
    "progress": {
      "en": "Live public page reviewed and product screenshots captured on 2026-10-28.",
      "ar": "تمت مراجعة الصفحة العامة والتقاط صور حقيقية للمشروع في ٢٨ أكتوبر ٢٠٢٦."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/minasat-nashr",
      "last_reviewed": "2026-10-28"
    },
    "primaryCategoryId": "creative"
  },
  {
    "id": "apexyard-cork-shot",
    "slug": "cork-shot",
    "title": {
      "en": "CorkShot",
      "ar": "كورك شوت"
    },
    "description": {
      "en": "A flick-to-shoot puzzle game: bounce corks into targets and chain blasts across levels and challenges.",
      "ar": "لعبة ألغاز تصويب بالسحب: وجّه الفلين نحو الأهداف واستغل الارتدادات والانفجارات المتتابعة."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://cork-shot.vercel.app/",
    "imageSrc": "/projects/cork-shot/cover.webp",
    "galleryImages": [
      "/projects/cork-shot/gameplay.webp"
    ],
    "contentMDX": {
      "en": "# CorkShot\n\nA flick-to-shoot puzzle game: bounce corks into targets and chain blasts across levels and challenges.\n\n## Features\n\n- Flick and bounce target puzzles\n- Levels, daily challenges, and drills\n- Level editor and watchable demo",
      "ar": "# كورك شوت\n\nلعبة ألغاز تصويب بالسحب: وجّه الفلين نحو الأهداف واستغل الارتدادات والانفجارات المتتابعة.\n\n## الميزات\n\n- ألغاز تصويب وارتداد\n- مراحل وتحديات يومية وتدريبات\n- محرر مراحل وعرض تجريبي"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "Games",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Flick and bounce target puzzles",
        "ar": "ألغاز تصويب وارتداد"
      },
      {
        "en": "Levels, daily challenges, and drills",
        "ar": "مراحل وتحديات يومية وتدريبات"
      },
      {
        "en": "Level editor and watchable demo",
        "ar": "محرر مراحل وعرض تجريبي"
      }
    ],
    "progress": {
      "en": "Live public page reviewed and product screenshots captured on 2026-10-28.",
      "ar": "تمت مراجعة الصفحة العامة والتقاط صور حقيقية للمشروع في ٢٨ أكتوبر ٢٠٢٦."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/cork-shot",
      "last_reviewed": "2026-10-28"
    },
    "primaryCategoryId": "games"
  },
  {
    "id": "apexyard-wazin",
    "slug": "wazin",
    "title": {
      "en": "Wazin",
      "ar": "وازن"
    },
    "description": {
      "en": "A personal planning workspace for understanding what your money needs to cover, based on your own records.",
      "ar": "مساحة تخطيط شخصي لفهم ما يحتاج مالك لتغطيته بناءً على سجلاتك."
    },
    "meta": {
      "en": "Next.js • React • TypeScript",
      "ar": "Next.js • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://wazzin.vercel.app/",
    "imageSrc": "/projects/wazin/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Wazin\n\nA personal planning workspace for understanding what your money needs to cover, based on your own records.\n\n## Features\n\n- Personal money planning\n- Account sign-in and plan setup\n- Arabic and English",
      "ar": "# وازن\n\nمساحة تخطيط شخصي لفهم ما يحتاج مالك لتغطيته بناءً على سجلاتك.\n\n## الميزات\n\n- تخطيط المال الشخصي\n- تسجيل الدخول وإعداد الخطة\n- العربية والإنجليزية"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Next.js",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Personal money planning",
        "ar": "تخطيط المال الشخصي"
      },
      {
        "en": "Account sign-in and plan setup",
        "ar": "تسجيل الدخول وإعداد الخطة"
      },
      {
        "en": "Arabic and English",
        "ar": "العربية والإنجليزية"
      }
    ],
    "progress": {
      "en": "Live public page reviewed and product screenshots captured on 2026-10-28.",
      "ar": "تمت مراجعة الصفحة العامة والتقاط صور حقيقية للمشروع في ٢٨ أكتوبر ٢٠٢٦."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/wazin",
      "last_reviewed": "2026-10-28"
    },
    "primaryCategoryId": "finance"
  },
  {
    "id": "apexyard-old-market",
    "slug": "old-market",
    "title": {
      "en": "The Old Market",
      "ar": "السوق القديم"
    },
    "description": {
      "en": "Ten specialist market studios for comparing specifications, reviewing clear quotes, and preparing orders.",
      "ar": "عشرة استوديوهات متخصصة لمقارنة المواصفات ومراجعة عروض الأسعار الواضحة وتجهيز الطلبات."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://old-market.vercel.app/",
    "imageSrc": "/projects/old-market/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# The Old Market\n\nTen specialist market studios for comparing specifications, reviewing clear quotes, and preparing orders.\n\n## Features\n\n- Specialist product studios\n- Specification and quote review\n- Catalogue, cart, and orders",
      "ar": "# السوق القديم\n\nعشرة استوديوهات متخصصة لمقارنة المواصفات ومراجعة عروض الأسعار الواضحة وتجهيز الطلبات.\n\n## الميزات\n\n- استوديوهات منتجات متخصصة\n- مراجعة المواصفات وعروض الأسعار\n- كتالوج وسلة وطلبات"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Specialist product studios",
        "ar": "استوديوهات منتجات متخصصة"
      },
      {
        "en": "Specification and quote review",
        "ar": "مراجعة المواصفات وعروض الأسعار"
      },
      {
        "en": "Catalogue, cart, and orders",
        "ar": "كتالوج وسلة وطلبات"
      }
    ],
    "progress": {
      "en": "Live public page reviewed and product screenshots captured on 2026-10-28.",
      "ar": "تمت مراجعة الصفحة العامة والتقاط صور حقيقية للمشروع في ٢٨ أكتوبر ٢٠٢٦."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/old-market",
      "last_reviewed": "2026-10-28"
    },
    "primaryCategoryId": "business"
  },
  {
    "id": "apexyard-workbench",
    "slug": "workbench",
    "title": {
      "en": "Workbench",
      "ar": "ورك بنش"
    },
    "description": {
      "en": "One workspace for sales, support, inventory, onboarding, spending, and product feedback, with a public test workspace.",
      "ar": "مساحة واحدة للمبيعات والدعم والمخزون والتهيئة والمصروفات وآراء المستخدمين، مع مساحة تجربة عامة."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://bench4work.vercel.app/",
    "imageSrc": "/projects/workbench/cover.webp",
    "galleryImages": [
      "/projects/workbench/demo.webp"
    ],
    "contentMDX": {
      "en": "# Workbench\n\nOne workspace for sales, support, inventory, onboarding, spending, and product feedback, with a public test workspace.\n\n## Features\n\n- Six operations modules\n- Shared roles and change history\n- Public demo with fictional data",
      "ar": "# ورك بنش\n\nمساحة واحدة للمبيعات والدعم والمخزون والتهيئة والمصروفات وآراء المستخدمين، مع مساحة تجربة عامة.\n\n## الميزات\n\n- ست وحدات تشغيل\n- أدوار وسجل تغييرات مشترك\n- عرض تجريبي ببيانات خيالية"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Six operations modules",
        "ar": "ست وحدات تشغيل"
      },
      {
        "en": "Shared roles and change history",
        "ar": "أدوار وسجل تغييرات مشترك"
      },
      {
        "en": "Public demo with fictional data",
        "ar": "عرض تجريبي ببيانات خيالية"
      }
    ],
    "progress": {
      "en": "Live public page reviewed and product screenshots captured on 2026-10-28.",
      "ar": "تمت مراجعة الصفحة العامة والتقاط صور حقيقية للمشروع في ٢٨ أكتوبر ٢٠٢٦."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/workbench",
      "last_reviewed": "2026-10-28"
    },
    "primaryCategoryId": "business",
    "showcasePriority": 0
  },
  {
    "id": "apexyard-lab-by-lab",
    "slug": "lab-by-lab",
    "title": {
      "en": "Taalam Lab",
      "ar": "تعلم لاب"
    },
    "description": {
      "en": "Ten interactive learning labs covering measurement, probability, vectors, proofs, language, logic, and maps.",
      "ar": "عشرة معامل تعليمية تفاعلية للقياس والاحتمالات والمتجهات والبراهين واللغة والمنطق والخرائط."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://lab-by-lab.vercel.app/",
    "imageSrc": "/projects/lab-by-lab/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Taalam Lab\n\nTen interactive learning labs covering measurement, probability, vectors, proofs, language, logic, and maps.\n\n## Features\n\n- Ten bilingual learning labs\n- Visible assumptions and explanations\n- Local browser storage",
      "ar": "# تعلم لاب\n\nعشرة معامل تعليمية تفاعلية للقياس والاحتمالات والمتجهات والبراهين واللغة والمنطق والخرائط.\n\n## الميزات\n\n- عشرة معامل تعليمية باللغتين\n- افتراضات وشروحات واضحة\n- حفظ محلي في المتصفح"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Ten bilingual learning labs",
        "ar": "عشرة معامل تعليمية باللغتين"
      },
      {
        "en": "Visible assumptions and explanations",
        "ar": "افتراضات وشروحات واضحة"
      },
      {
        "en": "Local browser storage",
        "ar": "حفظ محلي في المتصفح"
      }
    ],
    "progress": {
      "en": "Live public page reviewed and product screenshots captured on 2026-10-28.",
      "ar": "تمت مراجعة الصفحة العامة والتقاط صور حقيقية للمشروع في ٢٨ أكتوبر ٢٠٢٦."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/lab-by-lab",
      "last_reviewed": "2026-10-28"
    },
    "primaryCategoryId": "learning"
  },
  {
    "id": "apexyard-musharreh-elcode",
    "slug": "musharreh-elcode",
    "title": {
      "en": "Musharreh Elcode",
      "ar": "مشرّح الكود"
    },
    "description": {
      "en": "An Arabic and RTL code review lab presenting source-linked diagnoses, evidence, and verified fixes.",
      "ar": "مختبر مراجعة للكود العربي واتجاه RTL يعرض تشخيصات مرتبطة بالمصدر وأدلة وإصلاحات متحققًا منها."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://musharreh-elcode.vercel.app/",
    "imageSrc": "/projects/musharreh-elcode/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Musharreh Elcode\n\nAn Arabic and RTL code review lab presenting source-linked diagnoses, evidence, and verified fixes.\n\n## Features\n\n- Arabic and RTL review patterns\n- Code inspection lab\n- Open evaluation set and setup docs",
      "ar": "# مشرّح الكود\n\nمختبر مراجعة للكود العربي واتجاه RTL يعرض تشخيصات مرتبطة بالمصدر وأدلة وإصلاحات متحققًا منها.\n\n## الميزات\n\n- أنماط مراجعة العربية واتجاه RTL\n- مختبر لفحص الكود\n- مجموعة تقييم مفتوحة ودليل تركيب"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Arabic and RTL review patterns",
        "ar": "أنماط مراجعة العربية واتجاه RTL"
      },
      {
        "en": "Code inspection lab",
        "ar": "مختبر لفحص الكود"
      },
      {
        "en": "Open evaluation set and setup docs",
        "ar": "مجموعة تقييم مفتوحة ودليل تركيب"
      }
    ],
    "progress": {
      "en": "Live public page reviewed and product screenshots captured on 2026-10-28.",
      "ar": "تمت مراجعة الصفحة العامة والتقاط صور حقيقية للمشروع في ٢٨ أكتوبر ٢٠٢٦."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/musharreh-elcode",
      "last_reviewed": "2026-10-28"
    },
    "primaryCategoryId": "developer"
  },
  {
    "id": "apexyard-radar",
    "slug": "radar",
    "title": {
      "en": "Radar",
      "ar": "الرادار"
    },
    "description": {
      "en": "A quiet daily technology reading workspace with source filters, saved items, interests, and opportunities.",
      "ar": "مساحة هادئة لقراءة نشرة التقنية اليومية مع تصفية المصادر والمحفوظات والاهتمامات والفرص."
    },
    "meta": {
      "en": "Vite • React • TypeScript",
      "ar": "Vite • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://raddarr.vercel.app/",
    "imageSrc": "/projects/radar/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Radar\n\nA quiet daily technology reading workspace with source filters, saved items, interests, and opportunities.\n\n## Features\n\n- Four-source daily digest interface\n- Saved items, folders, and interests\n- Local personal workspace",
      "ar": "# الرادار\n\nمساحة هادئة لقراءة نشرة التقنية اليومية مع تصفية المصادر والمحفوظات والاهتمامات والفرص.\n\n## الميزات\n\n- واجهة نشرة يومية من أربعة مصادر\n- محفوظات ومجلدات واهتمامات\n- مساحة شخصية محلية"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Four-source daily digest interface",
        "ar": "واجهة نشرة يومية من أربعة مصادر"
      },
      {
        "en": "Saved items, folders, and interests",
        "ar": "محفوظات ومجلدات واهتمامات"
      },
      {
        "en": "Local personal workspace",
        "ar": "مساحة شخصية محلية"
      }
    ],
    "progress": {
      "en": "Live public page reviewed and product screenshots captured on 2026-10-28.",
      "ar": "تمت مراجعة الصفحة العامة والتقاط صور حقيقية للمشروع في ٢٨ أكتوبر ٢٠٢٦."
    },
    "issues": [
      {
        "en": "The daily feed was empty during the visual review; content fetching was not verified.",
        "ar": "كانت النشرة اليومية فارغة أثناء المراجعة البصرية؛ لم يتم التحقق من جلب المحتوى."
      }
    ],
    "suggestions": [],
    "source": {
      "workspace": "workspace/radar",
      "last_reviewed": "2026-10-28"
    },
    "primaryCategoryId": "productivity"
  },
  {
    "id": "apexyard-last-recipe",
    "slug": "last-recipe",
    "title": {
      "en": "The Last Recipe",
      "ar": "الوصفة الأخيرة"
    },
    "description": {
      "en": "A family culinary investigation that follows a shared dish through a story of memory and discovery.",
      "ar": "تحقيق قصصي عائلي يتتبع طبقًا مشتركًا في رحلة من الذكريات والاكتشاف."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://last-recipe.vercel.app/",
    "imageSrc": "/projects/last-recipe/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# The Last Recipe\n\nA family culinary investigation that follows a shared dish through a story of memory and discovery.\n\n## Features\n\n- Story-led culinary mystery\n- Difficulty and seed controls\n- Three save slots",
      "ar": "# الوصفة الأخيرة\n\nتحقيق قصصي عائلي يتتبع طبقًا مشتركًا في رحلة من الذكريات والاكتشاف.\n\n## الميزات\n\n- لغز طهي قائم على القصة\n- اختيار الصعوبة والبذرة\n- ثلاث خانات حفظ"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "Games",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Story-led culinary mystery",
        "ar": "لغز طهي قائم على القصة"
      },
      {
        "en": "Difficulty and seed controls",
        "ar": "اختيار الصعوبة والبذرة"
      },
      {
        "en": "Three save slots",
        "ar": "ثلاث خانات حفظ"
      }
    ],
    "progress": {
      "en": "Live public page reviewed and product screenshots captured on 2026-10-28.",
      "ar": "تمت مراجعة الصفحة العامة والتقاط صور حقيقية للمشروع في ٢٨ أكتوبر ٢٠٢٦."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/last-recipe",
      "last_reviewed": "2026-10-28"
    },
    "primaryCategoryId": "games"
  },
  {
    "id": "apexyard-fihrist",
    "slug": "fihrist",
    "title": {
      "en": "Fihrist",
      "ar": "فِهرست"
    },
    "description": {
      "en": "A bookmark library for collecting links, organizing shelves, and checking which saved pages still work.",
      "ar": "مكتبة روابط لحفظ الصفحات وتنظيم الرفوف وفحص الروابط التي ما زالت تعمل."
    },
    "meta": {
      "en": "Vite • React • TypeScript",
      "ar": "Vite • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://fihristy.vercel.app/",
    "imageSrc": "/projects/fihrist/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Fihrist\n\nA bookmark library for collecting links, organizing shelves, and checking which saved pages still work.\n\n## Features\n\n- Bookmark shelves and collections\n- Link-health review\n- Guest mode and account sync",
      "ar": "# فِهرست\n\nمكتبة روابط لحفظ الصفحات وتنظيم الرفوف وفحص الروابط التي ما زالت تعمل.\n\n## الميزات\n\n- رفوف ومجموعات روابط\n- مراجعة صحة الروابط\n- وضع ضيف ومزامنة بالحساب"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Bookmark shelves and collections",
        "ar": "رفوف ومجموعات روابط"
      },
      {
        "en": "Link-health review",
        "ar": "مراجعة صحة الروابط"
      },
      {
        "en": "Guest mode and account sync",
        "ar": "وضع ضيف ومزامنة بالحساب"
      }
    ],
    "progress": {
      "en": "Live public page reviewed and product screenshots captured on 2026-10-28.",
      "ar": "تمت مراجعة الصفحة العامة والتقاط صور حقيقية للمشروع في ٢٨ أكتوبر ٢٠٢٦."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/fihrist",
      "last_reviewed": "2026-10-28"
    },
    "repository": {
      "branch": "main",
      "sync": "github",
      "github": "https://github.com/Hany-R-Mahmoud/fihrist"
    },
    "primaryCategoryId": "productivity"
  },
  {
    "id": "apexyard-tools-lab",
    "slug": "tools-lab",
    "title": {
      "en": "Tools Lab",
      "ar": "مختبر الأدوات"
    },
    "description": {
      "en": "Ten local tools for text direction, cutting layouts, measurements, timecodes, printing, geometry, and route privacy.",
      "ar": "عشر أدوات محلية لاتجاه النص وتخطيط التقطيع والقياسات والتايم كود والطباعة والهندسة وخصوصية المسارات."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://lab4tools.vercel.app/",
    "imageSrc": "/projects/tools-lab/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Tools Lab\n\nTen local tools for text direction, cutting layouts, measurements, timecodes, printing, geometry, and route privacy.\n\n## Features\n\n- Ten precision utilities\n- Browser-local file processing\n- Arabic and English",
      "ar": "# مختبر الأدوات\n\nعشر أدوات محلية لاتجاه النص وتخطيط التقطيع والقياسات والتايم كود والطباعة والهندسة وخصوصية المسارات.\n\n## الميزات\n\n- عشر أدوات دقيقة\n- معالجة الملفات محليًا في المتصفح\n- العربية والإنجليزية"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Ten precision utilities",
        "ar": "عشر أدوات دقيقة"
      },
      {
        "en": "Browser-local file processing",
        "ar": "معالجة الملفات محليًا في المتصفح"
      },
      {
        "en": "Arabic and English",
        "ar": "العربية والإنجليزية"
      }
    ],
    "progress": {
      "en": "Live public page reviewed and product screenshots captured on 2026-10-28.",
      "ar": "تمت مراجعة الصفحة العامة والتقاط صور حقيقية للمشروع في ٢٨ أكتوبر ٢٠٢٦."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/tools-lab",
      "last_reviewed": "2026-10-28"
    },
    "primaryCategoryId": "productivity"
  },
  {
    "id": "apexyard-ateleet-10",
    "slug": "ateleet-10",
    "title": {
      "en": "Atelier Ten",
      "ar": "أتيليه عشرة"
    },
    "description": {
      "en": "Ten creative studios for motion, audio, patterns, color, print, and stop-frame planning, saved locally in the browser.",
      "ar": "عشرة استوديوهات للإبداع في الحركة والصوت والنقوش والألوان والطباعة وتخطيط الكادرات، مع حفظ محلي في المتصفح."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://ateleet-10.vercel.app/",
    "imageSrc": "/projects/ateleet-10/cover.webp",
    "galleryImages": [
      "/projects/ateleet-10/studio.webp"
    ],
    "contentMDX": {
      "en": "# Atelier Ten\n\nTen creative studios for motion, audio, patterns, color, print, and stop-frame planning, saved locally in the browser.\n\n## Features\n\n- Ten creative studios\n- Studio examples and export formats\n- Local projects without file uploads",
      "ar": "# أتيليه عشرة\n\nعشرة استوديوهات للإبداع في الحركة والصوت والنقوش والألوان والطباعة وتخطيط الكادرات، مع حفظ محلي في المتصفح.\n\n## الميزات\n\n- عشرة استوديوهات إبداعية\n- أمثلة وصيغ تصدير لكل استوديو\n- مشاريع محلية دون رفع ملفات"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Ten creative studios",
        "ar": "عشرة استوديوهات إبداعية"
      },
      {
        "en": "Studio examples and export formats",
        "ar": "أمثلة وصيغ تصدير لكل استوديو"
      },
      {
        "en": "Local projects without file uploads",
        "ar": "مشاريع محلية دون رفع ملفات"
      }
    ],
    "progress": {
      "en": "Live public page reviewed and product screenshots captured on 2026-10-28.",
      "ar": "تمت مراجعة الصفحة العامة والتقاط صور حقيقية للمشروع في ٢٨ أكتوبر ٢٠٢٦."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/ateleet-10",
      "last_reviewed": "2026-10-28"
    },
    "primaryCategoryId": "creative",
    "showcasePriority": 0
  },
  {
    "id": "apexyard-ashwai",
    "slug": "ashwai",
    "title": {
      "en": "Ashwai",
      "ar": "عشوائي"
    },
    "description": {
      "en": "A party game of unpredictable challenges, confidence and risk, with solo and shared-device play.",
      "ar": "لعبة للّمة بتحديات متغيرة وثقة ومخاطرة، للعب الفردي أو على جهاز واحد."
    },
    "meta": {
      "en": "Vite • React • TypeScript",
      "ar": "Vite • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://ashwa2i.vercel.app/",
    "imageSrc": "/projects/ashwai/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Ashwai\n\nA party game of unpredictable challenges, confidence and risk, with solo and shared-device play.",
      "ar": "# عشوائي\n\nلعبة للّمة بتحديات متغيرة وثقة ومخاطرة، للعب الفردي أو على جهاز واحد."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "games"
  },
  {
    "id": "apexyard-sayyad-execution-hub",
    "slug": "sayyad-execution-hub",
    "title": {
      "en": "Sayyad",
      "ar": "صيّاد"
    },
    "description": {
      "en": "A follow-up workspace for tracking leads and the next action, with email-code sign-in.",
      "ar": "مساحة لمتابعة العملاء المحتملين والخطوة الجاية، مع دخول بكود عبر البريد."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://sayyad-execution-hub.vercel.app/",
    "imageSrc": "/projects/sayyad-execution-hub/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Sayyad\n\nA follow-up workspace for tracking leads and the next action, with email-code sign-in.",
      "ar": "# صيّاد\n\nمساحة لمتابعة العملاء المحتملين والخطوة الجاية، مع دخول بكود عبر البريد."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "business"
  },
  {
    "id": "apexyard-daftar-haraka",
    "slug": "daftar-haraka",
    "title": {
      "en": "Movement Notebook",
      "ar": "دفتر الحركة"
    },
    "description": {
      "en": "Ten bilingual tools for movement preparation, equipment notes and clear communication.",
      "ar": "عشر أدوات بالعربي والإنجليزي لتجهيز الحركة وتسجيل إعدادات الأدوات والتواصل الواضح."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://daftar-haraka.vercel.app/",
    "imageSrc": "/projects/daftar-haraka/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Movement Notebook\n\nTen bilingual tools for movement preparation, equipment notes and clear communication.",
      "ar": "# دفتر الحركة\n\nعشر أدوات بالعربي والإنجليزي لتجهيز الحركة وتسجيل إعدادات الأدوات والتواصل الواضح."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "health"
  },
  {
    "id": "apexyard-meshwary",
    "slug": "meshwary",
      "progress": {
        "en": "Offline visits and story previews are in private review.",
        "ar": "الزيارات من غير نت ومعاينة القصة في مراجعة خاصة."
      },
    "title": {
      "en": "Meshwary",
      "ar": "مشواري"
    },
    "description": {
      "en": "A personal trip workspace for places, daily routes, packing and travel notes, with an offline library.",
      "ar": "مساحة شخصية للأماكن وخطط اليوم وتجهيز الشنطة وملاحظات السفر، بمكتبة تعمل بدون اتصال."
    },
    "meta": {
      "en": "Vite • React • TypeScript",
      "ar": "Vite • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://mesh-wary.vercel.app/",
    "imageSrc": "/projects/meshwary/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Meshwary\n\nA personal trip workspace for places, daily routes, packing and travel notes, with an offline library.",
      "ar": "# مشواري\n\nمساحة شخصية للأماكن وخطط اليوم وتجهيز الشنطة وملاحظات السفر، بمكتبة تعمل بدون اتصال."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "community"
  },
  {
    "id": "apexyard-productivity-tool",
    "slug": "productivity-tool",
    "title": {
      "en": "Productivity Lab",
      "ar": "معمل الإنتاجية"
    },
    "description": {
      "en": "Ten focused workshop tools for handoffs, planning and precise calculations across creative and technical work.",
      "ar": "عشر أدوات متخصصة للتسليم والتخطيط والحسابات الدقيقة في الشغل الإبداعي والتقني."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://tools4productivity.vercel.app/",
    "imageSrc": "/projects/productivity-tool/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Productivity Lab\n\nTen focused workshop tools for handoffs, planning and precise calculations across creative and technical work.",
      "ar": "# معمل الإنتاجية\n\nعشر أدوات متخصصة للتسليم والتخطيط والحسابات الدقيقة في الشغل الإبداعي والتقني."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "productivity"
  },
  {
    "id": "apexyard-financial-ateleet",
    "slug": "financial-ateleet",
    "title": {
      "en": "Ledger Atelier",
      "ar": "أتيليه الدفاتر"
    },
    "description": {
      "en": "Ten bilingual recordkeeping tools for margins, fees, deposits, royalties and clear financial calculations.",
      "ar": "عشر أدوات بالعربي والإنجليزي للهوامش والرسوم والعربون والحقوق والحسابات المالية الواضحة."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://financial-ateleet.vercel.app/",
    "imageSrc": "/projects/financial-ateleet/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Ledger Atelier\n\nTen bilingual recordkeeping tools for margins, fees, deposits, royalties and clear financial calculations.",
      "ar": "# أتيليه الدفاتر\n\nعشر أدوات بالعربي والإنجليزي للهوامش والرسوم والعربون والحقوق والحسابات المالية الواضحة."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "finance"
  },
  {
    "id": "apexyard-lifestyle-ateleet",
    "slug": "lifestyle-ateleet",
    "title": {
      "en": "Lifestyle Atelier",
      "ar": "دفاتر أتيليه"
    },
    "description": {
      "en": "A collection of ten craft and hobby notebooks for measurements, experiments and personal observations.",
      "ar": "مجموعة من عشر كراسات للحرف والهوايات، للقياسات والتجارب والملاحظات الشخصية."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://lifestyle-ateleet.vercel.app/",
    "imageSrc": "/projects/lifestyle-ateleet/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Lifestyle Atelier\n\nA collection of ten craft and hobby notebooks for measurements, experiments and personal observations.",
      "ar": "# دفاتر أتيليه\n\nمجموعة من عشر كراسات للحرف والهوايات، للقياسات والتجارب والملاحظات الشخصية."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "life"
  },
  {
    "id": "apexyard-social-ateleet",
    "slug": "social-ateleet",
    "title": {
      "en": "Al Mashaa",
      "ar": "المشاع"
    },
    "description": {
      "en": "Ten small-group coordination tools for shared decisions, participation and community work.",
      "ar": "عشر أدوات لتنسيق المجموعات الصغيرة والقرارات المشتركة والمشاركة والعمل المجتمعي."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://social-ateleet.vercel.app/",
    "imageSrc": "/projects/social-ateleet/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Al Mashaa\n\nTen small-group coordination tools for shared decisions, participation and community work.",
      "ar": "# المشاع\n\nعشر أدوات لتنسيق المجموعات الصغيرة والقرارات المشتركة والمشاركة والعمل المجتمعي."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "community"
  },
  {
    "id": "apexyard-pillar-pace",
    "slug": "pillar-pace",
    "title": {
      "en": "PillarPace",
      "ar": "توازن الأعمدة"
    },
    "description": {
      "en": "A stone-pillar balance game with difficulty levels, daily seeds, a sandbox and a watchable demo.",
      "ar": "لعبة لتوازن الأعمدة الحجرية بمستويات صعوبة وتحدٍ يومي ومساحة تجريب وعرض توضيحي."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://pillar-pace.vercel.app/",
    "imageSrc": "/projects/pillar-pace/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# PillarPace\n\nA stone-pillar balance game with difficulty levels, daily seeds, a sandbox and a watchable demo.",
      "ar": "# توازن الأعمدة\n\nلعبة لتوازن الأعمدة الحجرية بمستويات صعوبة وتحدٍ يومي ومساحة تجريب وعرض توضيحي."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "games"
  },
  {
    "id": "apexyard-zakerat-alkholod",
    "slug": "zakerat-alkholod",
    "title": {
      "en": "Zakerat Al Kholod",
      "ar": "ذاكرة الخلود"
    },
    "description": {
      "en": "An agent-memory experiment with browser-side encryption, portable records and Arweave receipts.",
      "ar": "تجربة لذاكرة الوكلاء بتشفير داخل المتصفح وسجلات قابلة للنقل وإيصالات على Arweave."
    },
    "meta": {
      "en": "Vite • React • TypeScript",
      "ar": "Vite • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://zakerat-alkholod.vercel.app/",
    "imageSrc": "/projects/zakerat-alkholod/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Zakerat Al Kholod\n\nAn agent-memory experiment with browser-side encryption, portable records and Arweave receipts.",
      "ar": "# ذاكرة الخلود\n\nتجربة لذاكرة الوكلاء بتشفير داخل المتصفح وسجلات قابلة للنقل وإيصالات على Arweave."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "developer"
  },
  {
    "id": "apexyard-tajheez",
    "slug": "tajheez",
    "title": {
      "en": "Tajheez",
      "ar": "تجهيز"
    },
    "description": {
      "en": "A release workbench for organizing evidence, blockers, schemas, mock data and reproducible issues.",
      "ar": "مساحة لتجهيز الإصدارات وتنظيم أدلتها وعوائقها ومخططاتها وبيانات التجربة وخطوات إعادة المشاكل."
    },
    "meta": {
      "en": "Vite • React • TypeScript",
      "ar": "Vite • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://tajjheez.vercel.app/",
    "imageSrc": "/projects/tajheez/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Tajheez\n\nA release workbench for organizing evidence, blockers, schemas, mock data and reproducible issues.",
      "ar": "# تجهيز\n\nمساحة لتجهيز الإصدارات وتنظيم أدلتها وعوائقها ومخططاتها وبيانات التجربة وخطوات إعادة المشاكل."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "developer"
  },
  {
    "id": "apexyard-mozakarti",
    "slug": "mozakarti",
      "progress": {
        "en": "Quiz imports and linked review are in private review.",
        "ar": "استيراد الأسئلة وربطها بالمراجعة في مراجعة خاصة."
      },
    "title": {
      "en": "Mozakarti",
      "ar": "مذاكرتي"
    },
    "description": {
      "en": "A personal learning space with a knowledge library, study plans and scheduled flashcard reviews.",
      "ar": "مساحة تعلم شخصية بمكتبة معرفة وخطط دراسة ومراجعات كروت في مواعيدها."
    },
    "meta": {
      "en": "Next.js • React • TypeScript",
      "ar": "Next.js • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://mozakartti.vercel.app/",
    "imageSrc": "/projects/mozakarti/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Mozakarti\n\nA personal learning space with a knowledge library, study plans and scheduled flashcard reviews.",
      "ar": "# مذاكرتي\n\nمساحة تعلم شخصية بمكتبة معرفة وخطط دراسة ومراجعات كروت في مواعيدها."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Next.js",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "learning"
  },
  {
    "id": "apexyard-mahfazti",
    "slug": "mahfazti",
    "title": {
      "en": "Mahfazti",
      "ar": "محفظتي"
    },
    "description": {
      "en": "A local budgeting workspace for available cash, upcoming commitments and money set aside for home or shop.",
      "ar": "مساحة محلية لتنظيم الكاش والالتزامات القادمة والفلوس المحجوزة للبيت أو المحل."
    },
    "meta": {
      "en": "Next.js • React • TypeScript",
      "ar": "Next.js • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://mahfaztti.vercel.app/",
    "imageSrc": "/projects/mahfazti/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Mahfazti\n\nA local budgeting workspace for available cash, upcoming commitments and money set aside for home or shop.",
      "ar": "# محفظتي\n\nمساحة محلية لتنظيم الكاش والالتزامات القادمة والفلوس المحجوزة للبيت أو المحل."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Next.js",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "finance",
    "showcasePriority": 0,
    "portfolioVisibility": "removed"
  },
  {
    "id": "apexyard-bawaba",
    "slug": "bawaba",
    "title": {
      "en": "Bawaba",
      "ar": "بوابة"
    },
    "description": {
      "en": "A visual project workspace that turns ideas, decisions, milestones and files into a shareable project story.",
      "ar": "مساحة عمل مرئية تحوّل الأفكار والقرارات والمراحل والملفات إلى قصة مشروع قابلة للمشاركة."
    },
    "meta": {
      "en": "Next.js • React • TypeScript",
      "ar": "Next.js • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://the-bawaba.vercel.app/",
    "imageSrc": "/projects/bawaba/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Bawaba\n\nA visual project workspace that turns ideas, decisions, milestones and files into a shareable project story.",
      "ar": "# بوابة\n\nمساحة عمل مرئية تحوّل الأفكار والقرارات والمراحل والملفات إلى قصة مشروع قابلة للمشاركة."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Next.js",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "business"
  },
  {
    "id": "apexyard-social-party-games",
    "slug": "social-party-games",
    "title": {
      "en": "Lamma Games",
      "ar": "لمة ألعاب"
    },
    "description": {
      "en": "Arabic-first party games in private rooms, including Same Brain, One Clue and Majority Pulse.",
      "ar": "ألعاب للّمة بالعربي في غرف خاصة، منها نفس الدماغ وكلمة واحدة ونبض الأغلبية."
    },
    "meta": {
      "en": "Next.js • React • TypeScript",
      "ar": "Next.js • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://social-party-games.vercel.app/",
    "imageSrc": "/projects/social-party-games/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Lamma Games\n\nArabic-first party games in private rooms, including Same Brain, One Clue and Majority Pulse.",
      "ar": "# لمة ألعاب\n\nألعاب للّمة بالعربي في غرف خاصة، منها نفس الدماغ وكلمة واحدة ونبض الأغلبية."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Next.js",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "games"
  },
  {
    "id": "apexyard-madar",
    "slug": "madar",
    "title": {
      "en": "Madar",
      "ar": "مَدار"
    },
    "description": {
      "en": "A calm personal workspace for daily plans, focus time, habits, weekly reflection and memory.",
      "ar": "مساحة شخصية هادئة لخطة اليوم والتركيز والعادات والمراجعة الأسبوعية والذاكرة."
    },
    "meta": {
      "en": "Next.js • React • TypeScript",
      "ar": "Next.js • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://maddarr.vercel.app/",
    "imageSrc": "/projects/madar/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Madar\n\nA calm personal workspace for daily plans, focus time, habits, weekly reflection and memory.",
      "ar": "# مَدار\n\nمساحة شخصية هادئة لخطة اليوم والتركيز والعادات والمراجعة الأسبوعية والذاكرة."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Next.js",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "productivity"
  },
  {
    "id": "apexyard-audit-tool",
    "slug": "audit-tool",
    "title": {
      "en": "One-click Audit",
      "ar": "اختبار بضغطة"
    },
    "description": {
      "en": "A website performance checker that presents mobile and desktop results with understandable Arabic next steps.",
      "ar": "أداة لفحص أداء المواقع على الموبايل والكمبيوتر، بنتائج وخطوات إصلاح مفهومة بالعربي."
    },
    "meta": {
      "en": "Vite • React • TypeScript",
      "ar": "Vite • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://audit4tool.vercel.app/",
    "imageSrc": "/projects/audit-tool/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# One-click Audit\n\nA website performance checker that presents mobile and desktop results with understandable Arabic next steps.",
      "ar": "# اختبار بضغطة\n\nأداة لفحص أداء المواقع على الموبايل والكمبيوتر، بنتائج وخطوات إصلاح مفهومة بالعربي."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/audit-tool"
    },
    "primaryCategoryId": "developer",
    "mergedInto": {
      "projectSlug": "dev-hq"
    }
  },
  {
    "id": "apexyard-repo-health",
    "slug": "repo-health",
    "title": {
      "en": "Repo Health",
      "ar": "صحة المشاريع"
    },
    "description": {
      "en": "A repository clinic for tracking public GitHub projects and making missing information and maintenance needs clear.",
      "ar": "عيادة لمتابعة مشاريع GitHub العامة وتوضيح المعلومات الناقصة وما يحتاج للصيانة."
    },
    "meta": {
      "en": "Vite • React • TypeScript",
      "ar": "Vite • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://repo-health-clinic.vercel.app/",
    "imageSrc": "/projects/repo-health/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Repo Health\n\nA repository clinic for tracking public GitHub projects and making missing information and maintenance needs clear.",
      "ar": "# صحة المشاريع\n\nعيادة لمتابعة مشاريع GitHub العامة وتوضيح المعلومات الناقصة وما يحتاج للصيانة."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/repo-health"
    },
    "primaryCategoryId": "developer",
    "mergedInto": {
      "projectSlug": "dev-hq"
    }
  },
  {
    "id": "apexyard-growth-kit",
    "slug": "growth-kit",
    "title": {
      "en": "Etlaqa Kit",
      "ar": "إطلاقة"
    },
    "description": {
      "en": "A local-first Arabic/English workshop for launching a project: prepare the launch kit (brand identity, image prompts, social posts, ad copy, a content plan and a landing one-pager), then run the launch with evidence checklists, a go/no-go board and a rollback ledger.",
      "ar": "ورشة بالعربي والإنجليزي تعمل محليًا على جهازك لإطلاق مشروعك: جهّز عدة الإطلاق (الهوية وبرومبتات الصور ومنشورات السوشيال ونصوص الإعلانات وخطة المحتوى وصفحة هبوط من صفحة واحدة)، ثم نفّذ الإطلاق بقوائم تحقق بالأدلة ولوحة قرار ودفتر رجوع."
    },
    "meta": {
      "en": "Vite • React • TypeScript",
      "ar": "Vite • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://etlaqa-kit.vercel.app/",
    "imageSrc": "/projects/growth-kit/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Etlaqa Kit\n\nA local-first Arabic/English workshop for launching a project: prepare the launch kit (brand identity, image prompts, social posts, ad copy, a content plan and a landing one-pager), then run the launch with evidence checklists, a go/no-go board and a rollback ledger.\n\n## Release Room merge — 25 November 2026\n\nRelease Room was merged into this project on 25 November 2026 (GitHub PR #2). The project is now called Etlaqa Kit (إطلاقة). It has two parts: \"Prepare the launch kit\" and \"Run the launch\".\n\nThe Releases section brings over Release Room's launch workflow:\n\n- A checklist where each step needs evidence, with templates for web deploy, API deploy, database migration, mobile release and distribution.\n- A go/no-go board with named votes.\n- Ship with a watch window.\n- An append-only rollback ledger.\n- A Markdown report, and JSON export and import.\n\nA kit can start a launch directly, using the Distribution template, whose steps are listing submissions.\n\nThe app does not publish, deploy or roll anything back for real, does not connect ad accounts and does not spend money. Releases are stored on the device only. The optional Google sign-in cloud backup covers kits, not releases.\n\nNot carried over from Release Room: its TanStack/Lovable shell, Lovable error reporting, hero image and charts. Release Room's old browser data is not migrated, because it lived on another origin. The previous version stays live at https://releaseroom.vercel.app/, and the earlier address https://pulse2kit.vercel.app/ still points to the same deployment.\n\n- Releases: https://etlaqa-kit.vercel.app/#releases\n",
      "ar": "# إطلاقة\n\nورشة بالعربي والإنجليزي تعمل محليًا على جهازك لإطلاق مشروعك: جهّز عدة الإطلاق (الهوية وبرومبتات الصور ومنشورات السوشيال ونصوص الإعلانات وخطة المحتوى وصفحة هبوط من صفحة واحدة)، ثم نفّذ الإطلاق بقوائم تحقق بالأدلة ولوحة قرار ودفتر رجوع.\n\n## دمج غرفة الإصدار — ٢٥ نوفمبر ٢٠٢٦\n\nتم دمج غرفة الإصدار داخل هذا المشروع في ٢٥ نوفمبر ٢٠٢٦ (طلب الدمج رقم ٢ على GitHub). صار اسم المشروع «إطلاقة» (Etlaqa Kit)، وفيه جزءان: «جهّز عدة الإطلاق» و«نفّذ الإطلاق».\n\nقسم الإصدارات ينقل سير الإطلاق من غرفة الإصدار:\n\n- قائمة تحقق تطلب دليلًا لكل خطوة، بقوالب لنشر الويب ونشر الـ API وترحيل قاعدة البيانات وإصدار الموبايل والتوزيع.\n- لوحة «ننطلق / لا ننطلق» بأصوات تحمل أسماء أصحابها.\n- الإطلاق مع نافذة مراقبة.\n- دفتر رجوع يُضاف إليه فقط ولا يُعدَّل.\n- تقرير بصيغة Markdown، وتصدير واستيراد بصيغة JSON.\n\nيمكن أن تبدأ عدة المشروع إطلاقًا مباشرة بقالب «التوزيع»، وخطواته هي تقديم الطلبات على المتاجر والقوائم.\n\nالتطبيق لا ينشر ولا يرفع ولا يرجع شيئًا فعليًا، ولا يربط حسابات إعلانية ولا يصرف أي مبلغ. الإصدارات تُحفظ على جهازك فقط. النسخة الاحتياطية السحابية الاختيارية بتسجيل الدخول عبر Google تشمل العُدد ولا تشمل الإصدارات.\n\nلم يُنقل من غرفة الإصدار: هيكلها المبني على TanStack وLovable، وتتبّع الأخطاء الخاص بـ Lovable، وصورة الواجهة، والرسوم البيانية. بيانات المتصفح القديمة لغرفة الإصدار لم تُرحَّل لأنها كانت على نطاق آخر. النسخة السابقة ما زالت تعمل على https://releaseroom.vercel.app/ ، والعنوان القديم https://pulse2kit.vercel.app/ يشير إلى النشر نفسه.\n\n- الإصدارات: https://etlaqa-kit.vercel.app/#releases\n"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Prepare the launch kit: brand DNA, image prompts, social posts, ad copy, a two-week content plan and a landing one-pager",
        "ar": "جهّز عدة الإطلاق: هوية المشروع وبرومبتات الصور ومنشورات السوشيال ونصوص الإعلانات وخطة محتوى لأسبوعين وصفحة هبوط"
      },
      {
        "en": "Run the launch: evidence checklists, go/no-go board, watch window and rollback ledger, merged from Release Room",
        "ar": "نفّذ الإطلاق: قوائم تحقق بالأدلة ولوحة قرار ونافذة مراقبة ودفتر رجوع، منقولة من غرفة الإصدار"
      }
    ],
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/growth-kit",
      "branch": "main",
      "sync": "github"
    },
    "primaryCategoryId": "creative"
  },
  {
    "id": "apexyard-daqiqalearn",
    "slug": "daqiqalearn",
    "title": {
      "en": "DaqiqaLearn",
      "ar": "دقيقة ليرن"
    },
    "description": {
      "en": "Arabic microlearning paths with short lessons, recall exercises and spaced reviews for everyday digital skills.",
      "ar": "مسارات تعلم مصغر بالعربي بدروس قصيرة وتمارين استرجاع ومراجعة متباعدة للمهارات الرقمية اليومية."
    },
    "meta": {
      "en": "Vite • React • TypeScript",
      "ar": "Vite • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://daqiqalearn.vercel.app/",
    "imageSrc": "/projects/daqiqalearn/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# DaqiqaLearn\n\nArabic microlearning paths with short lessons, recall exercises and spaced reviews for everyday digital skills.",
      "ar": "# دقيقة ليرن\n\nمسارات تعلم مصغر بالعربي بدروس قصيرة وتمارين استرجاع ومراجعة متباعدة للمهارات الرقمية اليومية."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/daqiqalearn",
      "branch": "main",
      "sync": "github"
    },
    "primaryCategoryId": "learning",
    "mergedInto": {
      "projectSlug": "ala-mahli",
      "toolUrl": "https://ala-mahli.vercel.app/app?view=tracks",
      "mergedAt": "2026-11-17"
    }
  },
  {
    "id": "apexyard-arabic-auditor",
    "slug": "arabic-auditor",
    "title": {
      "en": "Arabic Auditor",
      "ar": "مدقق العربي"
    },
    "description": {
      "en": "A rule-based React code checker for Arabic and right-to-left interface issues, with suggested fixes and clear limits.",
      "ar": "فاحص قائم على قواعد لكود React ومشاكل العربي واتجاه الواجهة، بإصلاحات مقترحة وحدود واضحة."
    },
    "meta": {
      "en": "Vite • React • TypeScript",
      "ar": "Vite • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://arabic-auditor.vercel.app/",
    "imageSrc": "/projects/arabic-auditor/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Arabic Auditor\n\nA rule-based React code checker for Arabic and right-to-left interface issues, with suggested fixes and clear limits.",
      "ar": "# مدقق العربي\n\nفاحص قائم على قواعد لكود React ومشاكل العربي واتجاه الواجهة، بإصلاحات مقترحة وحدود واضحة."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/arabic-auditor"
    },
    "primaryCategoryId": "developer",
    "mergedInto": {
      "projectSlug": "dev-hq"
    }
  },
  {
    "id": "apexyard-agent-ledger",
    "slug": "agent-ledger",
    "title": {
      "en": "Agent Ledger",
      "ar": "دفتر الوكلاء"
    },
    "description": {
      "en": "A local ledger for recording agent sessions, costs, outcomes and lessons from Codex or Claude session files.",
      "ar": "دفتر محلي لتسجيل جلسات الوكلاء وتكاليفها ونتائجها والدروس منها، من ملفات جلسات Codex أو Claude."
    },
    "meta": {
      "en": "Vite • React • TypeScript",
      "ar": "Vite • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://agent-daftar.vercel.app/",
    "imageSrc": "/projects/agent-ledger/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Agent Ledger\n\nA local ledger for recording agent sessions, costs, outcomes and lessons from Codex or Claude session files.",
      "ar": "# دفتر الوكلاء\n\nدفتر محلي لتسجيل جلسات الوكلاء وتكاليفها ونتائجها والدروس منها، من ملفات جلسات Codex أو Claude."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "developer"
  },
  {
    "id": "apexyard-build-brief",
    "slug": "build-brief",
    "title": {
      "en": "Build Brief",
      "ar": "كراسة البناء"
    },
    "description": {
      "en": "A local drafting table for turning a rough product idea into a structured brief for a coding agent.",
      "ar": "ترابيزة كتابة محلية لتحويل فكرة منتج مبعثرة إلى كراسة منظمة لوكيل البرمجة."
    },
    "meta": {
      "en": "Vite • React • TypeScript",
      "ar": "Vite • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://brief2build.vercel.app/",
    "imageSrc": "/projects/build-brief/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Build Brief\n\nA local drafting table for turning a rough product idea into a structured brief for a coding agent.",
      "ar": "# كراسة البناء\n\nترابيزة كتابة محلية لتحويل فكرة منتج مبعثرة إلى كراسة منظمة لوكيل البرمجة."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/build-brief"
    },
    "primaryCategoryId": "developer",
    "mergedInto": {
      "projectSlug": "dev-hq"
    }
  },
  {
    "id": "apexyard-sahab-cloud-school",
    "slug": "sahab-cloud-school",
    "title": {
      "en": "Sahab Cloud School",
      "ar": "سحاب"
    },
    "description": {
      "en": "An Arabic cloud-learning guide with beginner paths, service comparisons, decision trees and a glossary.",
      "ar": "دليل عربي لتعلم الكلاود بمسارات للمبتدئين ومقارنات للخدمات وشجرات قرار وقاموس."
    },
    "meta": {
      "en": "Vite • React • TypeScript",
      "ar": "Vite • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://sahab-cloud-school.vercel.app/",
    "imageSrc": "/projects/sahab-cloud-school/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Sahab Cloud School\n\nAn Arabic cloud-learning guide with beginner paths, service comparisons, decision trees and a glossary.",
      "ar": "# سحاب\n\nدليل عربي لتعلم الكلاود بمسارات للمبتدئين ومقارنات للخدمات وشجرات قرار وقاموس."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "learning"
  },
  {
    "id": "apexyard-pr-masry",
    "slug": "pr-masry",
    "title": {
      "en": "PR Masry",
      "ar": "PR بالمصري"
    },
    "description": {
      "en": "A pull-request and diff summarizer that explains changes, risks and commit messages in Egyptian Arabic.",
      "ar": "أداة لتلخيص طلبات الدمج وفروق الكود وشرح التغييرات والمخاطر ورسائل الكوميت بالمصري."
    },
    "meta": {
      "en": "Vite • React • TypeScript",
      "ar": "Vite • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://pr-masry.vercel.app/",
    "imageSrc": "/projects/pr-masry/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# PR Masry\n\nA pull-request and diff summarizer that explains changes, risks and commit messages in Egyptian Arabic.",
      "ar": "# PR بالمصري\n\nأداة لتلخيص طلبات الدمج وفروق الكود وشرح التغييرات والمخاطر ورسائل الكوميت بالمصري."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "developer"
  },
  {
    "id": "apexyard-brainleague",
    "slug": "brainleague",
    "title": {
      "en": "BrainLeague",
      "ar": "دوري العقول"
    },
    "description": {
      "en": "A fantasy-trivia league with teams, questions, standings and a hosted quiz-night flow.",
      "ar": "دوري تريفيا بنظام الفانتازي، بفرق وأسئلة وترتيب وسير عمل لليلة مسابقات."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://brain4league.vercel.app/",
    "imageSrc": "/projects/brainleague/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# BrainLeague\n\nA fantasy-trivia league with teams, questions, standings and a hosted quiz-night flow.",
      "ar": "# دوري العقول\n\nدوري تريفيا بنظام الفانتازي، بفرق وأسئلة وترتيب وسير عمل لليلة مسابقات."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "games"
  },
  {
    "id": "apexyard-seyaq",
    "slug": "seyaq",
    "title": {
      "en": "Seyaq",
      "ar": "سياق"
    },
    "description": {
      "en": "Reusable project-context packs with templates, variables and Markdown export for coding conversations.",
      "ar": "حزم سياق قابلة لإعادة الاستخدام، بقوالب ومتغيرات وتصدير Markdown لمحادثات البرمجة."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://seyaq.vercel.app/",
    "imageSrc": "/projects/seyaq/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Seyaq\n\nReusable project-context packs with templates, variables and Markdown export for coding conversations.",
      "ar": "# سياق\n\nحزم سياق قابلة لإعادة الاستخدام، بقوالب ومتغيرات وتصدير Markdown لمحادثات البرمجة."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "developer"
  },
  {
    "id": "apexyard-codebreaker",
    "slug": "codebreaker",
    "title": {
      "en": "Codebreaker",
      "ar": "فكّاكين الشيفرة"
    },
    "description": {
      "en": "A cooperative cipher game on one device, with secret keys, missions, drills and a guided tutorial.",
      "ar": "لعبة شيفرات تعاونية على جهاز واحد، بمفاتيح سرية ومهام وتمارين وتدريب موجه."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://code4breaker.vercel.app/",
    "imageSrc": "/projects/codebreaker/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Codebreaker\n\nA cooperative cipher game on one device, with secret keys, missions, drills and a guided tutorial.",
      "ar": "# فكّاكين الشيفرة\n\nلعبة شيفرات تعاونية على جهاز واحد، بمفاتيح سرية ومهام وتمارين وتدريب موجه."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "games"
  },
  {
    "id": "apexyard-model-cost",
    "slug": "model-cost",
    "title": {
      "en": "Model Cost",
      "ar": "حاسبة"
    },
    "description": {
      "en": "An AI token-cost calculator with model comparison, dated price sources and a local cost log.",
      "ar": "حاسبة لتكلفة توكنز الذكاء الاصطناعي بمقارنة نماذج ومصادر أسعار مؤرخة وسجل تكلفة محلي."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://model-cost.vercel.app/",
    "imageSrc": "/projects/model-cost/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Model Cost\n\nAn AI token-cost calculator with model comparison, dated price sources and a local cost log.",
      "ar": "# حاسبة\n\nحاسبة لتكلفة توكنز الذكاء الاصطناعي بمقارنة نماذج ومصادر أسعار مؤرخة وسجل تكلفة محلي."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "developer"
  },
  {
    "id": "apexyard-dalel-el-models",
    "slug": "dalel-el-models",
    "title": {
      "en": "Model Guide",
      "ar": "دليل النماذج"
    },
    "description": {
      "en": "An Arabic model-selection guide with a task wizard, comparisons and explicitly dated pricing information.",
      "ar": "دليل عربي لاختيار النماذج بمعالج حسب المهمة ومقارنات ومعلومات أسعار بتاريخ واضح."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://dalel-el-models.vercel.app/",
    "imageSrc": "/projects/dalel-el-models/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Model Guide\n\nAn Arabic model-selection guide with a task wizard, comparisons and explicitly dated pricing information.",
      "ar": "# دليل النماذج\n\nدليل عربي لاختيار النماذج بمعالج حسب المهمة ومقارنات ومعلومات أسعار بتاريخ واضح."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "developer"
  },
  {
    "id": "apexyard-spygrid",
    "slug": "spygrid",
    "title": {
      "en": "SpyGrid",
      "ar": "الخلية"
    },
    "description": {
      "en": "A shared-device social-deduction game of loyal agents, hidden traitors, votes and five missions.",
      "ar": "لعبة استنتاج اجتماعي على جهاز واحد، بعملاء مخلصين وخونة سريين وتصويت وخمس مهمات."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://spygrid.vercel.app/",
    "imageSrc": "/projects/spygrid/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# SpyGrid\n\nA shared-device social-deduction game of loyal agents, hidden traitors, votes and five missions.",
      "ar": "# الخلية\n\nلعبة استنتاج اجتماعي على جهاز واحد، بعملاء مخلصين وخونة سريين وتصويت وخمس مهمات."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "games"
  },
  {
    "id": "apexyard-icona",
    "slug": "icona",
    "title": {
      "en": "Icona",
      "ar": "أيقونة"
    },
    "description": {
      "en": "A local PWA icon workshop that prepares icon sizes, maskable previews, manifest snippets and a ZIP export.",
      "ar": "ورشة محلية لأيقونات PWA بمقاسات جاهزة ومعاينة القص وكود manifest وتصدير ZIP."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://i-cona.vercel.app/",
    "imageSrc": "/projects/icona/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Icona\n\nA local PWA icon workshop that prepares icon sizes, maskable previews, manifest snippets and a ZIP export.",
      "ar": "# أيقونة\n\nورشة محلية لأيقونات PWA بمقاسات جاهزة ومعاينة القص وكود manifest وتصدير ZIP."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "developer"
  },
  {
    "id": "apexyard-speedscholar",
    "slug": "speedscholar",
    "mergedInto": {
      "projectSlug": "brainleague",
      "mergedAt": "2026-12-01"
    },
    "title": {
      "en": "SpeedScholar",
      "ar": "سباق العقول"
    },
    "description": {
      "en": "A shared-screen trivia race for two to four players, with daily practice and season championships.",
      "ar": "سباق معلومات على شاشة واحدة للاعبين إلى أربعة، بتدريب يومي وبطولات موسم."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://speedscholar.vercel.app/",
    "imageSrc": "/projects/speedscholar/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# SpeedScholar\n\nA shared-screen trivia race for two to four players, with daily practice and season championships.",
      "ar": "# سباق العقول\n\nسباق معلومات على شاشة واحدة للاعبين إلى أربعة، بتدريب يومي وبطولات موسم."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "games"
  },
  {
    "id": "apexyard-landgrap",
    "slug": "landgrap",
    "title": {
      "en": "Lightning Island",
      "ar": "جزيرة البرق"
    },
    "description": {
      "en": "A short island-conquest game with two-versus-two battles and one-versus-one duels.",
      "ar": "لعبة قصيرة لاحتلال الجزيرة بمعارك اثنين ضد اثنين ومواجهات فردية."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://landgrap.vercel.app/",
    "imageSrc": "/projects/landgrap/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Lightning Island\n\nA short island-conquest game with two-versus-two battles and one-versus-one duels.",
      "ar": "# جزيرة البرق\n\nلعبة قصيرة لاحتلال الجزيرة بمعارك اثنين ضد اثنين ومواجهات فردية."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "games"
  },
  {
    "id": "apexyard-laqta",
    "slug": "laqta",
    "title": {
      "en": "Laqta",
      "ar": "لقطة"
    },
    "description": {
      "en": "A local screenshot-presentation tool for launch images, with adjustable framing and social-ready PNG export.",
      "ar": "أداة محلية لتجهيز صور الإطلاق بإطارات قابلة للتعديل وتصدير PNG جاهز للسوشيال."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://laqta-wine-one.vercel.app/",
    "imageSrc": "/projects/laqta/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Laqta\n\nA local screenshot-presentation tool for launch images, with adjustable framing and social-ready PNG export.",
      "ar": "# لقطة\n\nأداة محلية لتجهيز صور الإطلاق بإطارات قابلة للتعديل وتصدير PNG جاهز للسوشيال."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "creative"
  },
  {
    "id": "apexyard-bombparty",
    "slug": "bombparty",
    "mergedInto": {
      "projectSlug": "sahra",
      "mergedAt": "2026-12-01"
    },
    "title": {
      "en": "BombParty",
      "ar": "الولعة"
    },
    "description": {
      "en": "A shared-device word game where players pass a ticking bomb and race to find matching words.",
      "ar": "لعبة كلمات على جهاز واحد، يمرر فيها اللاعبون قنبلة بتعد ويسابقون الوقت بكلمات مناسبة."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://boombparty.vercel.app/",
    "imageSrc": "/projects/bombparty/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# BombParty\n\nA shared-device word game where players pass a ticking bomb and race to find matching words.",
      "ar": "# الولعة\n\nلعبة كلمات على جهاز واحد، يمرر فيها اللاعبون قنبلة بتعد ويسابقون الوقت بكلمات مناسبة."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "games"
  },
  {
    "id": "apexyard-storychain",
    "slug": "storychain",
    "title": {
      "en": "Storychain",
      "ar": "السلسلة المسمومة"
    },
    "description": {
      "en": "A write-draw-describe party game with a hidden saboteur, played by three to eight people on one device.",
      "ar": "لعبة كتابة ورسم ووصف بخائن سري، لثلاثة إلى ثمانية لاعبين على جهاز واحد."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://story2chain.vercel.app/",
    "imageSrc": "/projects/storychain/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Storychain\n\nA write-draw-describe party game with a hidden saboteur, played by three to eight people on one device.",
      "ar": "# السلسلة المسمومة\n\nلعبة كتابة ورسم ووصف بخائن سري، لثلاثة إلى ثمانية لاعبين على جهاز واحد."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "games"
  },
  {
    "id": "apexyard-sakkala-studio",
    "slug": "sakkala-studio",
    "title": {
      "en": "Sakkalha",
      "ar": "سكّلها"
    },
    "description": {
      "en": "A skill-authoring studio for editing linked files, checking structure, reviewing changes and exporting skill packages.",
      "ar": "استوديو لبناء المهارات وتحرير ملفاتها المترابطة وفحص تركيبها ومراجعة التعديلات وتصدير الحزم."
    },
    "meta": {
      "en": "Vite • React • TypeScript",
      "ar": "Vite • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://sakkalha.vercel.app/",
    "imageSrc": "/projects/sakkala-studio/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Sakkalha\n\nA skill-authoring studio for editing linked files, checking structure, reviewing changes and exporting skill packages.",
      "ar": "# سكّلها\n\nاستوديو لبناء المهارات وتحرير ملفاتها المترابطة وفحص تركيبها ومراجعة التعديلات وتصدير الحزم."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "primaryCategoryId": "developer"
  },
  {
    "id": "apexyard-monasabati",
    "slug": "monasabati",
    "title": {
      "en": "Monasabati",
      "ar": "مناسباتي"
    },
    "description": {
      "en": "Plan gatherings with invitations, guest responses, and shared event checklists.",
      "ar": "نظّم اللمّة بالدعوات وردود الضيوف وقوائم تجهيزات مشتركة."
    },
    "meta": {
      "en": "Vite • React • TypeScript",
      "ar": "Vite • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://monasabatti.vercel.app/",
    "imageSrc": "/projects/monasabati/cover.jpg",
    "galleryImages": [
      "/projects/monasabati/overview.jpg"
    ],
    "contentMDX": {
      "en": "# Monasabati\n\nPlan gatherings with invitations, guest responses, and shared event checklists.\n\n## Features\n\n- Invitations and guest responses\n- Shared checklists and preparations\n- Arabic and English interface",
      "ar": "# مناسباتي\n\nنظّم اللمّة بالدعوات وردود الضيوف وقوائم تجهيزات مشتركة.\n\n## الميزات\n\n- الدعوات وردود الضيوف\n- قوائم التجهيزات والتحضير المشترك\n- واجهة عربية وإنجليزية"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Invitations and guest responses",
        "ar": "الدعوات وردود الضيوف"
      },
      {
        "en": "Shared checklists and preparations",
        "ar": "قوائم التجهيزات والتحضير المشترك"
      },
      {
        "en": "Arabic and English interface",
        "ar": "واجهة عربية وإنجليزية"
      }
    ],
    "progress": {
      "en": "Public interface reviewed and screenshots captured on 2026-10-29. Account and backend workflows were not tested.",
      "ar": "تمت مراجعة الواجهة العامة والتقاط صور في ٢٩ أكتوبر ٢٠٢٦. لم تُختبر مهام الحساب والخادم."
    },
    "issues": [],
    "suggestions": [],
    "primaryCategoryId": "community"
  },
  {
    "id": "apexyard-mohtaway",
    "slug": "mohtaway",
    "title": {
      "en": "Banat Afkary",
      "ar": "بنات أفكاري"
    },
    "description": {
      "en": "Banat Afkary brings Mohtaway’s content production and asset library together with Mofakker’s weekly planning, series cadence, and publish preparation.",
      "ar": "بنات أفكاري تجمع مراحل الإنتاج ومكتبة الملفات من محتواي مع التخطيط الأسبوعي وإيقاع السلاسل وتجهيز النشر من مفكر."
    },
    "meta": {
      "en": "Vite • React • TypeScript",
      "ar": "Vite • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://banat-afkary.vercel.app/",
    "imageSrc": "/projects/mohtaway/cover.jpg",
    "galleryImages": [
      "/projects/mohtaway/overview.jpg"
    ],
    "contentMDX": {
      "en": "# Banat Afkary\n\nA content workspace combining Mohtaway’s production workflow and asset library with Mofakker’s weekly planning, series cadence, and publish preparation.\n\n## Features\n\n- Idea vault and seven-stage content production workflow\n- Publishing calendar and personal asset library\n- Saturday–Friday weekly planner in Cairo time, with filters, overdue items, and quick-add\n- Cadence series with weekly targets and scheduled/published progress\n- Four publish-preparation checks for text, visuals, schedule, and links\n- Mofakker export import with preview and duplicate detection\n- Workspace migration backups and restore controls\n\n## Merge\n\nMofakker’s weekly planning layer merged into Mohtaway on 14 November 2026 (Cairo time), through GitHub PR #2. Mohtaway retains its seven-stage production lifecycle. Existing Mofakker data can be imported from an export file.\n\n## Current identity\n\nMohtaway is now called Banat Afkary. Mofakker is part of this unified product.",
      "ar": "# بنات أفكاري\n\nمساحة لصناعة المحتوى تجمع مراحل الإنتاج ومكتبة الملفات في محتواي مع التخطيط الأسبوعي وإيقاع السلاسل وتجهيز النشر من مفكر.\n\n## الميزات\n\n- خزنة الأفكار وسير إنتاج المحتوى عبر سبع مراحل\n- تقويم النشر ومكتبة الملفات الشخصية\n- مخطط أسبوعي من السبت للجمعة بتوقيت القاهرة، مع التصفية والمتأخرات والإضافة السريعة\n- سلاسل بأهداف أسبوعية ومتابعة المحتوى المجدول والمنشور\n- أربع علامات لتجهيز النص والوسائط والموعد والروابط قبل النشر\n- استيراد ملفات تصدير مفكر مع معاينة واكتشاف التكرار\n- نسخ احتياطية قبل ترقية مساحة العمل وأدوات للاستعادة\n\n## الدمج\n\nدُمج التخطيط الأسبوعي من مفكر في محتواي يوم ١٤ نوفمبر ٢٠٢٦ بتوقيت القاهرة، عبر طلب الدمج الثاني. يحتفظ محتواي بمراحل الإنتاج السبع. يمكن استيراد بيانات مفكر من ملف تصدير.\n\n## الاسم الحالي\n\nأصبح اسم محتواي بنات أفكاري. مفكر جزء من هذا المنتج الموحد."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Idea vault and seven-stage content production workflow",
        "ar": "خزنة الأفكار وسير إنتاج المحتوى عبر سبع مراحل"
      },
      {
        "en": "Publishing calendar",
        "ar": "تقويم النشر"
      },
      {
        "en": "Personal asset library",
        "ar": "مكتبة الملفات الشخصية"
      },
      {
        "en": "Saturday–Friday weekly planner in Cairo time, with filters, overdue items, and quick-add",
        "ar": "مخطط أسبوعي من السبت للجمعة بتوقيت القاهرة، مع التصفية والمتأخرات والإضافة السريعة"
      },
      {
        "en": "Cadence series with weekly targets and scheduled/published progress",
        "ar": "سلاسل بأهداف أسبوعية ومتابعة المحتوى المجدول والمنشور"
      },
      {
        "en": "Four publish-preparation checks for text, visuals, schedule, and links",
        "ar": "أربع علامات لتجهيز النص والوسائط والموعد والروابط قبل النشر"
      },
      {
        "en": "Mofakker export import with preview and duplicate detection",
        "ar": "استيراد ملفات تصدير مفكر مع معاينة واكتشاف التكرار"
      },
      {
        "en": "Workspace migration backups and restore controls",
        "ar": "نسخ احتياطية قبل ترقية مساحة العمل وأدوات للاستعادة"
      }
    ],
    "progress": {
      "en": "Public interface reviewed and screenshots captured on 2026-10-29. Account and backend workflows were not tested.",
      "ar": "تمت مراجعة الواجهة العامة والتقاط صور في ٢٩ أكتوبر ٢٠٢٦. لم تُختبر مهام الحساب والخادم."
    },
    "issues": [],
    "suggestions": [],
    "primaryCategoryId": "creative"
  },
  {
    "id": "apexyard-mohaki",
    "slug": "mohaki",
    "title": {
      "en": "Mohaki",
      "ar": "المحاكي"
    },
    "description": {
      "en": "Rehearse marketing messages with simulated personas and A/B comparisons before launch. Simulations are not real user research.",
      "ar": "جرّب رسائلك التسويقية مع شخصيات محاكاة ومقارنة A/B قبل الإطلاق. النتائج محاكاة وليست بحثًا مع مستخدمين حقيقيين."
    },
    "meta": {
      "en": "Vite • React • TypeScript",
      "ar": "Vite • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://al-mohaki.vercel.app/",
    "imageSrc": "/projects/mohaki/cover.jpg",
    "galleryImages": [
      "/projects/mohaki/overview.jpg"
    ],
    "contentMDX": {
      "en": "# Mohaki\n\nRehearse marketing messages with simulated personas and A/B comparisons before launch. Simulations are not real user research.\n\n## Features\n\n- Text and public-page inputs\n- Ten simulated personas and A/B comparison\n- Simulation history and model settings",
      "ar": "# المحاكي\n\nجرّب رسائلك التسويقية مع شخصيات محاكاة ومقارنة A/B قبل الإطلاق. النتائج محاكاة وليست بحثًا مع مستخدمين حقيقيين.\n\n## الميزات\n\n- إدخال النصوص والصفحات العامة\n- عشر شخصيات محاكاة ومقارنة A/B\n- سجل المحاكاة وإعدادات النماذج"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Text and public-page inputs",
        "ar": "إدخال النصوص والصفحات العامة"
      },
      {
        "en": "Ten simulated personas and A/B comparison",
        "ar": "عشر شخصيات محاكاة ومقارنة A/B"
      },
      {
        "en": "Simulation history and model settings",
        "ar": "سجل المحاكاة وإعدادات النماذج"
      }
    ],
    "progress": {
      "en": "Public interface reviewed and screenshots captured on 2026-10-29. Account and backend workflows were not tested.",
      "ar": "تمت مراجعة الواجهة العامة والتقاط صور في ٢٩ أكتوبر ٢٠٢٦. لم تُختبر مهام الحساب والخادم."
    },
    "issues": [],
    "suggestions": [],
    "primaryCategoryId": "creative"
  },
  {
    "id": "apexyard-hadir-remote-work",
    "slug": "hadir-remote-work",
    "title": {
      "en": "Hadir",
      "ar": "حاضر"
    },
    "description": {
      "en": "A shared workspace for distributed teams, with standups, focus rooms, time zones, retrospectives, and handoffs.",
      "ar": "مساحة للفرق عن بُعد تجمع تحديثات الفريق وغرف التركيز والمناطق الزمنية والمراجعات وتسليم المهام."
    },
    "meta": {
      "en": "Next.js • React • TypeScript",
      "ar": "Next.js • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://hadir-remote-work.vercel.app/",
    "imageSrc": "/projects/hadir-remote-work/cover.jpg",
    "galleryImages": [
      "/projects/hadir-remote-work/overview.jpg"
    ],
    "contentMDX": {
      "en": "# Hadir\n\nA shared workspace for distributed teams, with standups, focus rooms, time zones, retrospectives, and handoffs.\n\n## Features\n\n- Standups, team map, and focus rooms\n- Retrospectives, action items, and handoffs\n- Onboarding and weekly digests",
      "ar": "# حاضر\n\nمساحة للفرق عن بُعد تجمع تحديثات الفريق وغرف التركيز والمناطق الزمنية والمراجعات وتسليم المهام.\n\n## الميزات\n\n- تحديثات الفريق وخريطته وغرف التركيز\n- المراجعات والإجراءات وتسليم المهام\n- تهيئة الأعضاء والملخصات الأسبوعية"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Next.js",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Standups, team map, and focus rooms",
        "ar": "تحديثات الفريق وخريطته وغرف التركيز"
      },
      {
        "en": "Retrospectives, action items, and handoffs",
        "ar": "المراجعات والإجراءات وتسليم المهام"
      },
      {
        "en": "Onboarding and weekly digests",
        "ar": "تهيئة الأعضاء والملخصات الأسبوعية"
      }
    ],
    "progress": {
      "en": "Public interface reviewed and screenshots captured on 2026-10-29. Account and backend workflows were not tested.",
      "ar": "تمت مراجعة الواجهة العامة والتقاط صور في ٢٩ أكتوبر ٢٠٢٦. لم تُختبر مهام الحساب والخادم."
    },
    "issues": [],
    "suggestions": [],
    "primaryCategoryId": "business"
  },
  {
    "id": "apexyard-athar-nonprofit",
    "slug": "athar-nonprofit",
    "title": {
      "en": "Athar",
      "ar": "أثر"
    },
    "description": {
      "en": "A nonprofit workspace connecting programs, grants, volunteers, beneficiaries, and evidence for impact reporting.",
      "ar": "مساحة للجمعيات تربط البرامج والمنح والمتطوعين والمستفيدين وأدلة تقارير الأثر."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://athar-nonprofit.vercel.app/",
    "imageSrc": "/projects/athar-nonprofit/cover.jpg",
    "galleryImages": [
      "/projects/athar-nonprofit/overview.jpg"
    ],
    "contentMDX": {
      "en": "# Athar\n\nA nonprofit workspace connecting programs, grants, volunteers, beneficiaries, and evidence for impact reporting.\n\n## Features\n\n- Programs, grants, and volunteer coordination\n- Beneficiaries and documented volunteer hours\n- Impact packages and board follow-ups",
      "ar": "# أثر\n\nمساحة للجمعيات تربط البرامج والمنح والمتطوعين والمستفيدين وأدلة تقارير الأثر.\n\n## الميزات\n\n- البرامج والمنح وتنسيق المتطوعين\n- المستفيدون وساعات التطوع الموثقة\n- حزم الأثر ومتابعة قرارات المجلس"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Programs, grants, and volunteer coordination",
        "ar": "البرامج والمنح وتنسيق المتطوعين"
      },
      {
        "en": "Beneficiaries and documented volunteer hours",
        "ar": "المستفيدون وساعات التطوع الموثقة"
      },
      {
        "en": "Impact packages and board follow-ups",
        "ar": "حزم الأثر ومتابعة قرارات المجلس"
      }
    ],
    "progress": {
      "en": "Public interface reviewed and screenshots captured on 2026-10-29. Account and backend workflows were not tested.",
      "ar": "تمت مراجعة الواجهة العامة والتقاط صور في ٢٩ أكتوبر ٢٠٢٦. لم تُختبر مهام الحساب والخادم."
    },
    "issues": [],
    "suggestions": [],
    "primaryCategoryId": "community"
  },
  {
    "id": "apexyard-studio-crm",
    "slug": "studio-crm",
    "title": {
      "en": "StudioCRM",
      "ar": "ستوديو CRM"
    },
    "description": {
      "en": "A bilingual sales CRM for small teams to manage companies, contacts, deals, tasks, follow-ups, and sales reports.",
      "ar": "نظام مبيعات بالعربية والإنجليزية للفرق الصغيرة لإدارة الشركات وجهات الاتصال والصفقات والمهام والمتابعات وتقارير المبيعات."
    },
    "meta": {
      "en": "Next.js • React • TypeScript",
      "ar": "Next.js • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://cee-arr-emm.vercel.app/",
    "imageSrc": "/projects/studio-crm/cover.jpg",
    "galleryImages": [],
    "contentMDX": {
      "en": "# StudioCRM\n\nA bilingual sales CRM for small teams to manage companies, contacts, deals, tasks, follow-ups, and sales reports.\n\n## Features\n\n- Companies, contacts, deals, and tasks\n- Follow-up preparation and sales reports\n- CSV import/export and organization permissions",
      "ar": "# ستوديو CRM\n\nنظام مبيعات بالعربية والإنجليزية للفرق الصغيرة لإدارة الشركات وجهات الاتصال والصفقات والمهام والمتابعات وتقارير المبيعات.\n\n## الميزات\n\n- الشركات وجهات الاتصال والصفقات والمهام\n- تجهيز المتابعات وتقارير المبيعات\n- استيراد وتصدير CSV وصلاحيات المؤسسة"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Next.js",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Companies, contacts, deals, and tasks",
        "ar": "الشركات وجهات الاتصال والصفقات والمهام"
      },
      {
        "en": "Follow-up preparation and sales reports",
        "ar": "تجهيز المتابعات وتقارير المبيعات"
      },
      {
        "en": "CSV import/export and organization permissions",
        "ar": "استيراد وتصدير CSV وصلاحيات المؤسسة"
      }
    ],
    "progress": {
      "en": "Public sign-in screenshot captured on 2026-10-29. Features described from project documentation; authenticated workflows were not tested.",
      "ar": "تم تصوير صفحة الدخول في ٢٩ أكتوبر ٢٠٢٦. وصف الميزات من توثيق المشروع؛ لم تُختبر المهام داخل الحساب."
    },
    "issues": [],
    "suggestions": [],
    "primaryCategoryId": "business"
  },
  {
    "id": "apexyard-mahfazzti",
    "slug": "mahfazzti",
    "title": {
      "en": "Mahfazzti",
      "ar": "محفظتي"
    },
    "description": {
      "en": "A personal and household expense ledger for tracking spending, upcoming commitments, and available versus reserved money.",
      "ar": "دفتر للمصاريف الشخصية والعائلية يجمع الإنفاق والالتزامات القادمة والمبالغ المتاحة والمحجوزة."
    },
    "meta": {
      "en": "Next.js • React • TypeScript",
      "ar": "Next.js • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://mahfazzti.vercel.app/",
    "imageSrc": "/projects/mahfazzti/cover.webp",
    "galleryImages": [
      "/projects/mahfazzti/overview.webp"
    ],
    "contentMDX": {
      "en": "# Mahfazzti\n\nA personal and household expense ledger for tracking spending, upcoming commitments, and available versus reserved money.\n\n## Features\n\n- Expenses, commitments, and budget reviews\n- Private personal spaces and invited households\n- Data export and a labelled illustrative preview",
      "ar": "# محفظتي\n\nدفتر للمصاريف الشخصية والعائلية يجمع الإنفاق والالتزامات القادمة والمبالغ المتاحة والمحجوزة.\n\n## الميزات\n\n- المصروفات والالتزامات ومراجعة الميزانية\n- مساحات شخصية خاصة ومشاركة العائلة بالدعوة\n- تصدير البيانات ومعاينة ببيانات توضيحية"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Next.js",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Expenses, commitments, and budget reviews",
        "ar": "المصروفات والالتزامات ومراجعة الميزانية"
      },
      {
        "en": "Private personal spaces and invited households",
        "ar": "مساحات شخصية خاصة ومشاركة العائلة بالدعوة"
      },
      {
        "en": "Data export and a labelled illustrative preview",
        "ar": "تصدير البيانات ومعاينة ببيانات توضيحية"
      }
    ],
    "progress": {
      "en": "Public interface reviewed and screenshots captured on 2026-11-07. Features cross-checked with project documentation; authenticated and backend workflows were not tested.",
      "ar": "تمت مراجعة الواجهة العامة والتقاط الصور في ٧ نوفمبر ٢٠٢٦. روجعت الميزات مع توثيق المشروع؛ لم تُختبر المهام داخل الحساب أو الخادم."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/published/mahfazzti",
      "last_reviewed": "2026-11-07"
    },
    "primaryCategoryId": "finance"
  },
  {
    "id": "apexyard-al-dukkan",
    "slug": "al-dukkan",
    "title": {
      "en": "Dukkan",
      "ar": "دكّان"
    },
    "description": {
      "en": "A neighbourhood shop workspace connecting the seller’s daily records with a public single-shop catalog.",
      "ar": "مساحة لتنظيم يوم المحل تربط سجلات البائع بكتالوج عام لمحل واحد."
    },
    "meta": {
      "en": "Vite • React • TypeScript",
      "ar": "Vite • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://al-dukkan.vercel.app/",
    "imageSrc": "/projects/al-dukkan/cover.webp",
    "galleryImages": [
      "/projects/al-dukkan/overview.webp"
    ],
    "contentMDX": {
      "en": "# Dukkan\n\nA neighbourhood shop workspace connecting the seller’s daily records with a public single-shop catalog.\n\n## Features\n\n- Sales, stock movements, reservations, and returns\n- Guest catalog and pickup requests\n- Recorded dues and internal shop documents",
      "ar": "# دكّان\n\nمساحة لتنظيم يوم المحل تربط سجلات البائع بكتالوج عام لمحل واحد.\n\n## الميزات\n\n- المبيعات وحركة المخزون والحجوزات والمرتجعات\n- كتالوج للزوار وطلبات الاستلام\n- تسجيل المستحقات ومستندات المحل الداخلية"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Sales, stock movements, reservations, and returns",
        "ar": "المبيعات وحركة المخزون والحجوزات والمرتجعات"
      },
      {
        "en": "Guest catalog and pickup requests",
        "ar": "كتالوج للزوار وطلبات الاستلام"
      },
      {
        "en": "Recorded dues and internal shop documents",
        "ar": "تسجيل المستحقات ومستندات المحل الداخلية"
      }
    ],
    "progress": {
      "en": "Public interface reviewed and screenshots captured on 2026-11-07. Features cross-checked with project documentation; authenticated and backend workflows were not tested.",
      "ar": "تمت مراجعة الواجهة العامة والتقاط الصور في ٧ نوفمبر ٢٠٢٦. روجعت الميزات مع توثيق المشروع؛ لم تُختبر المهام داخل الحساب أو الخادم."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/published/al-dukkan",
      "last_reviewed": "2026-11-07"
    },
    "primaryCategoryId": "business"
  },
  {
    "id": "apexyard-zakarti",
    "slug": "zakarti",
    "title": {
      "en": "Zakarti",
      "ar": "ذاكرتي"
    },
    "description": {
      "en": "An Arabic daily memory-exercise game with a daily set, eight stages, and spaced word-pair retrieval.",
      "ar": "لعبة عربية لتمارين الذاكرة تجمع مجموعة يومية وثماني مراحل واسترجاع أزواج الكلمات بمراجعة متباعدة."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://zakarti.vercel.app/",
    "imageSrc": "/projects/zakarti/cover.webp",
    "galleryImages": [
      "/projects/zakarti/overview.webp"
    ],
    "contentMDX": {
      "en": "# Zakarti\n\nAn Arabic daily memory-exercise game with a daily set, eight stages, and spaced word-pair retrieval.\n\n## Features\n\n- Four daily exercises with separate activity scores\n- Eight stages and four word-pair decks\n- Guest play and clearly separated extra practice",
      "ar": "# ذاكرتي\n\nلعبة عربية لتمارين الذاكرة تجمع مجموعة يومية وثماني مراحل واسترجاع أزواج الكلمات بمراجعة متباعدة.\n\n## الميزات\n\n- أربعة تمارين يومية بنتائج منفصلة لكل نشاط\n- ثماني مراحل وأربع مجموعات لأزواج الكلمات\n- اللعب كضيف وفصل التمرين الإضافي عن الجولات المحسوبة"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Four daily exercises with separate activity scores",
        "ar": "أربعة تمارين يومية بنتائج منفصلة لكل نشاط"
      },
      {
        "en": "Eight stages and four word-pair decks",
        "ar": "ثماني مراحل وأربع مجموعات لأزواج الكلمات"
      },
      {
        "en": "Guest play and clearly separated extra practice",
        "ar": "اللعب كضيف وفصل التمرين الإضافي عن الجولات المحسوبة"
      }
    ],
    "progress": {
      "en": "Public interface reviewed and screenshots captured on 2026-11-07. Features cross-checked with project documentation; authenticated and backend workflows were not tested.",
      "ar": "تمت مراجعة الواجهة العامة والتقاط الصور في ٧ نوفمبر ٢٠٢٦. روجعت الميزات مع توثيق المشروع؛ لم تُختبر المهام داخل الحساب أو الخادم."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/published/zakarti",
      "last_reviewed": "2026-11-07"
    },
    "primaryCategoryId": "games"
  },
  {
    "id": "apexyard-daftar-eilti-el-sehhi",
    "slug": "daftar-eilti-el-sehhi",
    "title": {
      "en": "Daftar Eilti El Sehhi",
      "ar": "دفتر عيلتي الصحي"
    },
    "description": {
      "en": "A private family organizer for each member’s health paperwork, documents, and manually chosen reminder dates.",
      "ar": "دفتر عائلي خاص لتنظيم أوراق كل فرد ومستنداته الصحية ومواعيد التذكير التي تحددها العائلة."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://daftar-el-eila.vercel.app/",
    "imageSrc": "/projects/daftar-eilti-el-sehhi/cover.webp",
    "galleryImages": [
      "/projects/daftar-eilti-el-sehhi/overview.webp"
    ],
    "contentMDX": {
      "en": "# Daftar Eilti El Sehhi\n\nA private family organizer for each member’s health paperwork, documents, and manually chosen reminder dates.\n\n## Features\n\n- Separate member files and six record types\n- Documents and user-entered reminder dates\n- Family roles and a labelled guest preview",
      "ar": "# دفتر عيلتي الصحي\n\nدفتر عائلي خاص لتنظيم أوراق كل فرد ومستنداته الصحية ومواعيد التذكير التي تحددها العائلة.\n\n## الميزات\n\n- ملفات منفصلة للأفراد وستة أنواع من السجلات\n- المستندات ومواعيد التذكير المدخلة يدويًا\n- صلاحيات للعائلة وتجربة للزوار ببيانات توضيحية"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Separate member files and six record types",
        "ar": "ملفات منفصلة للأفراد وستة أنواع من السجلات"
      },
      {
        "en": "Documents and user-entered reminder dates",
        "ar": "المستندات ومواعيد التذكير المدخلة يدويًا"
      },
      {
        "en": "Family roles and a labelled guest preview",
        "ar": "صلاحيات للعائلة وتجربة للزوار ببيانات توضيحية"
      }
    ],
    "progress": {
      "en": "Public interface reviewed and screenshots captured on 2026-11-07. Features cross-checked with project documentation; authenticated and backend workflows were not tested.",
      "ar": "تمت مراجعة الواجهة العامة والتقاط الصور في ٧ نوفمبر ٢٠٢٦. روجعت الميزات مع توثيق المشروع؛ لم تُختبر المهام داخل الحساب أو الخادم."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/published/daftar-eilti-el-sehhi",
      "last_reviewed": "2026-11-07"
    },
    "primaryCategoryId": "health"
  },
  {
    "id": "apexyard-mofakker",
    "slug": "mofakker",
    "title": {
      "en": "Mofakker",
      "ar": "مفكر"
    },
    "description": {
      "en": "An Arabic planning workspace for a solo creator to turn ideas into drafts, weekly plans, and manually tracked published posts.",
      "ar": "مساحة عربية لصانع المحتوى الفردي تحول الأفكار إلى مسودات وخطة أسبوعية ومتابعة النشر اليدوي."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://mofakker.vercel.app/",
    "imageSrc": "/projects/mofakker/cover.webp",
    "galleryImages": [
      "/projects/mofakker/overview.webp"
    ],
    "contentMDX": {
      "en": "# Mofakker\n\nAn Arabic planning workspace for a solo creator to turn ideas into drafts, weekly plans, and manually tracked published posts.\n\n## Features\n\n- Idea bank and content preparation steps\n- Saturday–Friday planning and series cadence\n- Local guest workspace with data export",
      "ar": "# مفكر\n\nمساحة عربية لصانع المحتوى الفردي تحول الأفكار إلى مسودات وخطة أسبوعية ومتابعة النشر اليدوي.\n\n## الميزات\n\n- بنك أفكار وخطوات تجهيز المحتوى\n- خطة من السبت للجمعة وإيقاع للسلاسل\n- مساحة محلية للضيف مع تصدير البيانات"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Idea bank and content preparation steps",
        "ar": "بنك أفكار وخطوات تجهيز المحتوى"
      },
      {
        "en": "Saturday–Friday planning and series cadence",
        "ar": "خطة من السبت للجمعة وإيقاع للسلاسل"
      },
      {
        "en": "Local guest workspace with data export",
        "ar": "مساحة محلية للضيف مع تصدير البيانات"
      }
    ],
    "progress": {
      "en": "Public interface reviewed and screenshots captured on 2026-11-07. Features cross-checked with project documentation; authenticated and backend workflows were not tested.",
      "ar": "تمت مراجعة الواجهة العامة والتقاط الصور في ٧ نوفمبر ٢٠٢٦. روجعت الميزات مع توثيق المشروع؛ لم تُختبر المهام داخل الحساب أو الخادم."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/published/mofakker",
      "last_reviewed": "2026-11-07"
    },
    "primaryCategoryId": "creative",
    "mergedInto": {
      "projectSlug": "mohtaway",
      "mergedAt": "2026-11-14"
    }
  },
  {
    "id": "apexyard-ahwagi",
    "slug": "ahwagi",
    "title": {
      "en": "Ahwagi",
      "ar": "قهوجي"
    },
    "description": {
      "en": "An Egyptian coffeehouse arcade game about preparing and serving drink orders through a ten-shift campaign.",
      "ar": "لعبة أركيد في قهوة مصرية لتحضير طلبات المشروبات وتقديمها عبر حملة من عشر ورديات."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://ahwaggi.vercel.app/",
    "imageSrc": "/projects/ahwagi/cover.webp",
    "galleryImages": [
      "/projects/ahwagi/overview.webp"
    ],
    "contentMDX": {
      "en": "# Ahwagi\n\nAn Egyptian coffeehouse arcade game about preparing and serving drink orders through a ten-shift campaign.\n\n## Features\n\n- Ten campaign shifts and twelve drinks\n- Timed orders, patience, and shift scores\n- Guest play and local pass-the-phone scores",
      "ar": "# قهوجي\n\nلعبة أركيد في قهوة مصرية لتحضير طلبات المشروبات وتقديمها عبر حملة من عشر ورديات.\n\n## الميزات\n\n- عشر ورديات واثنا عشر مشروبًا\n- طلبات بوقت محدد وصبر الزبائن ونتائج الوردية\n- اللعب كضيف ونتائج محلية عند تبادل الهاتف"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Ten campaign shifts and twelve drinks",
        "ar": "عشر ورديات واثنا عشر مشروبًا"
      },
      {
        "en": "Timed orders, patience, and shift scores",
        "ar": "طلبات بوقت محدد وصبر الزبائن ونتائج الوردية"
      },
      {
        "en": "Guest play and local pass-the-phone scores",
        "ar": "اللعب كضيف ونتائج محلية عند تبادل الهاتف"
      }
    ],
    "progress": {
      "en": "Public interface reviewed and screenshots captured on 2026-11-07. Features cross-checked with project documentation; authenticated and backend workflows were not tested.",
      "ar": "تمت مراجعة الواجهة العامة والتقاط الصور في ٧ نوفمبر ٢٠٢٦. روجعت الميزات مع توثيق المشروع؛ لم تُختبر المهام داخل الحساب أو الخادم."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/merged/ahwagi",
      "last_reviewed": "2026-11-07"
    },
    "primaryCategoryId": "games",
    "mergedInto": {
      "projectSlug": "qahwa",
      "toolUrl": "https://q-ahwa.vercel.app/play"
    }
  },
  {
    "id": "apexyard-fisal",
    "slug": "fisal",
    "title": {
      "en": "Fisal",
      "ar": "فِصال"
    },
    "description": {
      "en": "An Arabic haggling game set in Cairo markets, with a scripted campaign and private friend-duel interfaces.",
      "ar": "لعبة فصال عربية في أسواق القاهرة، بحملة مكتوبة وواجهات لمبارزات خاصة مع الأصدقاء."
    },
    "meta": {
      "en": "Next.js • React • TypeScript",
      "ar": "Next.js • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://playfisal.vercel.app/",
    "imageSrc": "/projects/fisal/cover.webp",
    "galleryImages": [
      "/projects/fisal/overview.webp"
    ],
    "contentMDX": {
      "en": "# Fisal\n\nAn Arabic haggling game set in Cairo markets, with a scripted campaign and private friend-duel interfaces.\n\n## Features\n\n- Twenty-five campaign levels across six districts\n- Scripted negotiation and timed deals\n- Guest campaign and invite-code duel interfaces",
      "ar": "# فِصال\n\nلعبة فصال عربية في أسواق القاهرة، بحملة مكتوبة وواجهات لمبارزات خاصة مع الأصدقاء.\n\n## الميزات\n\n- خمسة وعشرون مستوى في ست مناطق\n- تفاوض مكتوب وصفقات محددة الوقت\n- حملة للضيف وواجهات مبارزات بكود دعوة"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Next.js",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Twenty-five campaign levels across six districts",
        "ar": "خمسة وعشرون مستوى في ست مناطق"
      },
      {
        "en": "Scripted negotiation and timed deals",
        "ar": "تفاوض مكتوب وصفقات محددة الوقت"
      },
      {
        "en": "Guest campaign and invite-code duel interfaces",
        "ar": "حملة للضيف وواجهات مبارزات بكود دعوة"
      }
    ],
    "progress": {
      "en": "Public interface reviewed and screenshots captured on 2026-11-07. Features cross-checked with project documentation; authenticated and backend workflows were not tested.",
      "ar": "تمت مراجعة الواجهة العامة والتقاط الصور في ٧ نوفمبر ٢٠٢٦. روجعت الميزات مع توثيق المشروع؛ لم تُختبر المهام داخل الحساب أو الخادم."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/published/hina-el-souq",
      "last_reviewed": "2026-11-07"
    },
    "primaryCategoryId": "games"
  },
  {
    "id": "apexyard-souqna-el-osboui",
    "slug": "souqna-el-osboui",
    "title": {
      "en": "Souqna El Osboui",
      "ar": "سوقنا الأسبوعي"
    },
    "description": {
      "en": "An Arabic guide to Greater Cairo’s weekly and permanent markets, organized by day, area, and practical notes.",
      "ar": "دليل عربي للأسواق الأسبوعية والدائمة في القاهرة الكبرى حسب اليوم والمنطقة والملاحظات العملية."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://souqna-el-osboui.vercel.app/",
    "imageSrc": "/projects/souqna-el-osboui/cover.webp",
    "galleryImages": [
      "/projects/souqna-el-osboui/overview.webp"
    ],
    "contentMDX": {
      "en": "# Souqna El Osboui\n\nAn Arabic guide to Greater Cairo’s weekly and permanent markets, organized by day, area, and practical notes.\n\n## Features\n\n- Day selector for weekly markets\n- Separate permanent-market directory and area filters\n- Market detail pages and private-favourites interface",
      "ar": "# سوقنا الأسبوعي\n\nدليل عربي للأسواق الأسبوعية والدائمة في القاهرة الكبرى حسب اليوم والمنطقة والملاحظات العملية.\n\n## الميزات\n\n- اختيار اليوم لعرض الأسواق الأسبوعية\n- دليل مستقل للأسواق الدائمة وتصفية حسب المنطقة\n- صفحات تفاصيل الأسواق وواجهة للمفضلة الخاصة"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Day selector for weekly markets",
        "ar": "اختيار اليوم لعرض الأسواق الأسبوعية"
      },
      {
        "en": "Separate permanent-market directory and area filters",
        "ar": "دليل مستقل للأسواق الدائمة وتصفية حسب المنطقة"
      },
      {
        "en": "Market detail pages and private-favourites interface",
        "ar": "صفحات تفاصيل الأسواق وواجهة للمفضلة الخاصة"
      }
    ],
    "progress": {
      "en": "Public interface reviewed and screenshots captured on 2026-11-07. Features cross-checked with project documentation; authenticated and backend workflows were not tested.",
      "ar": "تمت مراجعة الواجهة العامة والتقاط الصور في ٧ نوفمبر ٢٠٢٦. روجعت الميزات مع توثيق المشروع؛ لم تُختبر المهام داخل الحساب أو الخادم."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/published/souqna",
      "last_reviewed": "2026-11-07"
    },
    "primaryCategoryId": "community"
  },
  {
    "id": "apexyard-masrquiz-league-rebuild",
    "slug": "masrquiz-league-rebuild",
    "title": {
      "en": "MasrQuiz League",
      "ar": "مصر كويز"
    },
    "description": {
      "en": "An Arabic Egypt-knowledge quiz built around a shared daily five-question challenge, seasons, and separate practice.",
      "ar": "لعبة معرفة عربية عن مصر، بتحدٍّ يومي مشترك من خمسة أسئلة ومواسم وتدريب منفصل."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://masrquiz-league-rebuild.vercel.app/",
    "imageSrc": "/projects/masrquiz-league-rebuild/cover.webp",
    "galleryImages": [
      "/projects/masrquiz-league-rebuild/overview.webp"
    ],
    "contentMDX": {
      "en": "# MasrQuiz League\n\nAn Arabic Egypt-knowledge quiz built around a shared daily five-question challenge, seasons, and separate practice.\n\n## Features\n\n- Daily Egypt-knowledge challenge\n- Public standings and private-friends league interfaces\n- Separate practice and question-source information",
      "ar": "# مصر كويز\n\nلعبة معرفة عربية عن مصر، بتحدٍّ يومي مشترك من خمسة أسئلة ومواسم وتدريب منفصل.\n\n## الميزات\n\n- تحدٍّ يومي في المعرفة عن مصر\n- واجهات للترتيب العام ودوري الأصدقاء الخاص\n- تدريب منفصل ومعلومات عن مصادر الأسئلة"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Daily Egypt-knowledge challenge",
        "ar": "تحدٍّ يومي في المعرفة عن مصر"
      },
      {
        "en": "Public standings and private-friends league interfaces",
        "ar": "واجهات للترتيب العام ودوري الأصدقاء الخاص"
      },
      {
        "en": "Separate practice and question-source information",
        "ar": "تدريب منفصل ومعلومات عن مصادر الأسئلة"
      }
    ],
    "progress": {
      "en": "Public interface reviewed and screenshots captured on 2026-11-07. Features cross-checked with project documentation; authenticated and backend workflows were not tested.",
      "ar": "تمت مراجعة الواجهة العامة والتقاط الصور في ٧ نوفمبر ٢٠٢٦. روجعت الميزات مع توثيق المشروع؛ لم تُختبر المهام داخل الحساب أو الخادم."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/published/masrquiz",
      "last_reviewed": "2026-11-07"
    },
    "primaryCategoryId": "games"
  },
  {
    "id": "apexyard-mafhoom",
    "slug": "mafhoom",
    "title": {
      "en": "Mafhoom",
      "ar": "مفهوم"
    },
    "description": {
      "en": "Turn a message or notice into a reviewed, temporary action page for deciding, comparing, confirming, or acting.",
      "ar": "حوّل رسالة أو إعلانًا إلى صفحة تفاعل مؤقتة تراجع محتواها للاختيار أو المقارنة أو التأكيد أو التنفيذ."
    },
    "meta": {
      "en": "Vite • React • TypeScript",
      "ar": "Vite • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://mafhoom-psi.vercel.app/",
    "imageSrc": "/projects/mafhoom/cover.webp",
    "galleryImages": [
      "/projects/mafhoom/overview.webp"
    ],
    "contentMDX": {
      "en": "# Mafhoom\n\nTurn a message or notice into a reviewed, temporary action page for deciding, comparing, confirming, or acting.\n\n## Features\n\n- Four focused response modes\n- Creator-approved facts and private source material\n- Expiring links, closure, and source-linked outcomes",
      "ar": "# مفهوم\n\nحوّل رسالة أو إعلانًا إلى صفحة تفاعل مؤقتة تراجع محتواها للاختيار أو المقارنة أو التأكيد أو التنفيذ.\n\n## الميزات\n\n- أربعة أنماط محددة للرد\n- معلومات يوافق عليها المنشئ مع خصوصية المصدر\n- روابط بصلاحية محددة وإغلاق ونتائج مرتبطة بالمصدر"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Four focused response modes",
        "ar": "أربعة أنماط محددة للرد"
      },
      {
        "en": "Creator-approved facts and private source material",
        "ar": "معلومات يوافق عليها المنشئ مع خصوصية المصدر"
      },
      {
        "en": "Expiring links, closure, and source-linked outcomes",
        "ar": "روابط بصلاحية محددة وإغلاق ونتائج مرتبطة بالمصدر"
      }
    ],
    "progress": {
      "en": "Public interface reviewed and screenshots captured on 2026-11-07. Features cross-checked with project documentation; authenticated and backend workflows were not tested.",
      "ar": "تمت مراجعة الواجهة العامة والتقاط الصور في ٧ نوفمبر ٢٠٢٦. روجعت الميزات مع توثيق المشروع؛ لم تُختبر المهام داخل الحساب أو الخادم."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/published/mafhoom",
      "last_reviewed": "2026-11-07"
    },
    "primaryCategoryId": "productivity"
  },
  {
    "id": "apexyard-mawsimha",
    "slug": "mawsimha",
    "title": {
      "en": "Mawsimha",
      "ar": "موسمها"
    },
    "description": {
      "en": "An Egyptian seasonal-produce guide for finding what is in season, browsing the year, and preparing a shopping checklist.",
      "ar": "دليل مصري للخضار والفاكهة في موسمها، مع تصفح شهور السنة وتجهيز قائمة للسوق."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://mawsimha.vercel.app/",
    "imageSrc": "/projects/mawsimha/cover.webp",
    "galleryImages": [
      "/projects/mawsimha/overview.webp"
    ],
    "contentMDX": {
      "en": "# Mawsimha\n\nAn Egyptian seasonal-produce guide for finding what is in season, browsing the year, and preparing a shopping checklist.\n\n## Features\n\n- Current-month produce with peak-season labels\n- Search, category filters, and year-round season details\n- Cooking hints and a private-checklist interface",
      "ar": "# موسمها\n\nدليل مصري للخضار والفاكهة في موسمها، مع تصفح شهور السنة وتجهيز قائمة للسوق.\n\n## الميزات\n\n- أصناف الشهر الحالي وعلامات ذروة الموسم\n- بحث وتصفية حسب النوع وتفاصيل المواسم طوال السنة\n- أفكار للاستخدام في الطبخ وواجهة لقائمة خاصة"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Current-month produce with peak-season labels",
        "ar": "أصناف الشهر الحالي وعلامات ذروة الموسم"
      },
      {
        "en": "Search, category filters, and year-round season details",
        "ar": "بحث وتصفية حسب النوع وتفاصيل المواسم طوال السنة"
      },
      {
        "en": "Cooking hints and a private-checklist interface",
        "ar": "أفكار للاستخدام في الطبخ وواجهة لقائمة خاصة"
      }
    ],
    "progress": {
      "en": "Public interface reviewed and screenshots captured on 2026-11-07. Features cross-checked with project documentation; authenticated and backend workflows were not tested.",
      "ar": "تمت مراجعة الواجهة العامة والتقاط الصور في ٧ نوفمبر ٢٠٢٦. روجعت الميزات مع توثيق المشروع؛ لم تُختبر المهام داخل الحساب أو الخادم."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/merged/mawsimha",
      "last_reviewed": "2026-11-07"
    },
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/mawsimha",
      "branch": "main",
      "sync": "github"
    },
    "primaryCategoryId": "life",
    "mergedInto": {
      "projectSlug": "wajba",
      "toolUrl": "https://wajjba.vercel.app/seasons",
      "mergedAt": "2026-11-24"
    }
  },
  {
    "id": "apexyard-wajba",
    "slug": "wajba",
    "title": {
      "en": "wajba",
      "ar": "wajba"
    },
    "description": {
      "en": "Bilingual Arabic/English meal planner for Egyptian and MENA kitchens: recipes, weekly and monthly plans, pantry matching, a grocery list, and an in-season guide for Egyptian produce.",
      "ar": "مخطط وجبات بالعربي والإنجليزي للمطبخ المصري والعربي: وصفات وخطط أسبوعية وشهرية ومطابقة للمخزن وقائمة سوق، ودليل لما هو في موسمه من الخضار والفاكهة في مصر."
    },
    "meta": {
      "en": "Vite • React • TypeScript • Tailwind",
      "ar": "Vite • React • TypeScript • Tailwind"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://wajjba.vercel.app/",
    "logoSrc": "https://wajjba.vercel.app/favicon-32x32.png?v=2",
    "imageSrc": "/projects/wajba/cover.jpg",
    "galleryImages": [
      "/projects/wajba/experience.jpg",
      "/projects/wajba/landing.jpg"
    ],
    "contentMDX": {
      "en": "# wajba\n\nBilingual Arabic/English meal planner for Egyptian and MENA kitchens: recipes, weekly and monthly plans, pantry matching, a grocery list, and an in-season guide for Egyptian produce.\n\n## Mawsimha merge — 24 November 2026\n\nMawsimha, the Egyptian seasonal-produce guide, was merged into Wajba on 24 November 2026. Its 36-item dataset now powers the \"In Season\" view in Wajba, a public guide at https://wajjba.vercel.app/seasons, an in-season hint on grocery rows, and a \"seasonal this month\" recipe filter. Mawsimha's separate checklist and sign-in were not carried over, because Wajba's grocery list covers that need.\n\n- In Season view: https://wajjba.vercel.app/dashboard/seasons\n- Public seasonal guide: https://wajjba.vercel.app/seasons\n",
      "ar": "# wajba\n\nمخطط وجبات بالعربي والإنجليزي للمطبخ المصري والعربي: وصفات وخطط أسبوعية وشهرية ومطابقة للمخزن وقائمة سوق، ودليل لما هو في موسمه من الخضار والفاكهة في مصر.\n\n## دمج موسمها — ٢٤ نوفمبر ٢٠٢٦\n\nتم دمج موسمها، دليل الخضار والفاكهة في موسمها بمصر، داخل وجبة في ٢٤ نوفمبر ٢٠٢٦. بيانات موسمها (٣٦ صنفًا) أصبحت تشغّل عرض «في موسمه» داخل وجبة، وصفحة دليل عامة على https://wajjba.vercel.app/seasons ، وتنبيهًا بالموسم على صفوف قائمة السوق، ومرشّح «موسمي هذا الشهر» للوصفات. لم تُنقل قائمة موسمها المنفصلة ولا تسجيل الدخول، لأن قائمة السوق في وجبة تغطي هذه الحاجة.\n\n- عرض «في موسمه»: https://wajjba.vercel.app/dashboard/seasons\n- الدليل الموسمي العام: https://wajjba.vercel.app/seasons\n"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "React",
      "TypeScript",
      "Tailwind",
      "showcase"
    ],
    "status": "showcase",
    "features": [
      {
        "en": "Project Structure",
        "ar": "Project Structure"
      },
      {
        "en": "Local Development",
        "ar": "Local Development"
      },
      {
        "en": "AI Agent Guide",
        "ar": "AI Agent Guide"
      },
      {
        "en": "Team Decisions",
        "ar": "Team Decisions"
      },
      {
        "en": "Deployment target, CI ownership, and the intended Gemini/Express runtime are `Unknown / verify`.",
        "ar": "Deployment target, CI ownership, and the intended Gemini/Express runtime are `Unknown / verify`."
      },
      {
        "en": "Recipe JSON files are checked-in data artifacts; the running app imports `src/data/recipes.ts` directly.",
        "ar": "Recipe JSON files are checked-in data artifacts; the running app imports `src/data/recipes.ts` directly."
      },
      {
        "en": "In-season guide for Egyptian produce (36 items), merged from Mawsimha",
        "ar": "دليل لما هو في موسمه من الخضار والفاكهة المصرية (٣٦ صنفًا)، منقول من موسمها"
      }
    ],
    "progress": {
      "en": "Classified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence.",
      "ar": "Classified as showcase-ready by Dev Stage; this snapshot reflects the current repository evidence."
    },
    "issues": [
      {
        "en": "Unknown / verify — no issue inventory was found in the current repository sources.",
        "ar": "Unknown / verify — no issue inventory was found in the current repository sources."
      }
    ],
    "suggestions": [
      {
        "en": "Add reviewed screenshots and a fuller case study when visual evidence is available.",
        "ar": "Add reviewed screenshots and a fuller case study when visual evidence is available."
      }
    ],
    "repository": {
      "branch": "main",
      "sync": "github",
      "github": "https://github.com/Hany-R-Mahmoud/wajba"
    },
    "source": {
      "workspace": "workspace/wajba",
      "last_reviewed": "2026-07-29"
    },
    "primaryCategoryId": "life",
    "showcasePriority": 0
  },
  {
    "id": "apexyard-ala-mahli",
    "slug": "ala-mahli",
    "title": {
      "en": "Ala Mahli",
      "ar": "على مهلي"
    },
    "description": {
      "en": "Calm Egyptian-Arabic digital-skills learning: 80 guided lessons in 8 tracks plus 42 short DaqiqaLearn lessons, with safe practice and spaced reviews.",
      "ar": "مساحة هادئة لتعلّم المهارات الرقمية بالمصري: ٨٠ درسًا في ٨ مسارات، ومعاها ٤٢ درسًا قصيرًا من دقيقة ليرن، وتدريب آمن ومراجعات متباعدة."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://ala-mahli.vercel.app/",
    "imageSrc": "/projects/ala-mahli/cover.webp",
    "galleryImages": [
      "/projects/ala-mahli/overview.webp"
    ],
    "contentMDX": {
      "en": "# Ala Mahli\n\nShort Egyptian-Arabic lessons for everyday digital life, with safe practice and spaced reviews.\n\n## Features\n\n- Eighty lessons across eight everyday tracks\n- Guest lessons, read-aloud, and adjustable text size\n- Safe simulations and scheduled reviews\n\n## DaqiqaLearn merge — 17 November 2026\n\n42 short lessons from DaqiqaLearn, grouped in six additional collections, joined Ala Mahli while all 80 original lessons remained. Users can browse learning paths, practise safely, use spaced reviews, and optionally archive old DaqiqaLearn history without automatic completion credit. A new responsive landing page introduces these features; the existing learning app is at https://ala-mahli.vercel.app/app .\n\n- Unified learning paths: https://ala-mahli.vercel.app/app?view=tracks\n- Merge PR: https://github.com/Hany-R-Mahmoud/ala-mahli/pull/1\n- Landing PR: https://github.com/Hany-R-Mahmoud/ala-mahli/pull/2\n",
      "ar": "# على مهلي\n\nدروس قصيرة بالمصري للحياة الرقمية اليومية، مع تدريب آمن ومراجعة متباعدة.\n\n## الميزات\n\n- ثمانون درسًا في ثمانية مسارات يومية\n- دروس للضيف وقراءة صوتية وحجم خط قابل للتعديل\n- محاكاة آمنة ومراجعات مجدولة\n\n## دمج دقيقة ليرن — ١٧ نوفمبر ٢٠٢٦\n\nأصبحت ٤٢ درسًا قصيرًا من دقيقة ليرن، في ٦ مجموعات إضافية، جزءًا من على مهلي مع الحفاظ على الدروس الثمانين الأصلية. يمكن للزائر البدء كضيف، ومراجعة الدروس، وتجربة تدريبات آمنة، وحفظ سجل دقيقة ليرن القديم كمرجع دون احتساب النجاح تلقائيًا. صفحة التعريف الجديدة تعرض المميزات، والتطبيق التعليمي الأصلي موجود على https://ala-mahli.vercel.app/app .\n\n- المسارات والدروس القصيرة: https://ala-mahli.vercel.app/app?view=tracks\n- طلب دمج المحتوى: https://github.com/Hany-R-Mahmoud/ala-mahli/pull/1\n- طلب دمج صفحة التعريف: https://github.com/Hany-R-Mahmoud/ala-mahli/pull/2\n"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Eighty lessons across eight everyday tracks",
        "ar": "ثمانون درسًا في ثمانية مسارات يومية"
      },
      {
        "en": "Guest lessons, read-aloud, and adjustable text size",
        "ar": "دروس للضيف وقراءة صوتية وحجم خط قابل للتعديل"
      },
      {
        "en": "Safe simulations and scheduled reviews",
        "ar": "محاكاة آمنة ومراجعات مجدولة"
      },
      {
        "en": "42 extra short lessons across six DaqiqaLearn collections",
        "ar": "٤٢ درسًا قصيرًا إضافيًا في ٦ مجموعات من دقيقة ليرن"
      },
      {
        "en": "Optional DaqiqaLearn history archive without retroactive credit",
        "ar": "أرشفة اختيارية لسجل دقيقة ليرن بدون احتساب نجاح تلقائي"
      },
      {
        "en": "Responsive Arabic landing, guest-first learning and installable PWA",
        "ar": "صفحة تعريف عربية متجاوبة وتعلّم كضيف وإمكانية تثبيت التطبيق"
      }
    ],
    "progress": {
      "en": "On 17 November 2026, the DaqiqaLearn integration and landing page merged into Ala Mahli; production deployment reported READY. Latest release checks passed 25 unit tests and 15 browser tests, with one browser scenario skipped. Full editorial review of all 42 lessons and production account workflows was not claimed.",
      "ar": "في ١٧ نوفمبر ٢٠٢٦ تم دمج محتوى دقيقة ليرن وصفحة التعريف في على مهلي، وأكد Vercel جاهزية النشر. نجح ٢٥ اختبار وحدة و١٥ اختبار متصفح، مع تخطي سيناريو واحد. لم تُعتمد مراجعة تحريرية كاملة للدروس الـ٤٢ أو اختبارات شاملة للحسابات على الإنتاج."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/published/ala-mahli",
      "last_reviewed": "2026-11-07"
    },
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/ala-mahli",
      "branch": "main",
      "sync": "github"
    },
    "primaryCategoryId": "learning"
  },
  {
    "id": "apexyard-arabity",
    "slug": "arabity",
    "title": {
      "en": "Arabity",
      "ar": "عربيتي"
    },
    "description": {
      "en": "A car-care organizer for service and fuel history, renewal dates, and a printable resale record.",
      "ar": "منظم للعناية بالعربية يجمع سجل الصيانة والبنزين ومواعيد التجديد وملفًا قابلًا للطباعة وقت البيع."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://arabity.vercel.app/",
    "imageSrc": "/projects/arabity/cover.webp",
    "galleryImages": [
      "/projects/arabity/overview.webp"
    ],
    "contentMDX": {
      "en": "# Arabity\n\nA car-care organizer for service and fuel history, renewal dates, and a printable resale record.\n\n## Features\n\n- Car files with service and fuel histories\n- Renewal dates and upcoming-deadline states\n- Printable resale file and labelled guest demo",
      "ar": "# عربيتي\n\nمنظم للعناية بالعربية يجمع سجل الصيانة والبنزين ومواعيد التجديد وملفًا قابلًا للطباعة وقت البيع.\n\n## الميزات\n\n- ملفات للعربيات بسجلات الصيانة والبنزين\n- مواعيد التجديد وحالات المواعيد القريبة\n- ملف بيع قابل للطباعة وتجربة للضيف ببيانات توضيحية"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript",
      "in-progress"
    ],
    "status": "in-progress",
    "stage": "published",
    "features": [
      {
        "en": "Car files with service and fuel histories",
        "ar": "ملفات للعربيات بسجلات الصيانة والبنزين"
      },
      {
        "en": "Renewal dates and upcoming-deadline states",
        "ar": "مواعيد التجديد وحالات المواعيد القريبة"
      },
      {
        "en": "Printable resale file and labelled guest demo",
        "ar": "ملف بيع قابل للطباعة وتجربة للضيف ببيانات توضيحية"
      }
    ],
    "progress": {
      "en": "Public interface reviewed and screenshots captured on 2026-11-07. Features cross-checked with project documentation; authenticated and backend workflows were not tested.",
      "ar": "تمت مراجعة الواجهة العامة والتقاط الصور في ٧ نوفمبر ٢٠٢٦. روجعت الميزات مع توثيق المشروع؛ لم تُختبر المهام داخل الحساب أو الخادم."
    },
    "issues": [],
    "suggestions": [],
    "source": {
      "workspace": "workspace/published/arabity",
      "last_reviewed": "2026-11-07"
    },
    "primaryCategoryId": "life"
  },
  {
    "id": "apexyard-pantry-circle",
    "slug": "pantry-circle",
    "title": {
      "en": "Talabna Sawa",
      "ar": "طلبنا سوا"
    },
    "description": {
      "en": "Neighbourhood group buying for household staples.",
      "ar": "شراء جماعي للسلع الأساسية بين الجيران."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://talabna-sawa.vercel.app/",
    "imageSrc": "/projects/pantry-circle/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/pantry-circle",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Talabna Sawa\n\nGroup orders for neighbours. Compare the price after delivery, then track pickup and settlement.",
      "ar": "# طلبنا سوا\n\nاطلبوا مع الجيران، قارنوا السعر بعد التوصيل، وتابعوا الاستلام والتسوية."
    },
    "primaryCategoryId": "life",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-bayty",
    "slug": "bayty",
    "mergedInto": {
      "projectSlug": "baytna",
      "mergedAt": "2026-12-01"
    },
    "title": {
      "en": "Bayti",
      "ar": "بيتي"
    },
    "description": {
      "en": "A home board for maintenance, pantry, plants, and chores.",
      "ar": "لوحة منزلية للصيانة والمخزون والنباتات والمهام."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://bayty.vercel.app/",
    "imageSrc": "/projects/bayty/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/bayty",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Bayti\n\nA home board for maintenance, pantry, plants, and chores.",
      "ar": "# بيتي\n\nلوحة منزلية للصيانة والمخزون والنباتات والمهام."
    },
    "primaryCategoryId": "life",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-tech-hub",
    "slug": "tech-hub",
    "title": {
      "en": "Nexus 26",
      "ar": "نيكسوس ٢٦"
    },
    "description": {
      "en": "An Arabic technology report with source-linked chapters and predictions.",
      "ar": "تقرير تقني بالعربية بفصول وتوقعات مرتبطة بمصادرها."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://tech-hub-black.vercel.app/",
    "imageSrc": "/projects/tech-hub/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/tech-hub",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Nexus 26\n\nAn Arabic technology report with source-linked chapters and predictions.",
      "ar": "# نيكسوس ٢٦\n\nتقرير تقني بالعربية بفصول وتوقعات مرتبطة بمصادرها."
    },
    "primaryCategoryId": "learning",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-loghz-el-hara",
    "slug": "loghz-el-hara",
    "title": {
      "en": "Loghz El Hara",
      "ar": "لغز الحارة"
    },
    "description": {
      "en": "An interactive Egyptian neighbourhood mystery game.",
      "ar": "لعبة تحقيق تفاعلية في الحارة المصرية."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [
      {
        "en": "The public page showed its error boundary during browser review; HTTP availability does not prove gameplay works.",
        "ar": "ظهرت شاشة خطأ في الصفحة العامة أثناء المراجعة؛ استجابة الرابط لا تثبت أن اللعب يعمل."
      }
    ],
    "suggestions": [],
    "liveUrl": "https://loghz-el-hara.vercel.app/",
    "imageSrc": "/projects/loghz-el-hara/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/loghz-el-hara",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Loghz El Hara\n\nAn interactive Egyptian neighbourhood mystery game.",
      "ar": "# لغز الحارة\n\nلعبة تحقيق تفاعلية في الحارة المصرية."
    },
    "primaryCategoryId": "games",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-waslreceipt",
    "slug": "waslreceipt",
    "title": {
      "en": "WaslReceipt",
      "ar": "وصل إيصال"
    },
    "description": {
      "en": "Group-order payment records with redacted receipts and reviewed matching.",
      "ar": "سجل لمدفوعات الطلبات الجماعية بإيصالات منقحة ومطابقة يراجعها المستخدم."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://waslreceipt.vercel.app/",
    "imageSrc": "/projects/waslreceipt/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/waslreceipt",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# WaslReceipt\n\nGroup-order payment records with redacted receipts and reviewed matching.",
      "ar": "# وصل إيصال\n\nسجل لمدفوعات الطلبات الجماعية بإيصالات منقحة ومطابقة يراجعها المستخدم."
    },
    "primaryCategoryId": "business",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-turathna",
    "slug": "turathna",
    "title": {
      "en": "Turathna",
      "ar": "تراثنا"
    },
    "description": {
      "en": "Shared-device games about Egyptian proverbs and heritage.",
      "ar": "ألعاب على جهاز مشترك عن الأمثال والتراث المصري."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://turathna-eta.vercel.app/",
    "imageSrc": "/projects/turathna/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/turathna",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Turathna\n\nShared-device games about Egyptian proverbs and heritage.",
      "ar": "# تراثنا\n\nألعاب على جهاز مشترك عن الأمثال والتراث المصري."
    },
    "primaryCategoryId": "games",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-medi-flow",
    "slug": "medi-flow",
    "title": {
      "en": "Pharmos",
      "ar": "فارموس"
    },
    "description": {
      "en": "A pharmacy workspace for sales, stock, purchase orders, and refill follow-up.",
      "ar": "مساحة للصيدلية تجمع المبيعات والمخزون وطلبات الشراء ومتابعة إعادة الصرف."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://medi-flow-murex.vercel.app/",
    "imageSrc": "/projects/medi-flow/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/medi-flow",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Pharmos\n\nA pharmacy workspace for sales, stock, purchase orders, and refill follow-up.",
      "ar": "# فارموس\n\nمساحة للصيدلية تجمع المبيعات والمخزون وطلبات الشراء ومتابعة إعادة الصرف."
    },
    "primaryCategoryId": "business",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-hiraf-misr",
    "slug": "hiraf-misr",
    "title": {
      "en": "Hiraf Misr",
      "ar": "حرف مصر"
    },
    "description": {
      "en": "A source-backed atlas of Egyptian craft heritage.",
      "ar": "أطلس للحرف والتراث المصري بسجلات مرتبطة بمصادرها."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://hiraf-misr.vercel.app/",
    "imageSrc": "/projects/hiraf-misr/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/hiraf-misr",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Hiraf Misr\n\nA source-backed atlas of Egyptian craft heritage.",
      "ar": "# حرف مصر\n\nأطلس للحرف والتراث المصري بسجلات مرتبطة بمصادرها."
    },
    "primaryCategoryId": "community",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-dawarha",
    "slug": "dawarha",
    "title": {
      "en": "Dawwarha",
      "ar": "دوّرها"
    },
    "description": {
      "en": "A household register for repair, borrowing, food rescue, and reuse.",
      "ar": "سجل منزلي للإصلاح والاستعارة وإنقاذ الطعام وإعادة الاستخدام."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://dawarha.vercel.app/",
    "imageSrc": "/projects/dawarha/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/dawarha",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Dawwarha\n\nA household register for repair, borrowing, food rescue, and reuse.",
      "ar": "# دوّرها\n\nسجل منزلي للإصلاح والاستعارة وإنقاذ الطعام وإعادة الاستخدام."
    },
    "primaryCategoryId": "life",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-zera3a",
    "slug": "zera3a",
    "title": {
      "en": "Zera3a",
      "ar": "زراعة"
    },
    "description": {
      "en": "A Cairo balcony garden diary and seasonal watering planner.",
      "ar": "يوميات لزراعة البلكونة في القاهرة وتنظيم الري حسب الموسم."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://zera3a-three.vercel.app/",
    "imageSrc": "/projects/zera3a/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/zera3a",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Zera3a\n\nA Cairo balcony garden diary and seasonal watering planner.",
      "ar": "# زراعة\n\nيوميات لزراعة البلكونة في القاهرة وتنظيم الري حسب الموسم."
    },
    "primaryCategoryId": "life",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-tool-gateway",
    "slug": "tool-gateway",
    "title": {
      "en": "Gateway",
      "ar": "بوابة الأدوات"
    },
    "description": {
      "en": "A local console for reviewing AI-agent tool permissions and audit changes.",
      "ar": "لوحة محلية لمراجعة صلاحيات أدوات الوكلاء وتغييراتها."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://tool-gateway-eta.vercel.app/",
    "imageSrc": "/projects/tool-gateway/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/tool-gateway",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Gateway\n\nA local console for reviewing AI-agent tool permissions and audit changes.",
      "ar": "# بوابة الأدوات\n\nلوحة محلية لمراجعة صلاحيات أدوات الوكلاء وتغييراتها."
    },
    "primaryCategoryId": "developer",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-waraki",
    "slug": "waraki",
    "title": {
      "en": "Waraki",
      "ar": "ورقي"
    },
    "description": {
      "en": "A family checklist for preparing documents before government-office visits.",
      "ar": "قوائم للأسرة لتجهيز الأوراق قبل زيارة المصالح الحكومية."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://waraki.vercel.app/",
    "imageSrc": "/projects/waraki/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/waraki",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Waraki\n\nA family checklist for preparing documents before government-office visits.",
      "ar": "# ورقي\n\nقوائم للأسرة لتجهيز الأوراق قبل زيارة المصالح الحكومية."
    },
    "primaryCategoryId": "life",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-coffee-scene",
    "slug": "coffee-scene",
    "title": {
      "en": "CoffeeScene",
      "ar": "مشهد القهوة"
    },
    "description": {
      "en": "Cairo café quests, sourced venue records, and a private scene book.",
      "ar": "مهام لاكتشاف مقاهي القاهرة بسجلات موثقة ودفتر زيارات خاص."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://coffee-scene.vercel.app/",
    "imageSrc": "/projects/coffee-scene/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/coffee-scene",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# CoffeeScene\n\nCairo café quests, sourced venue records, and a private scene book.",
      "ar": "# مشهد القهوة\n\nمهام لاكتشاف مقاهي القاهرة بسجلات موثقة ودفتر زيارات خاص."
    },
    "primaryCategoryId": "community",
    "portfolioVisibility": "listed",
    "mergedInto": {
      "projectSlug": "qahwa",
      "toolUrl": "https://q-ahwa.vercel.app/places"
    }
  },
  {
    "id": "apexyard-qahwa",
    "slug": "qahwa",
    "title": {
      "en": "Qahwa",
      "ar": "قهوة"
    },
    "description": {
      "en": "A coffee companion for brewing at home, learning about drinks, discovering Cairo cafés, and playing through café shifts.",
      "ar": "رفيق لتحضير القهوة في البيت، والتعرّف على المشروبات، واكتشاف مقاهي القاهرة، ولعب ورديات المقهى."
    },
    "meta": {
      "en": "TanStack Start • React • Neon",
      "ar": "TanStack Start • React • Neon"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://q-ahwa.vercel.app/",
    "imageSrc": "/projects/qahwa/home.jpg",
    "galleryImages": [
      "/projects/qahwa/brew.jpg"
    ],
    "contentMDX": {
      "en": "# Qahwa\n\nA guided brew timer and bean log, a coffee atlas, a Cairo café guide, and a café shift game.",
      "ar": "# قهوة\n\nمؤقت تحضير وسجل للبن، وأطلس لمشروبات القهوة، ودليل لمقاهي القاهرة، ولعبة ورديات المقهى."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Coffee",
      "Brewing",
      "Cairo",
      "TanStack Start",
      "React",
      "Neon"
    ],
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/qahwa",
      "branch": "main",
      "sync": "github"
    },
    "primaryCategoryId": "life",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-dev-tools-toolbox",
    "slug": "dev-tools-toolbox",
    "title": {
      "en": "Odda",
      "ar": "عُدّة"
    },
    "description": {
      "en": "Three local developer tools in one workspace without an account.",
      "ar": "ثلاث أدوات محلية للمطور في مساحة واحدة بدون حساب."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://dev-tools-toolbox.vercel.app/",
    "imageSrc": "/projects/dev-tools-toolbox/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/dev-tools-toolbox",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Odda\n\nThree local developer tools in one workspace without an account.",
      "ar": "# عُدّة\n\nثلاث أدوات محلية للمطور في مساحة واحدة بدون حساب."
    },
    "primaryCategoryId": "developer",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-brand-studio",
    "slug": "brand-studio",
    "title": {
      "en": "Brand Studio",
      "ar": "استوديو"
    },
    "description": {
      "en": "An Arabic brand-kit and social-card studio.",
      "ar": "استوديو عربي لإنشاء الهوية وبطاقات التواصل."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://haweya-studio.vercel.app/",
    "imageSrc": "/projects/brand-studio/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/brand-studio",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Brand Studio\n\nAn Arabic brand-kit and social-card studio.",
      "ar": "# استوديو\n\nاستوديو عربي لإنشاء الهوية وبطاقات التواصل."
    },
    "primaryCategoryId": "creative",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-nuba",
    "slug": "nuba",
    "title": {
      "en": "Nuba",
      "ar": "نوبة"
    },
    "description": {
      "en": "A sourced bilingual atlas of Egyptian Nubian heritage.",
      "ar": "أطلس موثق بلغتين للتراث النوبي المصري."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://al-nuba.vercel.app/",
    "imageSrc": "/projects/nuba/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/nuba",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Nuba\n\nA sourced bilingual atlas of Egyptian Nubian heritage.",
      "ar": "# نوبة\n\nأطلس موثق بلغتين للتراث النوبي المصري."
    },
    "primaryCategoryId": "community",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-memory-book",
    "slug": "memory-book",
    "title": {
      "en": "memory-book",
      "ar": "memory-book"
    },
    "description": {
      "en": "A private local family memory archive with milestones, stories, photos, tags, and exportable albums. Runs entirely on your device — no cloud, no paid services.",
      "ar": "A private local family memory archive with milestones, stories, photos, tags, and exportable albums. Runs entirely on your device — no cloud, no paid services."
    },
    "meta": {
      "en": "Next.js • Vite • React • TypeScript • Tailwind • Vitest",
      "ar": "Next.js • Vite • React • TypeScript • Tailwind • Vitest"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "/projects/memory-book/publication.jpg",
    "galleryImages": [],
    "contentMDX": {
      "en": "# memory-book\n\nA private local family memory archive with milestones, stories, photos, tags, and exportable albums. Runs entirely on your device — no cloud, no paid services.",
      "ar": "# memory-book\n\nA private local family memory archive with milestones, stories, photos, tags, and exportable albums. Runs entirely on your device — no cloud, no paid services."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Next.js",
      "Vite",
      "React",
      "TypeScript",
      "Tailwind",
      "Vitest",
      "in-progress"
    ],
    "status": "in-progress",
    "features": [
      {
        "en": "Frontend: Next.js 16 App Router + React 19 + TypeScript",
        "ar": "Frontend: Next.js 16 App Router + React 19 + TypeScript"
      },
      {
        "en": "Styling: Tailwind CSS v4 with custom design tokens (amber primary, warm neutrals, dark mode)",
        "ar": "Styling: Tailwind CSS v4 with custom design tokens (amber primary, warm neutrals, dark mode)"
      },
      {
        "en": "Database: SQLite via `better-sqlite3` (zero-config, file-based)",
        "ar": "Database: SQLite via `better-sqlite3` (zero-config, file-based)"
      },
      {
        "en": "Validation: Zod schemas on both client and server",
        "ar": "Validation: Zod schemas on both client and server"
      },
      {
        "en": "File Storage: Local filesystem (`data/photos/`)",
        "ar": "File Storage: Local filesystem (`data/photos/`)"
      },
      {
        "en": "State: React client components with fetch-based data loading",
        "ar": "State: React client components with fetch-based data loading"
      }
    ],
    "progress": {
      "en": "Classified as in progress by Dev Stage; implementation and scope are still evolving.",
      "ar": "Classified as in progress by Dev Stage; implementation and scope are still evolving."
    },
    "issues": [
      {
        "en": "No conventional test directory was detected.",
        "ar": "No conventional test directory was detected."
      },
      {
        "en": "No GitHub remote is configured; updates remain local.",
        "ar": "No GitHub remote is configured; updates remain local."
      }
    ],
    "suggestions": [
      {
        "en": "Record the next milestone and known blockers in this portfolio document.",
        "ar": "Record the next milestone and known blockers in this portfolio document."
      }
    ],
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/memory-book",
      "branch": "main",
      "sync": "github"
    },
    "source": {
      "workspace": "workspace/memory-book",
      "last_reviewed": "2026-07-29"
    },
    "liveUrl": "https://mem-book.vercel.app/",
    "stage": "published",
    "primaryCategoryId": "life",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-mohakat",
    "slug": "mohakat",
    "title": {
      "en": "mohakat",
      "ar": "mohakat"
    },
    "description": {
      "en": "This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).",
      "ar": "This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app)."
    },
    "meta": {
      "en": "Next.js • React • TypeScript • Tailwind",
      "ar": "Next.js • React • TypeScript • Tailwind"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "/projects/mohakat/publication.jpg",
    "galleryImages": [],
    "contentMDX": {
      "en": "# mohakat\n\nThis is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).",
      "ar": "# mohakat\n\nThis is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app)."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind",
      "prototype"
    ],
    "status": "prototype",
    "features": [
      {
        "en": "Next.js Documentation - learn about Next.js features and API.",
        "ar": "Next.js Documentation - learn about Next.js features and API."
      },
      {
        "en": "Learn Next.js - an interactive Next.js tutorial.",
        "ar": "Learn Next.js - an interactive Next.js tutorial."
      }
    ],
    "progress": {
      "en": "Classified as a prototype by Dev Stage; evidence and scope remain early-stage.",
      "ar": "Classified as a prototype by Dev Stage; evidence and scope remain early-stage."
    },
    "issues": [
      {
        "en": "No test command is declared in package.json.",
        "ar": "No test command is declared in package.json."
      },
      {
        "en": "No conventional test directory was detected.",
        "ar": "No conventional test directory was detected."
      },
      {
        "en": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.",
        "ar": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace."
      }
    ],
    "suggestions": [
      {
        "en": "Add a focused automated test command for the highest-risk behavior.",
        "ar": "Add a focused automated test command for the highest-risk behavior."
      },
      {
        "en": "Record the next milestone and known blockers in this portfolio document.",
        "ar": "Record the next milestone and known blockers in this portfolio document."
      }
    ],
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/mohakat",
      "branch": "main",
      "sync": "github"
    },
    "source": {
      "workspace": "workspace/mohakat",
      "last_reviewed": "2026-07-29"
    },
    "liveUrl": "https://mohakat-silk.vercel.app/",
    "stage": "published",
    "portfolioVisibility": "listed",
    "primaryCategoryId": "games"
  },
  {
    "id": "apexyard-eldakheel",
    "slug": "eldakheel",
    "mergedInto": {
      "projectSlug": "sahra",
      "mergedAt": "2026-12-01"
    },
    "title": {
      "en": "Eldakheel",
      "ar": "الدخيل"
    },
    "description": {
      "en": "An Egyptian secret-word deduction game for shared play.",
      "ar": "لعبة استنتاج مصرية بكلمة سرية للعب الجماعي."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://eldakheel.vercel.app/",
    "imageSrc": "/projects/eldakheel/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/eldakheel",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Eldakheel\n\nAn Egyptian secret-word deduction game for shared play.",
      "ar": "# الدخيل\n\nلعبة استنتاج مصرية بكلمة سرية للعب الجماعي."
    },
    "primaryCategoryId": "games",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-tahfeez",
    "slug": "tahfeez",
    "title": {
      "en": "Tahfeez",
      "ar": "تحفيز"
    },
    "description": {
      "en": "An Arabic workspace for hosting trivia nights and scoring rounds.",
      "ar": "مساحة عربية لإدارة ليالي الأسئلة والجولات والنقاط."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://tahfeez-liard.vercel.app/",
    "imageSrc": "/projects/tahfeez/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/tahfeez",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Tahfeez\n\nAn Arabic workspace for hosting trivia nights and scoring rounds.",
      "ar": "# تحفيز\n\nمساحة عربية لإدارة ليالي الأسئلة والجولات والنقاط."
    },
    "primaryCategoryId": "games",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-tagseet",
    "slug": "tagseet",
    "title": {
      "en": "Tagseet",
      "ar": "تقسيط"
    },
    "description": {
      "en": "An EGP installment calculator for comparing payment scenarios.",
      "ar": "حاسبة تقسيط بالجنيه المصري لمقارنة سيناريوهات السداد."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://tagseet.vercel.app/",
    "imageSrc": "/projects/tagseet/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/tagseet",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Tagseet\n\nAn EGP installment calculator for comparing payment scenarios.",
      "ar": "# تقسيط\n\nحاسبة تقسيط بالجنيه المصري لمقارنة سيناريوهات السداد."
    },
    "primaryCategoryId": "finance",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-bayan",
    "slug": "bayan",
    "title": {
      "en": "Bayan",
      "ar": "بيان"
    },
    "description": {
      "en": "Collect, clean, chart, and review team data with traceable steps.",
      "ar": "جمع بيانات الفرق وتنظيفها ورسمها ومراجعتها بخطوات قابلة للتتبع."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://bayan-mu-two.vercel.app/",
    "imageSrc": "/projects/bayan/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/bayan",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Bayan\n\nCollect, clean, chart, and review team data with traceable steps.",
      "ar": "# بيان\n\nجمع بيانات الفرق وتنظيفها ورسمها ومراجعتها بخطوات قابلة للتتبع."
    },
    "primaryCategoryId": "business",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-inkdraft",
    "slug": "inkdraft",
    "title": {
      "en": "InkDraft",
      "ar": "مسودة الحبر"
    },
    "description": {
      "en": "Offline team card battles on one shared device.",
      "ar": "معارك بطاقات للفرق على جهاز مشترك بدون إنترنت."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://inkdraft-tau.vercel.app/",
    "imageSrc": "/projects/inkdraft/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/team-strategy",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# InkDraft\n\nOffline team card battles on one shared device.",
      "ar": "# مسودة الحبر\n\nمعارك بطاقات للفرق على جهاز مشترك بدون إنترنت."
    },
    "primaryCategoryId": "games",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-fogofwar",
    "slug": "fogofwar",
    "title": {
      "en": "Fog of War",
      "ar": "رادار الضباب"
    },
    "description": {
      "en": "An offline shared-device radar hunt for friends.",
      "ar": "لعبة بحث بالرادار للأصدقاء على جهاز مشترك بدون إنترنت."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://fogofwar-ebon.vercel.app/",
    "imageSrc": "/projects/fogofwar/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/team-strategy",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Fog of War\n\nAn offline shared-device radar hunt for friends.",
      "ar": "# رادار الضباب\n\nلعبة بحث بالرادار للأصدقاء على جهاز مشترك بدون إنترنت."
    },
    "primaryCategoryId": "games",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-3ale2",
    "slug": "3ale2",
    "title": {
      "en": "3ale2",
      "ar": "عالق"
    },
    "description": {
      "en": "A context-linked discussion workspace for comments on audio, video, images, and receipt lines.",
      "ar": "مساحة نقاش تربط التعليقات بمواضع محددة في الصوت والفيديو والصور وسطور الإيصالات."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [
      {
        "en": "The public deployment stayed on the context-pack loading screen during review.",
        "ar": "ظلت النسخة العامة على شاشة تحميل حزمة السياق أثناء المراجعة."
      }
    ],
    "suggestions": [],
    "liveUrl": "https://3ale2.vercel.app/",
    "imageSrc": "/projects/3ale2/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/3ale2",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# 3ale2\n\nA context-linked discussion workspace for comments on audio, video, images, and receipt lines.",
      "ar": "# عالق\n\nمساحة نقاش تربط التعليقات بمواضع محددة في الصوت والفيديو والصور وسطور الإيصالات."
    },
    "primaryCategoryId": "productivity",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-squad-tactics",
    "slug": "squad-tactics",
    "title": {
      "en": "squad-tactics",
      "ar": "squad-tactics"
    },
    "description": {
      "en": "SquadTactics — Turn-Based 3D Team Tactics Battle on a Hex Grid",
      "ar": "SquadTactics — Turn-Based 3D Team Tactics Battle on a Hex Grid"
    },
    "meta": {
      "en": "Vite • TypeScript • Vitest",
      "ar": "Vite • TypeScript • Vitest"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "/projects/squad-tactics/publication.jpg",
    "galleryImages": [],
    "contentMDX": {
      "en": "# squad-tactics\n\nSquadTactics — Turn-Based 3D Team Tactics Battle on a Hex Grid",
      "ar": "# squad-tactics\n\nSquadTactics — Turn-Based 3D Team Tactics Battle on a Hex Grid"
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "Vite",
      "TypeScript",
      "Vitest",
      "in-progress"
    ],
    "status": "in-progress",
    "features": [
      {
        "en": "Stack: TypeScript 5, Vite 5, Three.js, GSAP 3, PeerJS 1.5, Vitest, Playwright",
        "ar": "Stack: TypeScript 5, Vite 5, Three.js, GSAP 3, PeerJS 1.5, Vitest, Playwright"
      },
      {
        "en": "No React, no framework, no UI library — raw TypeScript",
        "ar": "No React, no framework, no UI library — raw TypeScript"
      },
      {
        "en": "No accounts, no central server, no auth — WebRTC peer-to-peer with PeerJS public STUN",
        "ar": "No accounts, no central server, no auth — WebRTC peer-to-peer with PeerJS public STUN"
      },
      {
        "en": "`dist/index.html` opens without a server (file:// — single-player / hot-seat / inspection only; multiplayer needs internet for the PeerJS broker)",
        "ar": "`dist/index.html` opens without a server (file:// — single-player / hot-seat / inspection only; multiplayer needs internet for the PeerJS broker)"
      },
      {
        "en": "Tap a hex to move / an enemy to attack",
        "ar": "Tap a hex to move / an enemy to attack"
      },
      {
        "en": "Virtual controls in the bottom HUD",
        "ar": "Virtual controls in the bottom HUD"
      }
    ],
    "progress": {
      "en": "Classified as in progress by Dev Stage; implementation and scope are still evolving.",
      "ar": "Classified as in progress by Dev Stage; implementation and scope are still evolving."
    },
    "issues": [
      {
        "en": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace.",
        "ar": "This workspace is not an independent Git repository; it is managed by the Dev Stage parent workspace."
      }
    ],
    "suggestions": [
      {
        "en": "Record the next milestone and known blockers in this portfolio document.",
        "ar": "Record the next milestone and known blockers in this portfolio document."
      }
    ],
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/team-strategy",
      "branch": "main",
      "sync": "github"
    },
    "source": {
      "workspace": "workspace/squad-tactics",
      "last_reviewed": "2026-07-29"
    },
    "liveUrl": "https://squadtactics.vercel.app/",
    "stage": "published",
    "primaryCategoryId": "games",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-tradefleet",
    "slug": "tradefleet",
    "title": {
      "en": "TradeFleet",
      "ar": "أسطول"
    },
    "description": {
      "en": "A shared-device fleet trading strategy game.",
      "ar": "لعبة استراتيجية لتجارة الأساطيل على جهاز مشترك."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://al-ostool.vercel.app/",
    "imageSrc": "/projects/tradefleet/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/team-strategy",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# TradeFleet\n\nA shared-device fleet trading strategy game.",
      "ar": "# أسطول\n\nلعبة استراتيجية لتجارة الأساطيل على جهاز مشترك."
    },
    "primaryCategoryId": "games",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-auctionhouse",
    "slug": "auctionhouse",
    "title": {
      "en": "Auction House",
      "ar": "المزاد"
    },
    "description": {
      "en": "An offline Egyptian auction game on one device.",
      "ar": "لعبة مزايدة مصرية على جهاز واحد بدون إنترنت."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://al-mazad.vercel.app/",
    "imageSrc": "/projects/auctionhouse/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/team-strategy",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Auction House\n\nAn offline Egyptian auction game on one device.",
      "ar": "# المزاد\n\nلعبة مزايدة مصرية على جهاز واحد بدون إنترنت."
    },
    "primaryCategoryId": "games",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-baytna",
    "slug": "baytna",
    "title": {
      "en": "Baytna",
      "ar": "بيتنا"
    },
    "description": {
      "en": "A bilingual family board for events, tasks, schoolwork, and shopping.",
      "ar": "لوحة عائلية بلغتين للمواعيد والمهام والمدرسة والمشتريات."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://bayt-na.vercel.app/",
    "imageSrc": "/projects/baytna/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/baytna",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Baytna\n\nA bilingual family board for events, tasks, schoolwork, and shopping.",
      "ar": "# بيتنا\n\nلوحة عائلية بلغتين للمواعيد والمهام والمدرسة والمشتريات."
    },
    "primaryCategoryId": "life",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-whoami3d",
    "slug": "whoami3d",
    "title": {
      "en": "WhoAmI3D",
      "ar": "مين أنا"
    },
    "description": {
      "en": "A twenty-questions party game for three to eight players.",
      "ar": "لعبة جماعية بعشرين سؤالًا لثلاثة إلى ثمانية لاعبين."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://whoami3d.vercel.app/",
    "imageSrc": "/projects/whoami3d/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/whoami3d",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# WhoAmI3D\n\nA twenty-questions party game for three to eight players.",
      "ar": "# مين أنا\n\nلعبة جماعية بعشرين سؤالًا لثلاثة إلى ثمانية لاعبين."
    },
    "primaryCategoryId": "games",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-nokhba",
    "slug": "nokhba",
    "title": {
      "en": "Nokhba",
      "ar": "نخبة"
    },
    "description": {
      "en": "A bilingual local-first technical interview preparation workspace.",
      "ar": "مساحة محلية بلغتين للتحضير للمقابلات التقنية."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://nokh-ba.vercel.app/",
    "imageSrc": "/projects/nokhba/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/nokhba",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Nokhba\n\nA bilingual local-first technical interview preparation workspace.",
      "ar": "# نخبة\n\nمساحة محلية بلغتين للتحضير للمقابلات التقنية."
    },
    "primaryCategoryId": "learning",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-sahra",
    "slug": "sahra",
    "title": {
      "en": "Sahra",
      "ar": "سهرة"
    },
    "description": {
      "en": "Egyptian social game nights with shared-device rounds and scores.",
      "ar": "ليالي ألعاب اجتماعية مصرية بجولات ونقاط على جهاز مشترك."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://el-sahra.vercel.app/",
    "imageSrc": "/projects/sahra/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/sahra",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Sahra\n\nEgyptian social game nights with shared-device rounds and scores.",
      "ar": "# سهرة\n\nليالي ألعاب اجتماعية مصرية بجولات ونقاط على جهاز مشترك."
    },
    "primaryCategoryId": "games",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-faker-el-efeh",
    "slug": "faker-el-efeh",
    "title": {
      "en": "Faker El Efeh",
      "ar": "فاكر الإفيه؟"
    },
    "description": {
      "en": "Short Egyptian film-quote quizzes and shareable challenges.",
      "ar": "جولات قصيرة لتخمين الإفيهات المصرية وتحديات قابلة للمشاركة."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://faker-el-efeh.vercel.app/",
    "imageSrc": "/projects/faker-el-efeh/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/faker-el-efeh",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Faker El Efeh\n\nShort Egyptian film-quote quizzes and shareable challenges.",
      "ar": "# فاكر الإفيه؟\n\nجولات قصيرة لتخمين الإفيهات المصرية وتحديات قابلة للمشاركة."
    },
    "primaryCategoryId": "games",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-wanees",
    "slug": "wanees",
    "title": {
      "en": "Wannas",
      "ar": "وناس"
    },
    "description": {
      "en": "An Arabic local medication-dose and reminder tracker.",
      "ar": "متابعة عربية محلية لجرعات الدواء والتذكيرات."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://wan-nas.vercel.app/",
    "imageSrc": "/projects/wanees/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/wannas",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Wannas\n\nAn Arabic local medication-dose and reminder tracker.",
      "ar": "# وناس\n\nمتابعة عربية محلية لجرعات الدواء والتذكيرات."
    },
    "primaryCategoryId": "health",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-nour-cancer-fellow",
    "slug": "nour-cancer-fellow",
    "title": {
      "en": "Nour Cancer Fellow",
      "ar": "نور"
    },
    "description": {
      "en": "A published deployment of the Yahya cancer-information guide.",
      "ar": "نسخة منشورة من دليل يحيا لمعلومات رحلة السرطان."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://nour-cancer-fellow.vercel.app/",
    "imageSrc": "/projects/nour-cancer-fellow/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/yahya-cancer-fellow",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Nour Cancer Fellow\n\nA published deployment of the Yahya cancer-information guide.",
      "ar": "# نور\n\nنسخة منشورة من دليل يحيا لمعلومات رحلة السرطان."
    },
    "primaryCategoryId": "health",
    "portfolioVisibility": "removed"
  },
  {
    "id": "apexyard-yalla-nel3ab",
    "slug": "yalla-nel3ab",
      "progress": {
        "en": "Offline arcade night is in private review.",
        "ar": "ليلة التحديات من غير نت في مراجعة خاصة."
      },
    "title": {
      "en": "Yalla Nel3ab",
      "ar": "يلا نلعب"
    },
    "description": {
      "en": "Explore classic games, learn their rules and play supported games solo or with friends.",
      "ar": "استكشف ألعاب كلاسيكية واتعلّم قواعدها والعب الألعاب المتاحة لوحدك أو مع أصحابك."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://yalla-nel3ab-two.vercel.app/",
    "imageSrc": "/projects/yalla-nel3ab/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/yalla-nel3ab",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Yalla Nel3ab\n\nExplore classic games, learn their rules and play supported games solo or with friends.",
      "ar": "# يلا نلعب\n\nاستكشف ألعاب كلاسيكية واتعلّم قواعدها والعب الألعاب المتاحة لوحدك أو مع أصحابك."
    },
    "primaryCategoryId": "games",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-balance-bureau",
    "slug": "balance-bureau",
    "title": {
      "en": "Balance Bureau",
      "ar": "مكتب الميزان"
    },
    "description": {
      "en": "Find a fake parcel on a balance in a series of deduction puzzles.",
      "ar": "اكتشف الطرد المزيّف بالميزان في سلسلة ألغاز استنتاج."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://balance-bureau-jet.vercel.app/",
    "imageSrc": "/projects/balance-bureau/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/balance-bureau",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Balance Bureau\n\nFind a fake parcel on a balance in a series of deduction puzzles.",
      "ar": "# مكتب الميزان\n\nاكتشف الطرد المزيّف بالميزان في سلسلة ألغاز استنتاج."
    },
    "primaryCategoryId": "games",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-warsha",
    "slug": "warsha",
    "title": {
      "en": "Warsha",
      "ar": "ورشة"
    },
    "description": {
      "en": "A bilingual creative party game with solo challenges and pass-the-phone rounds.",
      "ar": "لعبة إبداعية بلغتين فيها تحديات فردية وجولات بتبادل الموبايل."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://warsha-lime.vercel.app/",
    "imageSrc": "/projects/warsha/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/warsha",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Warsha\n\nA bilingual creative party game with solo challenges and pass-the-phone rounds.",
      "ar": "# ورشة\n\nلعبة إبداعية بلغتين فيها تحديات فردية وجولات بتبادل الموبايل."
    },
    "primaryCategoryId": "games",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-brief-match",
    "slug": "brief-match",
    "title": {
      "en": "BriefMatch",
      "ar": "بريف ماتش"
    },
    "description": {
      "en": "An Egyptian marketplace demo for brand and creator campaigns, with structured briefs and approvals.",
      "ar": "عرض تجريبي لمنصة مصرية لحملات الشركات وصناع المحتوى بموجزات وموافقات موثّقة."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://brief-match.vercel.app/",
    "imageSrc": "/projects/brief-match/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/brief-match",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# BriefMatch\n\nAn Egyptian marketplace demo for brand and creator campaigns, with structured briefs and approvals.",
      "ar": "# بريف ماتش\n\nعرض تجريبي لمنصة مصرية لحملات الشركات وصناع المحتوى بموجزات وموافقات موثّقة."
    },
    "primaryCategoryId": "business",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-shoplisting",
    "slug": "shoplisting",
    "title": {
      "en": "ShopListing AI",
      "ar": "قوائم المتاجر"
    },
    "description": {
      "en": "Turn product photos into listing drafts checked against marketplace rules.",
      "ar": "حوّل صور المنتجات لمسودات قوائم بيع تتراجع حسب قواعد كل سوق."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://shoplisting.vercel.app/",
    "imageSrc": "/projects/shoplisting/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/shoplisting",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# ShopListing AI\n\nTurn product photos into listing drafts checked against marketplace rules.",
      "ar": "# قوائم المتاجر\n\nحوّل صور المنتجات لمسودات قوائم بيع تتراجع حسب قواعد كل سوق."
    },
    "primaryCategoryId": "business",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-side-count",
    "slug": "side-count",
    "title": {
      "en": "Side Count",
      "ar": "سايد كاونت"
    },
    "description": {
      "en": "Track hours, income and expenses for side jobs and calculate what you earn per hour.",
      "ar": "سجّل ساعات الشغل الجانبي ودخله ومصاريفه واحسب بتكسب كام في الساعة."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://side-count.vercel.app/",
    "imageSrc": "/projects/side-count/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/side-count",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Side Count\n\nTrack hours, income and expenses for side jobs and calculate what you earn per hour.",
      "ar": "# سايد كاونت\n\nسجّل ساعات الشغل الجانبي ودخله ومصاريفه واحسب بتكسب كام في الساعة."
    },
    "primaryCategoryId": "finance",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-slide-forge",
    "slug": "slide-forge",
    "title": {
      "en": "Slide Forge",
      "ar": "صانع العروض"
    },
    "description": {
      "en": "Build slides from a topic, notes or a spreadsheet in Arabic or English.",
      "ar": "اعمل عرض من موضوع أو ملاحظات أو جدول بالعربي أو بالإنجليزي."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://slide-forger.vercel.app/",
    "imageSrc": "/projects/slide-forge/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/slide-forge",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Slide Forge\n\nBuild slides from a topic, notes or a spreadsheet in Arabic or English.",
      "ar": "# صانع العروض\n\nاعمل عرض من موضوع أو ملاحظات أو جدول بالعربي أو بالإنجليزي."
    },
    "primaryCategoryId": "creative",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-tagroba-shoghl",
    "slug": "tagroba-shoghl",
    "title": {
      "en": "Tagroba Shoghl",
      "ar": "تجربة شغل"
    },
    "description": {
      "en": "Explore work situations through short practice scenarios.",
      "ar": "جرّب مواقف من الشغل في سيناريوهات تدريب قصيرة."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://tagroba-shoghl.vercel.app/",
    "imageSrc": "/projects/tagroba-shoghl/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/tagroba-shoghl",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Tagroba Shoghl\n\nExplore work situations through short practice scenarios.",
      "ar": "# تجربة شغل\n\nجرّب مواقف من الشغل في سيناريوهات تدريب قصيرة."
    },
    "primaryCategoryId": "learning",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-saqia",
    "slug": "saqia",
    "title": {
      "en": "Saqia",
      "ar": "ساقية"
    },
    "description": {
      "en": "Build machines to solve puzzles with gears, water, light and electricity.",
      "ar": "ركّب آلات عشان تحل ألغاز بالتروس والمية والضوء والكهرباء."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://saqia-five.vercel.app/",
    "imageSrc": "/projects/saqia/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/saqia",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Saqia\n\nBuild machines to solve puzzles with gears, water, light and electricity.",
      "ar": "# ساقية\n\nركّب آلات عشان تحل ألغاز بالتروس والمية والضوء والكهرباء."
    },
    "primaryCategoryId": "games",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-itfaqna-tashteeba",
    "slug": "itfaqna-tashteeba",
    "title": {
      "en": "Itfaqna Tashteeba",
      "ar": "اتفقنا تشطيبة"
    },
    "description": {
      "en": "Track contractor quotes, agreed work and changes during a renovation.",
      "ar": "سجّل عروض المقاولين وبنود الاتفاق والتغييرات وقت التشطيب."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://itfaqna-tashteeba.vercel.app/",
    "imageSrc": "/projects/itfaqna-tashteeba/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/itfaqna-tashteeba",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Itfaqna Tashteeba\n\nTrack contractor quotes, agreed work and changes during a renovation.",
      "ar": "# اتفقنا تشطيبة\n\nسجّل عروض المقاولين وبنود الاتفاق والتغييرات وقت التشطيب."
    },
    "primaryCategoryId": "life",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-raseed",
    "slug": "raseed",
    "title": {
      "en": "Raseed",
      "ar": "رصيد"
    },
    "description": {
      "en": "Track work evidence, credentials and mentoring for career reviews.",
      "ar": "سجّل شواهد الشغل والشهادات والإرشاد عشان تجهّز مراجعتك المهنية."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://raseed-rho.vercel.app/",
    "imageSrc": "/projects/raseed/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/raseed",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Raseed\n\nTrack work evidence, credentials and mentoring for career reviews.",
      "ar": "# رصيد\n\nسجّل شواهد الشغل والشهادات والإرشاد عشان تجهّز مراجعتك المهنية."
    },
    "primaryCategoryId": "productivity",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-khayt",
    "slug": "khayt",
    "title": {
      "en": "Khayt",
      "ar": "خيط"
    },
    "description": {
      "en": "A bilingual writing studio with a story bible and continuity checks.",
      "ar": "مساحة كتابة بلغتين فيها مرجع للقصة وفحص لاتساق أحداثها."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://khayt-xi.vercel.app/",
    "imageSrc": "/projects/khayt/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/khayt",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Khayt\n\nA bilingual writing studio with a story bible and continuity checks.",
      "ar": "# خيط\n\nمساحة كتابة بلغتين فيها مرجع للقصة وفحص لاتساق أحداثها."
    },
    "primaryCategoryId": "creative",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-rafiq-bahr",
    "slug": "rafiq-bahr",
    "title": {
      "en": "Rafiq Bahr",
      "ar": "رفيق بحر"
    },
    "description": {
      "en": "Explore diving and fishing spots in Egypt and log trips and gear.",
      "ar": "استكشف أماكن الغوص والصيد في مصر وسجّل رحلاتك وعدّتك."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://rafiq-bahr.vercel.app/",
    "imageSrc": "/projects/rafiq-bahr/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/rafiq-bahr",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Rafiq Bahr\n\nExplore diving and fishing spots in Egypt and log trips and gear.",
      "ar": "# رفيق بحر\n\nاستكشف أماكن الغوص والصيد في مصر وسجّل رحلاتك وعدّتك."
    },
    "primaryCategoryId": "life",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-ui-contract",
    "slug": "ui-contract",
    "title": {
      "en": "Contract Studio",
      "ar": "عقد الواجهة"
    },
    "description": {
      "en": "Compare component APIs and design tokens to catch breaking library changes.",
      "ar": "قارن واجهات المكونات وقيم التصميم عشان تكتشف تغييرات المكتبات اللي ممكن تكسّر التوافق."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://ui-contracts.vercel.app/",
    "imageSrc": "/projects/ui-contract/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/ui-contract",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Contract Studio\n\nCompare component APIs and design tokens to catch breaking library changes.",
      "ar": "# عقد الواجهة\n\nقارن واجهات المكونات وقيم التصميم عشان تكتشف تغييرات المكتبات اللي ممكن تكسّر التوافق."
    },
    "primaryCategoryId": "developer",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-al-sira-atlas",
    "slug": "al-sira-atlas",
    "title": {
      "en": "Al-Sira Atlas",
      "ar": "أطلس السيرة"
    },
    "description": {
      "en": "Explore Egyptian folk epics through recorded performances and their sources.",
      "ar": "استكشف السير الشعبية المصرية من خلال تسجيلات الأداء ومصادرها."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://al-sira-atlas.vercel.app/",
    "imageSrc": "/projects/al-sira-atlas/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/al-sira-atlas",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Al-Sira Atlas\n\nExplore Egyptian folk epics through recorded performances and their sources.",
      "ar": "# أطلس السيرة\n\nاستكشف السير الشعبية المصرية من خلال تسجيلات الأداء ومصادرها."
    },
    "primaryCategoryId": "creative",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-hissa",
    "slug": "hissa",
    "title": {
      "en": "Hissa",
      "ar": "حصة"
    },
    "description": {
      "en": "A neighborhood buying-club ledger for group orders and settlement reviews.",
      "ar": "دفتر لنادي شراء في الحي ينظّم الطلبات الجماعية ومراجعة التسويات."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "imageSrc": "/projects/hissa/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/hissa",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Hissa\n\nA neighborhood buying-club ledger for group orders and settlement reviews.",
      "ar": "# حصة\n\nدفتر لنادي شراء في الحي ينظّم الطلبات الجماعية ومراجعة التسويات."
    },
    "primaryCategoryId": "community",
    "portfolioVisibility": "removed",
    "mergedInto": {
      "projectSlug": "pantry-circle",
      "mergedAt": "2026-12-10"
    }
  },
  {
    "id": "apexyard-wodoh",
    "slug": "wodoh",
    "title": {
      "en": "Wodoh",
      "ar": "وضوح"
    },
    "description": {
      "en": "Check video captions and fit audio descriptions in the browser.",
      "ar": "راجع الترجمة النصية واضبط الوصف الصوتي للفيديو من المتصفح."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://wodoh-drab.vercel.app/",
    "imageSrc": "/projects/wodoh/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/wodoh",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Wodoh\n\nCheck video captions and fit audio descriptions in the browser.",
      "ar": "# وضوح\n\nراجع الترجمة النصية واضبط الوصف الصوتي للفيديو من المتصفح."
    },
    "primaryCategoryId": "creative",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-waha-fern-rescue-garden",
    "slug": "waha-fern-rescue-garden",
    "title": {
      "en": "Waha Fern Rescue Garden",
      "ar": "واحة إنقاذ السرخس"
    },
    "description": {
      "en": "A bilingual game about caring for a small ecosystem in a jar.",
      "ar": "لعبة بلغتين عن رعاية نظام بيئي صغير جوه برطمان."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://waha-fern-rescue-garden.vercel.app/",
    "imageSrc": "/projects/waha-fern-rescue-garden/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/waha-fern-rescue-garden",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Waha Fern Rescue Garden\n\nA bilingual game about caring for a small ecosystem in a jar.",
      "ar": "# واحة إنقاذ السرخس\n\nلعبة بلغتين عن رعاية نظام بيئي صغير جوه برطمان."
    },
    "primaryCategoryId": "games",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-day-pilot",
    "slug": "day-pilot",
    "title": {
      "en": "Day Pilot",
      "ar": "داي بايلوت"
    },
    "description": {
      "en": "Review a morning brief and fit tasks into the gaps in your schedule.",
      "ar": "راجع ملخص الصبح ووزّع مهامك على الوقت الفاضي في جدولك."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://day2pilot.vercel.app/",
    "imageSrc": "/projects/day-pilot/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/day-pilot",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Day Pilot\n\nReview a morning brief and fit tasks into the gaps in your schedule.",
      "ar": "# داي بايلوت\n\nراجع ملخص الصبح ووزّع مهامك على الوقت الفاضي في جدولك."
    },
    "primaryCategoryId": "productivity",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-dof3a",
    "slug": "dof3a",
    "title": {
      "en": "Dof3a",
      "ar": "دفعة"
    },
    "description": {
      "en": "Track production batches, labels and recalls for small makers.",
      "ar": "سجّل دفعات الإنتاج والملصقات والاسترجاع للمصنّعين الصغار."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://dof3a-snowy.vercel.app/",
    "imageSrc": "/projects/dof3a/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/dof3a",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Dof3a\n\nTrack production batches, labels and recalls for small makers.",
      "ar": "# دفعة\n\nسجّل دفعات الإنتاج والملصقات والاسترجاع للمصنّعين الصغار."
    },
    "primaryCategoryId": "business",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-nesma",
    "slug": "nesma",
    "title": {
      "en": "Nesma",
      "ar": "نسمة"
    },
    "description": {
      "en": "Plan around hourly heat risk for households, neighbors and crews.",
      "ar": "خطّط حسب خطر الحر ساعة بساعة للأسرة والجيران وفرق العمل."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://nesma-pi.vercel.app/",
    "imageSrc": "/projects/nesma/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/nesma",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Nesma\n\nPlan around hourly heat risk for households, neighbors and crews.",
      "ar": "# نسمة\n\nخطّط حسب خطر الحر ساعة بساعة للأسرة والجيران وفرق العمل."
    },
    "primaryCategoryId": "health",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-rasad",
    "slug": "rasad",
    "title": {
      "en": "Rasad",
      "ar": "رصد"
    },
    "description": {
      "en": "A private field journal for trees, nature and nights under the sky.",
      "ar": "دفتر ميداني خاص لملاحظات الأشجار والطبيعة والسماء بالليل."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://rasad-omega.vercel.app/",
    "imageSrc": "/projects/rasad/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/rasad",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Rasad\n\nA private field journal for trees, nature and nights under the sky.",
      "ar": "# رصد\n\nدفتر ميداني خاص لملاحظات الأشجار والطبيعة والسماء بالليل."
    },
    "primaryCategoryId": "life",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-sakanmove",
    "slug": "sakanmove",
    "title": {
      "en": "SakanMove",
      "ar": "سكن موف"
    },
    "description": {
      "en": "Plan a move with a checklist, a spending ledger and utility tasks.",
      "ar": "رتّب نقلة البيت بقائمة مهام ودفتر مصاريف ومتابعة للمرافق."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://sakanmove.vercel.app/",
    "imageSrc": "/projects/sakanmove/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/sakanmove",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# SakanMove\n\nPlan a move with a checklist, a spending ledger and utility tasks.",
      "ar": "# سكن موف\n\nرتّب نقلة البيت بقائمة مهام ودفتر مصاريف ومتابعة للمرافق."
    },
    "primaryCategoryId": "life",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-tayseer",
    "slug": "tayseer",
    "title": {
      "en": "Tayseer",
      "ar": "تيسير"
    },
    "description": {
      "en": "Organize travel documents and preparation in one place.",
      "ar": "رتّب مستندات السفر وتجهيزاته في مكان واحد."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://tayseer-hazel.vercel.app/",
    "imageSrc": "/projects/tayseer/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/tayseer",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Tayseer\n\nOrganize travel documents and preparation in one place.",
      "ar": "# تيسير\n\nرتّب مستندات السفر وتجهيزاته في مكان واحد."
    },
    "primaryCategoryId": "life",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-mutah",
    "slug": "mutah",
    "title": {
      "en": "Mutah",
      "ar": "متاح"
    },
    "description": {
      "en": "Review accessibility and localization issues before a product release.",
      "ar": "راجع مشاكل سهولة الوصول والتعريب قبل إطلاق المنتج."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://mutah-xi.vercel.app/",
    "imageSrc": "/projects/mutah/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/mutah",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Mutah\n\nReview accessibility and localization issues before a product release.",
      "ar": "# متاح\n\nراجع مشاكل سهولة الوصول والتعريب قبل إطلاق المنتج."
    },
    "primaryCategoryId": "developer",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-release-room",
    "slug": "release-room",
    "title": {
      "en": "Release Room",
      "ar": "غرفة الإصدار"
    },
    "description": {
      "en": "Run a release checklist, record launch decisions and keep a rollback ledger.",
      "ar": "تابع قائمة الإصدار وسجّل قرارات الإطلاق وخطوات الرجوع."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://releaseroom.vercel.app/",
    "imageSrc": "/projects/release-room/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/release-room",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Release Room\n\nRun a release checklist, record launch decisions and keep a rollback ledger.",
      "ar": "# غرفة الإصدار\n\nتابع قائمة الإصدار وسجّل قرارات الإطلاق وخطوات الرجوع."
    },
    "primaryCategoryId": "developer",
    "portfolioVisibility": "listed",
    "mergedInto": {
      "projectSlug": "growth-kit",
      "toolUrl": "https://etlaqa-kit.vercel.app/#releases",
      "mergedAt": "2026-11-25"
    }
  },
  {
    "id": "apexyard-hibr",
    "slug": "hibr",
    "title": {
      "en": "Hibr",
      "ar": "حبر"
    },
    "description": {
      "en": "An Arabic-first Markdown scratchpad for taking and organizing notes.",
      "ar": "مفكرة بالعربي لكتابة الملاحظات وتنظيمها بتنسيق ماركداون."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://hibr-seven.vercel.app/",
    "imageSrc": "/projects/hibr/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/hibr",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Hibr\n\nAn Arabic-first Markdown scratchpad for taking and organizing notes.",
      "ar": "# حبر\n\nمفكرة بالعربي لكتابة الملاحظات وتنظيمها بتنسيق ماركداون."
    },
    "primaryCategoryId": "productivity",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-madrasa-link",
    "slug": "madrasa-link",
    "title": {
      "en": "Madrasa Link",
      "ar": "مدرسة لينك"
    },
    "description": {
      "en": "A bilingual school–family demo for notices, permissions, attendance and appointments.",
      "ar": "عرض تجريبي بلغتين يربط المدرسة بالأسرة للإشعارات والموافقات والحضور والمواعيد."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://madrasa-link.vercel.app/",
    "imageSrc": "/projects/madrasa-link/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/madrasa-link",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Madrasa Link\n\nA bilingual school–family demo for notices, permissions, attendance and appointments.",
      "ar": "# مدرسة لينك\n\nعرض تجريبي بلغتين يربط المدرسة بالأسرة للإشعارات والموافقات والحضور والمواعيد."
    },
    "primaryCategoryId": "learning",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-shuhra",
    "slug": "shuhra",
    "title": {
      "en": "Shuhra",
      "ar": "شهرة"
    },
    "description": {
      "en": "Turn selected projects into a shareable client pitch in Arabic or English.",
      "ar": "حوّل مشاريع مختارة لعرض عميل قابل للمشاركة بالعربي أو بالإنجليزي."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://shuhra-livid.vercel.app/",
    "imageSrc": "/projects/shuhra/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/shuhra",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Shuhra\n\nTurn selected projects into a shareable client pitch in Arabic or English.",
      "ar": "# شهرة\n\nحوّل مشاريع مختارة لعرض عميل قابل للمشاركة بالعربي أو بالإنجليزي."
    },
    "primaryCategoryId": "business",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-el-sherka",
    "slug": "el-sherka",
    "title": {
      "en": "Skills Agency",
      "ar": "وكالة المهارات"
    },
    "description": {
      "en": "Explore coding-agent skills and see when to use them in a workflow.",
      "ar": "استكشف مهارات وكلاء البرمجة واعرف إمتى تستخدم كل مهارة في سير الشغل."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://el-sherka.vercel.app/",
    "imageSrc": "/projects/el-sherka/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/el-sherka",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Skills Agency\n\nExplore coding-agent skills and see when to use them in a workflow.",
      "ar": "# وكالة المهارات\n\nاستكشف مهارات وكلاء البرمجة واعرف إمتى تستخدم كل مهارة في سير الشغل."
    },
    "primaryCategoryId": "developer",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-type-sync-desk",
    "slug": "type-sync-desk",
    "title": {
      "en": "Type-Sync Desk",
      "ar": "جسر التايبات"
    },
    "description": {
      "en": "Compare a Postgres schema with TypeScript types and spot drift by table.",
      "ar": "قارن مخطط قاعدة البيانات بأنواع تايب سكريبت واكتشف الفروق لكل جدول."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://type-sync-desk.vercel.app/",
    "imageSrc": "/projects/type-sync-desk/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/type-sync-desk",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Type-Sync Desk\n\nCompare a Postgres schema with TypeScript types and spot drift by table.",
      "ar": "# جسر التايبات\n\nقارن مخطط قاعدة البيانات بأنواع تايب سكريبت واكتشف الفروق لكل جدول."
    },
    "primaryCategoryId": "developer",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-mashaa",
    "slug": "mashaa",
    "title": {
      "en": "Mashaa",
      "ar": "مشاع"
    },
    "description": {
      "en": "Manage shared items, reservations and loans in a building or co-op.",
      "ar": "نظّم الأدوات المشتركة والحجوزات والإعارات في العمارة أو التعاونية."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://mashaa-ten.vercel.app/",
    "imageSrc": "/projects/mashaa/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/mashaa",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Mashaa\n\nManage shared items, reservations and loans in a building or co-op.",
      "ar": "# مشاع\n\nنظّم الأدوات المشتركة والحجوزات والإعارات في العمارة أو التعاونية."
    },
    "primaryCategoryId": "community",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-amana",
    "slug": "amana",
    "title": {
      "en": "Amana",
      "ar": "أمانة"
    },
    "description": {
      "en": "Map digital accounts, backup access and instructions for trusted people.",
      "ar": "رتّب حساباتك الرقمية والنسخ الاحتياطية وتعليمات الوصول للأشخاص اللي بتثق فيهم."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://amana-eosin.vercel.app/",
    "imageSrc": "/projects/amana/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/amana",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Amana\n\nMap digital accounts, backup access and instructions for trusted people.",
      "ar": "# أمانة\n\nرتّب حساباتك الرقمية والنسخ الاحتياطية وتعليمات الوصول للأشخاص اللي بتثق فيهم."
    },
    "primaryCategoryId": "life",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-trust-canvas",
    "slug": "trust-canvas",
    "title": {
      "en": "Trust Canvas",
      "ar": "لوحة الثقة"
    },
    "description": {
      "en": "Map how a feature handles data and document risks, mitigations and owners.",
      "ar": "ارسم مسار البيانات في الميزة وسجّل المخاطر وطرق تقليلها والمسؤولين عنها."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://trust-canvas.vercel.app/",
    "imageSrc": "/projects/trust-canvas/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/trust-canvas",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Trust Canvas\n\nMap how a feature handles data and document risks, mitigations and owners.",
      "ar": "# لوحة الثقة\n\nارسم مسار البيانات في الميزة وسجّل المخاطر وطرق تقليلها والمسؤولين عنها."
    },
    "primaryCategoryId": "developer",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-aleef",
    "slug": "aleef",
    "title": {
      "en": "Aleef",
      "ar": "أليف"
    },
    "description": {
      "en": "Keep a pet passport and track daily care, vaccines and documents.",
      "ar": "احفظ ملف حيوانك الأليف وتابع الرعاية اليومية والتطعيمات والمستندات."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://aleef-amber.vercel.app/",
    "imageSrc": "/projects/aleef/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/aleef",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Aleef\n\nKeep a pet passport and track daily care, vaccines and documents.",
      "ar": "# أليف\n\nاحفظ ملف حيوانك الأليف وتابع الرعاية اليومية والتطعيمات والمستندات."
    },
    "primaryCategoryId": "life",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-thabat",
    "slug": "thabat",
    "title": {
      "en": "Thabat",
      "ar": "ثبات"
    },
    "description": {
      "en": "A calm companion for quitting betting and chasing losses — on your phone, with no account and no server.",
      "ar": "رفيق هادي للتوقف عن المراهنات وملاحقة الخسارة — على التليفون، من غير حساب ومن غير سيرفر."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://thabbat.vercel.app/",
    "imageSrc": "/projects/thabat/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/thabat",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Thabat\n\nA calm companion for quitting betting and chasing losses — on your phone, with no account and no server.",
      "ar": "# ثبات\n\nرفيق هادي للتوقف عن المراهنات وملاحقة الخسارة — على التليفون، من غير حساب ومن غير سيرفر."
    },
    "primaryCategoryId": "health",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-re3aya",
    "slug": "re3aya",
    "title": {
      "en": "Re3aya",
      "ar": "رعاية"
    },
    "description": {
      "en": "One circle for siblings sharing care of their parents: visits, tasks, appointments and fair expense splits, with a family WhatsApp summary in one tap.",
      "ar": "دايرة واحدة للإخوات: الزيارات والمهام والمواعيد والمصاريف بحساب عادل، وملخص لواتساب العيلة بضغطة."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://re3aya.vercel.app/",
    "imageSrc": "/projects/re3aya/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/re3aya",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Re3aya\n\nOne circle for siblings sharing care of their parents: visits, tasks, appointments and fair expense splits, with a family WhatsApp summary in one tap.",
      "ar": "# رعاية\n\nدايرة واحدة للإخوات: الزيارات والمهام والمواعيد والمصاريف بحساب عادل، وملخص لواتساب العيلة بضغطة."
    },
    "primaryCategoryId": "life",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-sodfa",
    "slug": "sodfa",
    "title": {
      "en": "Sodfa",
      "ar": "صدفة"
    },
    "description": {
      "en": "One card a day — a place, craft, word, dish or person you would not have searched for — cited to its sources, under four minutes, then it stops.",
      "ar": "كل يوم كارت واحد: مكان، حرفة، كلمة، أكلة أو شخص — موثّق بمصادره، في أقل من ٤ دقايق، وبعدين بيقف."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://sodffa.vercel.app/",
    "imageSrc": "/projects/sodfa/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/sodfa",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Sodfa\n\nOne card a day — a place, craft, word, dish or person you would not have searched for — cited to its sources, under four minutes, then it stops.",
      "ar": "# صدفة\n\nكل يوم كارت واحد: مكان، حرفة، كلمة، أكلة أو شخص — موثّق بمصادره، في أقل من ٤ دقايق، وبعدين بيقف."
    },
    "primaryCategoryId": "life",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-mujam",
    "slug": "mujam",
    "title": {
      "en": "Mujam",
      "ar": "معجم"
    },
    "description": {
      "en": "An in-browser Arabic OpenType lab: a feature inventory by shaping role, HarfBuzz proof for each feature, a kashida report and ready-made CSS.",
      "ar": "مختبر OpenType عربي داخل المتصفح: جرد الميزات بدورها في التشكيل، وإثبات كل ميزة بتشكيل HarfBuzz، وتقرير كشيدة، وكود CSS جاهز."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://mujjam.vercel.app/",
    "imageSrc": "/projects/mujam/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/mujam",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Mujam\n\nAn in-browser Arabic OpenType lab: a feature inventory by shaping role, HarfBuzz proof for each feature, a kashida report and ready-made CSS.",
      "ar": "# معجم\n\nمختبر OpenType عربي داخل المتصفح: جرد الميزات بدورها في التشكيل، وإثبات كل ميزة بتشكيل HarfBuzz، وتقرير كشيدة، وكود CSS جاهز."
    },
    "primaryCategoryId": "developer",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-mahatat",
    "slug": "mahatat",
    "title": {
      "en": "Mahatat",
      "ar": "محطات"
    },
    "description": {
      "en": "Plan a trip and price the ticket across Cairo's metro, light rail and monorail — offline and without an account.",
      "ar": "احسب رحلتك وسعر تذكرتها في المترو والقطار الخفيف والمونوريل — من غير نت ومن غير حساب."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://mahatat.vercel.app/",
    "imageSrc": "/projects/mahatat/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/mahatat",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Mahatat\n\nPlan a trip and price the ticket across Cairo's metro, light rail and monorail — offline and without an account.",
      "ar": "# محطات\n\nاحسب رحلتك وسعر تذكرتها في المترو والقطار الخفيف والمونوريل — من غير نت ومن غير حساب."
    },
    "primaryCategoryId": "life",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-safeer",
    "slug": "safeer",
    "title": {
      "en": "Safeer",
      "ar": "سفير"
    },
    "description": {
      "en": "A Schengen 90/180 day calculator for Egyptian travellers: count days, plan your next stay and check 91 destinations. Offline and bilingual.",
      "ar": "حاسبة 90/180 يوم شنغن للمسافرين المصريين: احسب أيامك وخطّط لإقامتك الجاية وراجع ٩١ وجهة. تشتغل بدون نت وبالعربي والإنجليزي."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://saffeer.vercel.app/",
    "imageSrc": "/projects/safeer/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/safeer",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Safeer\n\nA Schengen 90/180 day calculator for Egyptian travellers: count days, plan your next stay and check 91 destinations. Offline and bilingual.",
      "ar": "# سفير\n\nحاسبة 90/180 يوم شنغن للمسافرين المصريين: احسب أيامك وخطّط لإقامتك الجاية وراجع ٩١ وجهة. تشتغل بدون نت وبالعربي والإنجليزي."
    },
    "primaryCategoryId": "life",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-el-farq",
    "slug": "el-farq",
    "title": {
      "en": "Farq",
      "ar": "فرق"
    },
    "description": {
      "en": "A quote desk for small-business buyers: paste supplier quotes, get one landed price per unit, check specs and split orders by need date.",
      "ar": "مكتب عروض أسعار للمشتريات الصغيرة: الزق العروض، واحصل على سعر واصل واحد للوحدة، وراجع المواصفات وقسّم الطلب حسب ميعاد الاحتياج."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://el-farq.vercel.app/",
    "imageSrc": "/projects/el-farq/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/el-farq",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Farq\n\nA quote desk for small-business buyers: paste supplier quotes, get one landed price per unit, check specs and split orders by need date.",
      "ar": "# فرق\n\nمكتب عروض أسعار للمشتريات الصغيرة: الزق العروض، واحصل على سعر واصل واحد للوحدة، وراجع المواصفات وقسّم الطلب حسب ميعاد الاحتياج."
    },
    "primaryCategoryId": "business",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-kashf",
    "slug": "kashf",
    "title": {
      "en": "Kashf",
      "ar": "كشف"
    },
    "description": {
      "en": "A free bilingual inspection kit: Uncertain is a real answer, with offline visits, tracked findings and evidence bundles anyone can verify.",
      "ar": "عدّة معاينة مجانية بالعربي والإنجليزي: «مش متأكد» إجابة حقيقية، مع زيارات بدون نت وملاحظات متتبّعة وحزم أدلة يقدر أي حد يتحقق منها."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://kashff.vercel.app/",
    "imageSrc": "/projects/kashf/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/kashf",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Kashf\n\nA free bilingual inspection kit: Uncertain is a real answer, with offline visits, tracked findings and evidence bundles anyone can verify.",
      "ar": "# كشف\n\nعدّة معاينة مجانية بالعربي والإنجليزي: «مش متأكد» إجابة حقيقية، مع زيارات بدون نت وملاحظات متتبّعة وحزم أدلة يقدر أي حد يتحقق منها."
    },
    "primaryCategoryId": "business",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-elly-bena",
    "slug": "elly-bena",
    "title": {
      "en": "Elly Bena",
      "ar": "اللي بينا"
    },
    "description": {
      "en": "A private 20-minute weekly sit-down for couples: question cards, a calm repair flow, goals and date ideas. Offline, with no account and no server.",
      "ar": "جلسة أسبوعية خاصة لمدة ٢٠ دقيقة للزوجين: كروت أسئلة ومسار هادي للصلح وأهداف وأفكار خروجات. بدون نت، من غير حساب ومن غير سيرفر."
    },
    "meta": {
      "en": "Web application",
      "ar": "تطبيق ويب"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "galleryImages": [],
    "isPublished": true,
    "featured": false,
    "tags": [
      "in-progress"
    ],
    "status": "in-progress",
    "features": [],
    "issues": [],
    "suggestions": [],
    "liveUrl": "https://elly-bena.vercel.app/",
    "imageSrc": "/projects/elly-bena/publication.jpg",
    "stage": "published",
    "repository": {
      "github": "https://github.com/Hany-R-Mahmoud/elly-bena",
      "branch": "main",
      "sync": "github"
    },
    "contentMDX": {
      "en": "# Elly Bena\n\nA private 20-minute weekly sit-down for couples: question cards, a calm repair flow, goals and date ideas. Offline, with no account and no server.",
      "ar": "# اللي بينا\n\nجلسة أسبوعية خاصة لمدة ٢٠ دقيقة للزوجين: كروت أسئلة ومسار هادي للصلح وأهداف وأفكار خروجات. بدون نت، من غير حساب ومن غير سيرفر."
    },
    "primaryCategoryId": "life",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-mukhtabar",
    "slug": "mukhtabar",
    "title": {
      "en": "Mukhtabar",
      "ar": "مختبر"
    },
    "description": {
      "en": "Plan ad tests, compare results, and record a clear verdict.",
      "ar": "خطط لاختبارات الإعلانات وقارن النتائج وسجل القرار."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://mukhttabar.vercel.app/",
    "imageSrc": "/projects/mukhtabar/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Mukhtabar\n\nPlan ad tests, compare results, and record a clear verdict.",
      "ar": "# مختبر\n\nخطط لاختبارات الإعلانات وقارن النتائج وسجل القرار."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript"
    ],
    "status": "showcase",
    "stage": "published",
    "primaryCategoryId": "creative",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-hirafi",
    "slug": "hirafi",
    "title": {
      "en": "Hirafi",
      "ar": "حرفي"
    },
    "description": {
      "en": "Manage jobs, quotes, invoices, and customer reviews for your trade business.",
      "ar": "نظم الشغل وعروض الأسعار والفواتير وتقييمات العملاء."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://7iraffy.vercel.app/",
    "imageSrc": "/projects/hirafi/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Hirafi\n\nManage jobs, quotes, invoices, and customer reviews for your trade business.",
      "ar": "# حرفي\n\nنظم الشغل وعروض الأسعار والفواتير وتقييمات العملاء."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript"
    ],
    "status": "showcase",
    "stage": "published",
    "primaryCategoryId": "business",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-hudoor",
    "slug": "hudoor",
    "title": {
      "en": "Hudoor",
      "ar": "حضور"
    },
    "description": {
      "en": "Follow a 12-week attention training programme with reading, listening, and feed exercises.",
      "ar": "تابع برنامجًا لتدريب الانتباه لمدة اثني عشر أسبوعًا بجلسات قراءة واستماع وتمارين لتنظيم تصفح المحتوى."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://7udoor.vercel.app/",
    "imageSrc": "/projects/hudoor/cover.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Hudoor\n\nFollow a 12-week attention training programme with reading, listening, and feed exercises.",
      "ar": "# حضور\n\nتابع برنامجًا لتدريب الانتباه لمدة اثني عشر أسبوعًا بجلسات قراءة واستماع وتمارين لتنظيم تصفح المحتوى."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript"
    ],
    "status": "showcase",
    "stage": "published",
    "primaryCategoryId": "productivity",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-barah",
    "slug": "barah",
    "title": {
      "en": "Barah",
      "ar": "براح"
    },
    "description": {
      "en": "An offline toolkit for stress and low mood, with mood check-ins, journaling, breathing, and grounding exercises.",
      "ar": "أدوات للاستخدام من غير إنترنت للتعامل مع الضغط والمزاج المنخفض، فيها تسجيل للمزاج ويوميات وتمارين تنفّس وتأريض."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://barah-three.vercel.app/",
    "imageSrc": "https://barah-three.vercel.app/art/og-image.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Barah\n\nAn offline toolkit for stress and low mood, with mood check-ins, journaling, breathing, and grounding exercises.",
      "ar": "# براح\n\nأدوات للاستخدام من غير إنترنت للتعامل مع الضغط والمزاج المنخفض، فيها تسجيل للمزاج ويوميات وتمارين تنفّس وتأريض."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript"
    ],
    "status": "showcase",
    "stage": "published",
    "primaryCategoryId": "health",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-nafas-taweel",
    "slug": "nafas-taweel",
    "title": {
      "en": "Nafas Taweel",
      "ar": "نفس طويل"
    },
    "description": {
      "en": "An offline toolkit for quitting smoking, with a quit plan, progress tracking, and tools for cravings.",
      "ar": "أدوات للاستخدام من غير إنترنت للإقلاع عن التدخين، فيها خطة للإقلاع ومتابعة للتقدم وتمارين للتعامل مع الرغبة في التدخين."
    },
    "meta": {
      "en": "TanStack Start • React • TypeScript",
      "ar": "TanStack Start • React • TypeScript"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "liveUrl": "https://nafas-taweel.vercel.app/",
    "imageSrc": "https://nafas-taweel.vercel.app/art/og-image.webp",
    "galleryImages": [],
    "contentMDX": {
      "en": "# Nafas Taweel\n\nAn offline toolkit for quitting smoking, with a quit plan, progress tracking, and tools for cravings.",
      "ar": "# نفس طويل\n\nأدوات للاستخدام من غير إنترنت للإقلاع عن التدخين، فيها خطة للإقلاع ومتابعة للتقدم وتمارين للتعامل مع الرغبة في التدخين."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "TanStack Start",
      "React",
      "TypeScript"
    ],
    "status": "showcase",
    "stage": "published",
    "primaryCategoryId": "health",
    "portfolioVisibility": "listed"
  },
  {
    "id": "apexyard-devopsatlas",
    "slug": "devopsatlas",
    "title": {
      "en": "DevOpsAtlas",
      "ar": "أطلس عمليات التطوير"
    },
    "description": {
      "en": "Repository review and deployment checks now live in the Dev2Ops workbench.",
      "ar": "تتوفر مراجعة المستودعات وفحوص النشر الآن في مساحة عمل ديف تو أوبس."
    },
    "meta": {
      "en": "DevOps learning",
      "ar": "تدريب على عمليات التطوير"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "/projects/dev2ops/cover.jpg",
    "galleryImages": [],
    "contentMDX": {
      "en": "# DevOpsAtlas\n\nRepository review and deployment checks now live in the Dev2Ops workbench.",
      "ar": "# أطلس عمليات التطوير\n\nتتوفر مراجعة المستودعات وفحوص النشر الآن في مساحة عمل ديف تو أوبس."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "DevOps"
    ],
    "status": "showcase",
    "stage": "published",
    "primaryCategoryId": "games",
    "portfolioVisibility": "listed",
    "mergedInto": {
      "projectSlug": "dev2ops",
      "mergedAt": "2026-11-30",
      "toolUrl": "https://dev2ops.vercel.app/workbench"
    }
  },
  {
    "id": "apexyard-learn-by-fixing",
    "slug": "learn-by-fixing",
    "title": {
      "en": "LearnByFixing",
      "ar": "تعلّم بالإصلاح"
    },
    "description": {
      "en": "Guided troubleshooting and transfer practice now live in the Dev2Ops workbench.",
      "ar": "يتوفر التدريب على تشخيص الأعطال وتطبيق المهارة في حالات جديدة الآن في مساحة عمل ديف تو أوبس."
    },
    "meta": {
      "en": "DevOps learning",
      "ar": "تدريب على عمليات التطوير"
    },
    "category": "Web",
    "client": {
      "en": "Independent",
      "ar": "مستقل"
    },
    "role": {
      "en": "Founder & Builder",
      "ar": "المؤسس والمطور"
    },
    "year": "2026",
    "imageSrc": "/projects/dev2ops/cover.jpg",
    "galleryImages": [],
    "contentMDX": {
      "en": "# LearnByFixing\n\nGuided troubleshooting and transfer practice now live in the Dev2Ops workbench.",
      "ar": "# تعلّم بالإصلاح\n\nيتوفر التدريب على تشخيص الأعطال وتطبيق المهارة في حالات جديدة الآن في مساحة عمل ديف تو أوبس."
    },
    "isPublished": true,
    "featured": false,
    "tags": [
      "DevOps"
    ],
    "status": "showcase",
    "stage": "published",
    "primaryCategoryId": "games",
    "portfolioVisibility": "listed",
    "mergedInto": {
      "projectSlug": "dev2ops",
      "mergedAt": "2026-11-30",
      "toolUrl": "https://dev2ops.vercel.app/workbench"
    }
  }
] satisfies Project[];
