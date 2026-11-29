export interface LearningTrack {
  id: string
  level: "beginner" | "intermediate" | "advanced"
  lessons: number
  minutes: number
  titleEn: string
  titleAr: string
  summaryEn: string
  summaryAr: string
  outcomesEn: string[]
  outcomesAr: string[]
}

export interface QuizQuestion {
  id: string
  promptEn: string
  promptAr: string
  optionsEn: string[]
  optionsAr: string[]
  correctIndex: number
  explanationEn: string
  explanationAr: string
}

export const SITE_URL = "https://khatwa-lms.vercel.app"
export const REPO_URL = "https://github.com/MahmoudAbdalrhmanMohamed/khatwa-lms"
export const STUDIO_URL = "https://ruxio-site.vercel.app"

export const TRACKS: LearningTrack[] = [
  {
    id: "html-first",
    level: "beginner",
    lessons: 6,
    minutes: 35,
    titleEn: "HTML-First Semantics & Instant Paint",
    titleAr: "دلالات HTML أولاً والعرض الفوري",
    summaryEn: "Structure pages so text, landmarks, headings, and navigation work before any script runs.",
    summaryAr: "هيكلة الصفحات بحيث يظهر المحتوى والروابط والعناوين ويعمل التصفح قبل تشغيل أي جافاسكريبت.",
    outcomesEn: [
      "Strict single H1 and landmark accessibility",
      "Reserved aspect ratios that eliminate CLS",
      "Crawler-ready content on initial response"
    ],
    outcomesAr: [
      "تنظيم دقيق لعناوين H1–H3 وإتاحة الوصول",
      "تثبيت أبعاد الصور لمنع قفزات التخطيط CLS",
      "محتوى جاهز تماماً لمحركات البحث منذ البداية"
    ]
  },
  {
    id: "resumability",
    level: "intermediate",
    lessons: 8,
    minutes: 50,
    titleEn: "Resumability & Zero Hydration Cost",
    titleAr: "الاستئناف التفاعلي دون عبء التمييه",
    summaryEn: "Replace upfront client tree re-execution with serialized server state and click-triggered handlers.",
    summaryAr: "استبدال إعادة تشغيل شجرة المكوّنات بحفظ الحالة على الخادم وتحميل المعالجات عند التفاعل فقط.",
    outcomesEn: [
      "State serialization across HTML attributes",
      "Lazy loading click handlers strictly on touch",
      "Reducing startup JS payload on 4G devices"
    ],
    outcomesAr: [
      "حفظ الحالة داخل خصائص HTML القياسية",
      "تحميل شيفرة التفاعل فقط لحظة النقر",
      "تقليل حجم الجافاسكريبت المبدئي على الهواتف"
    ]
  },
  {
    id: "bilingual-rtl",
    level: "intermediate",
    lessons: 5,
    minutes: 40,
    titleEn: "Bilingual Arabic RTL & English Engineering",
    titleAr: "هندسة المواقع ثنائية اللغة (العربية RTL والإنجليزية)",
    summaryEn: "Ship clean localized routes, logical CSS properties, and matching typography without direction flash.",
    summaryAr: "بناء مسارات نظيفة لكل لغة مع خصائص CSS المنطقية وتناسق الخطوط العربية واللاتينية دون وميض.",
    outcomesEn: [
      "Prefix routing with canonical & hreflang tags",
      "Logical padding/margin tokens for RTL parity",
      "Preloaded Arabic + Latin variable fonts"
    ],
    outcomesAr: [
      "توجيه المسارات مع وسوم canonical وhreflang",
      "استخدام الهوامش المنطقية لتطابق العربية والإنجليزية",
      "تحميل مسبق متوازن للخطوط العربية واللاتينية"
    ]
  },
  {
    id: "seo-geo",
    level: "advanced",
    lessons: 7,
    minutes: 45,
    titleEn: "Technical SEO, Schema.org & GEO Signals",
    titleAr: "السيو التقني وبيانات Schema.org وإشارات الذكاء الاصطناعي",
    summaryEn: "Connect entities across JSON-LD graphs, XML sitemaps, robots.txt policies, and clean HTML answers.",
    summaryAr: "ربط الكيانات في JSON-LD، وخرائط الموقع، وتعليمات robots.txt، وإجابات واضحة لمحركات البحث والذكاء الاصطناعي.",
    outcomesEn: [
      "Graph-linked Organization, Course, and FAQ schemas",
      "Automated route & canonical CI validation",
      "Explicit search vs AI crawler directives"
    ],
    outcomesAr: [
      "ربط كيانات Organization وCourse وFAQ بالمعرفات",
      "فحص آلي للروابط والوسوم في مسار الاختبار",
      "ضبط صلاحيات الزحف لمحركات البحث والذكاء الاصطناعي"
    ]
  }
]

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    promptEn: "What is the primary goal of resumability in an HTML-first framework like Resux?",
    promptAr: "ما الهدف الأساسي من خاصية الاستئناف (Resumability) في إطار مثل Resux؟",
    optionsEn: [
      "Re-executing the full component tree immediately on page load",
      "Continuing from server-serialized state and loading handler code only on interaction",
      "Disabling all buttons and forms across mobile browsers"
    ],
    optionsAr: [
      "إعادة تشغيل جميع المكوّنات في المتصفح فور تحميل الصفحة",
      "الاستئناف من الحالة المحفوظة وتحميل شيفرة التفاعل عند النقر فقط",
      "تعطيل الأزرار والنماذج على متصفحات الهواتف"
    ],
    correctIndex: 1,
    explanationEn: "Resux serializes state on the server so interactive chunks load on demand when a visitor clicks or submits.",
    explanationAr: "يحفظ Resux الحالة على الخادم ثم يحمّل شيفرة التفاعل المطلوبة عند نقر الزائر فقط."
  },
  {
    id: "q2",
    promptEn: "Which HTML attributes must match on `/ar` pages for authentic Arabic layout rendering?",
    promptAr: "ما سمات HTML الأساسية الواجب ضبطها في صفحات `/ar` لدعم اللغة العربية أصالةً؟",
    optionsEn: [
      "lang=\"ar\" and dir=\"rtl\"",
      "lang=\"en\" with CSS transform: scaleX(-1)",
      "class=\"rtl-only\" without setting lang"
    ],
    optionsAr: [
      "lang=\"ar\" وdir=\"rtl\"",
      "lang=\"en\" مع عكس التصميم بـ CSS فقط",
      "إضافة class بدون ضبط السمة lang"
    ],
    correctIndex: 0,
    explanationEn: "Setting lang=\"ar\" and dir=\"rtl\" on <html> informs screen readers, fonts, CSS logical properties, and search engines.",
    explanationAr: "ضبط lang=\"ar\" وdir=\"rtl\" على عنصر <html> يضبط قارئات الشاشة والخطوط والخصائص المنطقية ومحركات البحث بدقة."
  },
  {
    id: "q3",
    promptEn: "How does `prefix_except_default` routing work when English is the default locale?",
    promptAr: "كيف يعمل التوجيه `prefix_except_default` عندما تكون الإنجليزية هي اللغة الافتراضية؟",
    optionsEn: [
      "English stays at `/`, while Arabic uses the `/ar` prefix",
      "Both English and Arabic move to `/en` and `/ar`",
      "All URLs require query parameters like `?lang=en`"
    ],
    optionsAr: [
      "تبقى الإنجليزية في الجذر `/` وتستخدم العربية البادئة `/ar`",
      "تنتقل اللغتان إلى `/en` و`/ar` معاً",
      "تتطلب جميع المسارات معاملات مثل `?lang=en`"
    ],
    correctIndex: 0,
    explanationEn: "With prefix_except_default, the default locale keeps clean root paths (`/curriculum`) while secondary locales get `/ar/curriculum`.",
    explanationAr: "تحتفظ اللغة الافتراضية بالمسارات الجذرية النظيفة (`/curriculum`) وتأخذ العربية مساراً ببادئة واضحة (`/ar/curriculum`)."
  },
  {
    id: "q4",
    promptEn: "What prevents Cumulative Layout Shift (CLS) around images and custom web fonts?",
    promptAr: "ما الإجراء الذي يمنع قفزات التخطيط البصري (CLS) حول الصور والخطوط؟",
    optionsEn: [
      "Waiting to set image sizes until JavaScript finishes running",
      "Declaring explicit width/height dimensions and preloading key font files",
      "Injecting banners dynamically above the H1 after 2 seconds"
    ],
    optionsAr: [
      "تأجيل تحديد أبعاد الصور حتى انتهاء جافاسكريبت",
      "تحديد أبعاد width/height بوضوح والتحميل المسبق للخطوط",
      "إضافة لافتات إعلانية أعلى العنوان بعد ثانيتين"
    ],
    correctIndex: 1,
    explanationEn: "Explicit dimensions let the browser reserve exact box space before assets decode, keeping CLS near zero.",
    explanationAr: "الأبعاد المحددة تتيح للمتصفح حجز المساحة بدقة قبل فك تشفير الصور مما يبقي CLS قريباً من الصفر."
  }
]
