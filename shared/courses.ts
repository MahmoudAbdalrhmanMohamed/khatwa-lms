export interface LessonItem {
  id: string
  durationMin: number
  titleEn: string
  titleAr: string
  summaryEn: string
  summaryAr: string
  codeSnippet: string
  takeawayEn: string
  takeawayAr: string
}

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
  lessonItems: LessonItem[]
}

export interface QuizQuestion {
  id: string
  trackEn: string
  trackAr: string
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
    ],
    lessonItems: [
      {
        id: "html-1",
        durationMin: 15,
        titleEn: "1.1 Landmarks, Skip Links & Heading Hierarchy",
        titleAr: "١.١ المعالم الدلالية، وروابط التخطي، وتسلسل العناوين",
        summaryEn: "Keep one clear <h1> per route and order <h2>/<h3> sequentially inside <main>, <nav>, and <section>.",
        summaryAr: "اجعل في كل مسار عنوان <h1> رئيسياً واحداً مع تسلسل منظم لـ <h2> و<h3> داخل <main> و<section>.",
        codeSnippet: `<a class="skip" href="#main">Skip to content</a>\n<main id="main">\n  <h1>Page Primary Topic</h1>\n  <section aria-labelledby="s1"><h2 id="s1">Subsection</h2></section>\n</main>`,
        takeawayEn: "Screen readers and Googlebot read the outline cleanly without downloading any JavaScript.",
        takeawayAr: "تقرأ قارئات الشاشة ومحركات البحث بنية الصفحة فوراً دون انتظار أي جافاسكريبت."
      },
      {
        id: "html-2",
        durationMin: 20,
        titleEn: "1.2 Reserving Media Geometry for Zero CLS",
        titleAr: "١.٢ حجز أبعاد الصور والخطوط لمنع الاهتزاز البصري CLS",
        summaryEn: "Declare explicit width and height on every <img> and keep critical hero typography visible on byte zero.",
        summaryAr: "حدّد width وheight الصريحين لكل <img> وتجنّب إخفاء العنوان الرئيسي بـ opacity: 0 عند الإقلاع.",
        codeSnippet: `<img src="/images/mark.png" width="32" height="32" alt="Brand mark" decoding="sync" />`,
        takeawayEn: "Explicit box ratios lock layout height before image bytes finish decoding.",
        takeawayAr: "الأبعاد الصريحة تحجز مكان العنصر قبل اكتمال فك تشفير الصورة مما يحفظ ثبات التصميم."
      }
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
    ],
    lessonItems: [
      {
        id: "res-1",
        durationMin: 25,
        titleEn: "2.1 Why Resux Async Handlers Must Complete Before Patching",
        titleAr: "٢.١ لماذا يجب انتظار العمليات غير المتزامنة داخل معالجات Resux",
        summaryEn: "Always await async actions (like fetch or clipboard copy) inside the handler instead of fire-and-forget .then() callbacks.",
        summaryAr: "انتظر دائماً انتهاء fetch أو النسخ بـ await داخل المعالج بدلاً من .then() حتى يلتقط applyPatches تحديث الحالة.",
        codeSnippet: `async function copyCode() {\n  const ok = await copyTextReliable(text)\n  if (ok) copied.value = true\n}`,
        takeawayEn: "Resux serializes scope state and applies minimal DOM patches the moment the handler promise resolves.",
        takeawayAr: "يحفظ Resux الحالة ويحدّث DOM بدقة فور انتهاء Promise المعالج."
      },
      {
        id: "res-2",
        durationMin: 25,
        titleEn: "2.2 Uncontrolled Forms vs Controlled Inputs",
        titleAr: "٢.٢ النماذج غير المقيدة FormData مقابل الإدخال التفاعلي المتكرر",
        summaryEn: "Use FormData on submit for multi-field text forms and parse explicit Number() values on sliders.",
        summaryAr: "استخدم FormData عند الإرسال للنماذج النصية، وحوّل قيم المنزلقات عبر Number() الصريح.",
        codeSnippet: `function handleSubmit() {\n  const data = new globalThis.FormData(formEl)\n  const query = String(data.get("q") || "").trim()\n}`,
        takeawayEn: "Zero keystroke DOM re-renders keep typing latency at 0ms.",
        takeawayAr: "تجنب إعادة الرسم عند كل حرف يبقي زمن استجابة الكتابة صفرياً."
      }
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
    ],
    lessonItems: [
      {
        id: "rtl-1",
        durationMin: 20,
        titleEn: "3.1 Server-Rendered lang=\"ar\" dir=\"rtl\" & Zero Letter-Spacing",
        titleAr: "٣.١ ضبط اتجاه RTL من الخادم وتصفير تباعد الحروف العربية",
        summaryEn: "Emit exact root attributes during SSR and reset letter-spacing to 0 inside :root[lang=\"ar\"].",
        summaryAr: "أرسل سمات lang وdir من الخادم مباشرة وصفّر letter-spacing للنص العربي.",
        codeSnippet: `:root[lang="ar"] * { letter-spacing: 0 !important; }\n:root[lang="ar"] body { line-height: 1.85; }`,
        takeawayEn: "Arabic letters join naturally and avoid initial LTR-to-RTL page jump.",
        takeawayAr: "تتصل الحروف العربية بسلاسة دون قفز من اليسار لليمين عند التحميل."
      },
      {
        id: "rtl-2",
        durationMin: 20,
        titleEn: "3.2 Logical CSS Properties & Arabic Count Pluralization",
        titleAr: "٣.٢ خصائص CSS المنطقية وصيغ المفرد والمثنى والجمع العربية",
        summaryEn: "Use padding-inline-start, inset-inline-end, and proper Arabic singular/dual/plural helpers.",
        summaryAr: "اعتمد padding-inline-start والهوامش المنطقية مع دالة تصيغ المفرد والمثنى والجمع بدقة.",
        codeSnippet: `.badge-row { padding-inline-start: 1rem; border-inline-start: 3px solid var(--accent); }`,
        takeawayEn: "One stylesheet automatically adapts both LTR and RTL symmetrically.",
        takeawayAr: "ملف CSS واحد ينعكس بتناسق تام في الإنجليزية والعربية."
      }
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
    ],
    lessonItems: [
      {
        id: "seo-1",
        durationMin: 22,
        titleEn: "4.1 Single Canonical, Clean Hreflang & True 404s",
        titleAr: "٤.١ رابط Canonical واحد وإشارات hreflang وصفحات 404 الحقيقية",
        summaryEn: "Self-canonicalize every localized URL and ensure 404 routes return HTTP 404 + noindex, nofollow.",
        summaryAr: "اجعل لكل مسار رابط canonical مطابقاً مع أزواج hreflang وإرجاع كود HTTP 404 فعلي للصفحات غير الموجودة.",
        codeSnippet: `<link rel="canonical" href="https://khatwa-lms.vercel.app/ar/curriculum" />\n<link rel="alternate" hreflang="en" href="https://khatwa-lms.vercel.app/curriculum" />`,
        takeawayEn: "Clean HTTP and alternate signals prevent index fragmentation across locales.",
        takeawayAr: "تمنع الإشارات الصحيحة تشتت الأرشفة وتضارب النتائج بين اللغات."
      },
      {
        id: "seo-2",
        durationMin: 23,
        titleEn: "4.2 Honest JSON-LD Entities & AI Search Readiness",
        titleAr: "٤.٢ بيانات JSON-LD الصادقة وجاهزية محركات البحث بالذكاء الاصطناعي",
        summaryEn: "Expose verifiable facts in initial SSR HTML, robots.txt policies, sitemap.xml, and concise llms.txt.",
        summaryAr: "وفّر حقائق دقيقة في أول HTML مع robots.txt وsitemap.xml وملف llms.txt متناسق.",
        codeSnippet: `{\n  "@context": "https://schema.org",\n  "@type": "Course",\n  "name": "HTML-First Web Engineering"\n}`,
        takeawayEn: "Consistent @id entity linking makes sites legible to both search crawlers and AI assistants.",
        takeawayAr: "ربط الكيانات بالمعرفات يجعل الموقع مفهوماً بدقة لمحركات البحث والذكاء الاصطناعي."
      }
    ]
  }
]

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    trackEn: "Resumability",
    trackAr: "الاستئناف",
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
    trackEn: "Arabic RTL",
    trackAr: "العربية RTL",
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
    trackEn: "i18n Routing",
    trackAr: "توجيه اللغات",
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
    trackEn: "Core Web Vitals",
    trackAr: "مؤشرات الأداء",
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
  },
  {
    id: "q5",
    trackEn: "Arabic Typography",
    trackAr: "الخط العربي",
    promptEn: "Why must CSS letter-spacing be reset to 0 on Arabic (`lang=\"ar\"`) elements?",
    promptAr: "لماذا يجب تصفير خاصية `letter-spacing` على عناصر اللغة العربية `lang=\"ar\"`؟",
    optionsEn: [
      "Positive tracking breaks cursive Arabic ligatures and detaches glyphs",
      "It lowers server memory usage",
      "Browsers refuse to load WOFF2 fonts otherwise"
    ],
    optionsAr: [
      "لأن زيادة التباعد تفصل الحروف العربية المتصلة عن بعضها وتشوّه الكلمات",
      "لتقليل استهلاك ذاكرة الخادم",
      "لأن المتصفح يرفض تحميل الخطوط بدونها"
    ],
    correctIndex: 0,
    explanationEn: "Arabic glyphs connect horizontally along the baseline; extra letter-spacing breaks connections visually.",
    explanationAr: "تتصل الحروف العربية أفقياً على السطر، وأي تباعد موجب يقطع اتصال الحروف بصرياً."
  },
  {
    id: "q6",
    trackEn: "Technical SEO",
    trackAr: "السيو التقني",
    promptEn: "What HTTP status code and robots directive should a missing URL (`/missing-page`) return?",
    promptAr: "ما رمز الحالة وتوجيه الروبوتات الصحيح للروابط غير الموجودة؟",
    optionsEn: [
      "HTTP 200 with a soft 'Not Found' message",
      "HTTP 404 paired with `<meta name=\"robots\" content=\"noindex, nofollow\">`",
      "HTTP 301 redirect straight to the privacy policy"
    ],
    optionsAr: [
      "HTTP 200 مع رسالة نصية فقط",
      "HTTP 404 فعلي مع توجيه `noindex, nofollow`",
      "تحويل 301 إلى صفحة سياسة الخصوصية"
    ],
    correctIndex: 1,
    explanationEn: "Returning true HTTP 404 prevents soft-404 index bloat and explicitly tells search crawlers not to index dead routes.",
    explanationAr: "إرجاع حالة HTTP 404 حقيقية مع noindex يمنع أرشفة الصفحات الوهمية المعطلة."
  },
  {
    id: "q7",
    trackEn: "Resux Handlers",
    trackAr: "معالجات Resux",
    promptEn: "Why should asynchronous operations (e.g. `fetch` or `clipboard.writeText`) be `await`ed inside Resux event handlers?",
    promptAr: "لماذا يجب انتظار العمليات غير المتزامنة بـ `await` داخل معالجات أحداث Resux؟",
    optionsEn: [
      "So reactive state changes resolve before `applyPatches` commits updates to the DOM",
      "Because CSS stylesheets cannot render otherwise",
      "To force a full browser page reload on every click"
    ],
    optionsAr: [
      "ليتم رصد تعديلات الحالة وتطبيق تحديثات DOM عبر `applyPatches` فور انتهاء العملية",
      "لأن ملفات CSS تتوقف عن العمل بدونها",
      "لإجبار المتصفح على إعادة تحميل الصفحة"
    ],
    correctIndex: 0,
    explanationEn: "Resux serializes state and patches the DOM when the handler finishes awaiting; fire-and-forget callbacks mutate state too late.",
    explanationAr: "يحدّث Resux الواجهة بمجرد اكتمال تنفيذ المعالج المنتظَر، بينما يفوت التحديث المتأخر داخل callback منفصل دورة التصحيح."
  },
  {
    id: "q8",
    trackEn: "INP & Responsiveness",
    trackAr: "سرعة التفاعل INP",
    promptEn: "What target Interaction to Next Paint (INP) latency should responsive web applications stay under?",
    promptAr: "ما الحد المستهدف لزمن استجابة التفاعل (INP) في تطبيقات الويب السريعة؟",
    optionsEn: [
      "200 milliseconds or less",
      "2,500 milliseconds",
      "10 seconds"
    ],
    optionsAr: [
      "200 مللي ثانية أو أقل",
      "2500 مللي ثانية",
      "10 ثوانٍ"
    ],
    correctIndex: 0,
    explanationEn: "Core Web Vitals defines good responsiveness as INP <= 200ms across user taps, clicks, and key presses.",
    explanationAr: "تعرّف مؤشرات Core Web Vitals الاستجابة الممتازة بأن تكون 200 مللي ثانية أو أقل."
  }
]

export function loadStoredStringIds(key: string): string[] {
  try {
    const raw = globalThis.localStorage?.getItem(key)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed) && parsed.every((x) => typeof x === "string")) {
      return parsed
    }
    return []
  } catch {
    return []
  }
}

export function saveStoredStringIds(key: string, ids: string[]): void {
  try {
    globalThis.localStorage?.setItem(key, JSON.stringify(ids))
  } catch {}
}

export function loadBestQuizScore(): number {
  try {
    const raw = globalThis.localStorage?.getItem("khatwa-best-score-v1")
    const num = Number(raw)
    return Number.isFinite(num) && num >= 0 ? num : 0
  } catch {
    return 0
  }
}

export function saveBestQuizScore(score: number): number {
  const best = Math.max(score, loadBestQuizScore())
  try {
    globalThis.localStorage?.setItem("khatwa-best-score-v1", String(best))
  } catch {}
  return best
}

export function formatCurriculumMarkdown(doneLessonIds: string[], isAr: boolean): string {
  const lines = [
    isAr ? "# ملخص المنهج الهندسي — أكاديمية خطوة" : "# Khatwa Academy — Engineering Study Notes",
    ""
  ]
  for (const track of TRACKS) {
    lines.push(`## ${isAr ? track.titleAr : track.titleEn}`)
    for (const lesson of track.lessonItems) {
      const mark = doneLessonIds.includes(lesson.id) ? "x" : " "
      lines.push(`- [${mark}] **${isAr ? lesson.titleAr : lesson.titleEn}**`)
      lines.push(`  - ${isAr ? lesson.takeawayAr : lesson.takeawayEn}`)
    }
    lines.push("")
  }
  return lines.join("\n")
}
