import { REPO_URL, SITE_URL, STUDIO_URL, TRACKS } from "./courses"

export type KhatwaRouteKey = "home" | "curriculum" | "about"

export interface KhatwaFaqItem {
  id: string
  qEn: string
  aEn: string
  qAr: string
  aAr: string
}

export interface KhatwaSeoOptions {
  routeKey: KhatwaRouteKey
  isAr: boolean
  title: string
  description: string
  keywords: string
  path: string
  ogImageAlt: string
}

const DEFAULT_ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"

export const KHATWA_FAQS: KhatwaFaqItem[] = [
  {
    id: "tracks-structure",
    qEn: "What engineering skills are covered across Khatwa Academy tracks and lessons?",
    aEn: "Khatwa Academy covers four progressive tracks and eight interactive code lessons: HTML-first semantic paint and zero-CLS media sizing, resumable interactivity without hydration replay, Arabic RTL logical styling, and machine-readable SEO and Schema.org architecture.",
    qAr: "ما المهارات الهندسية التي تغطيها مسارات ودروس أكاديمية خطوة؟",
    aAr: "تغطي أكاديمية خطوة أربعة مسارات متدرجة وثمانية دروس برمجية تفاعلية: دلالات HTML والعرض الفوري، والاستئناف بدون تمييه، وتنسيق العربية RTL بالخصائص المنطقية، وهندسة السيو التقني وSchema.org."
  },
  {
    id: "progress-and-notes",
    qEn: "How do lesson progress tracking, Markdown study notes, and the 8-question exam work?",
    aEn: "Learners mark tracks and lessons complete locally using Resux resume boundaries persisted in localStorage, copy or download full Markdown study notes (.md), and test mastery on an interactive 8-question review quiz with per-question explanations.",
    qAr: "كيف يعمل تتبّع التقدم وتصدير ملاحظات المذاكرة والاختبار المعرفي من 8 أسئلة؟",
    aAr: "يحفظ المتعلم إنجاز المسارات والدروس محلياً في المتصفح عبر حدود الاستئناف في Resux، ويمكنه نسخ أو تنزيل ملف مراجعة بصيغة Markdown مع خوض اختبار من 8 أسئلة مع شرح لكل إجابة."
  },
  {
    id: "bilingual-edtech",
    qEn: "How does Khatwa deliver instant Arabic RTL and English LTR parity?",
    aEn: "Khatwa uses clean localized routes (/ and /ar) with symmetrical hreflang links, server-rendered html lang/dir attributes, paired Plus Jakarta Sans and IBM Plex Sans Arabic typography, and 1200x630 raster OpenGraph cards.",
    qAr: "كيف توفّر أكاديمية خطوة تجربة تعليمية متكافئة بين العربية RTL والإنجليزية LTR؟",
    aAr: "تعتمد المنصة مسارات منظمة (/ و/ar) مع تناظر hreflang، وضبط اتجاه الصفحة من الخادم، وخطوط Plus Jakarta Sans وIBM Plex Sans Arabic، وبطاقات OpenGraph قياس 1200x630."
  }
]

export function resolveKhatwaOgImage(routeKey: KhatwaRouteKey, isAr: boolean): string {
  if (isAr && routeKey === "home") return `${SITE_URL}/images/og-ar.jpg`
  if (routeKey === "curriculum") return `${SITE_URL}/images/og-curriculum.jpg`
  if (routeKey === "about") return `${SITE_URL}/images/og-about.jpg`
  return `${SITE_URL}/images/og-home.jpg`
}

function getFaqSchema(isAr: boolean) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: isAr ? "ar" : "en",
    mainEntity: KHATWA_FAQS.map((item) => ({
      "@type": "Question",
      name: isAr ? item.qAr : item.qEn,
      acceptedAnswer: {
        "@type": "Answer",
        text: isAr ? item.aAr : item.aEn
      }
    }))
  }
}

function getKhatwaSchemas(routeKey: KhatwaRouteKey, isAr: boolean): Array<Record<string, unknown>> {
  const organization = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": `${SITE_URL}/#organization`,
    name: "Khatwa Academy",
    url: SITE_URL,
    parentOrganization: {
      "@type": "Organization",
      name: "Ruxio",
      url: STUDIO_URL
    },
    sameAs: [REPO_URL, STUDIO_URL]
  }

  const course = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: isAr ? "منهج هندسة الويب السريعة — أكاديمية خطوة" : "HTML-First Web Engineering Curriculum — Khatwa Academy",
    description: isAr
      ? "مسارات عملية في الأداء، والاستئناف في Resux، وهندسة العربية RTL، والسيو التقني."
      : "Hands-on bilingual engineering tracks covering HTML-first performance, Resux resumability, Arabic RTL architecture, and technical SEO.",
    provider: { "@id": `${SITE_URL}/#organization` },
    inLanguage: ["en", "ar"],
    isAccessibleForFree: true,
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online"
    }
  }

  if (routeKey === "curriculum") {
    const lessonList = TRACKS.flatMap((track) =>
      track.lessonItems.map((lesson, idx) => ({
        "@type": "LearningResource",
        position: idx + 1,
        name: isAr ? lesson.titleAr : lesson.titleEn,
        description: isAr ? lesson.summaryAr : lesson.summaryEn,
        url: `${SITE_URL}${isAr ? "/ar/curriculum" : "/curriculum"}#${track.id}`
      }))
    )

    return [
      organization,
      course,
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: isAr ? "الدروس التفاعلية" : "Interactive Curriculum Lessons",
        itemListElement: lessonList
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: isAr ? "الرئيسية" : "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: isAr ? "المنهج والدروس" : "Curriculum",
            item: `${SITE_URL}${isAr ? "/ar/curriculum" : "/curriculum"}`
          }
        ]
      }
    ]
  }

  if (routeKey === "about") {
    return [
      organization,
      {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: isAr ? "عن أكاديمية خطوة" : "About Khatwa Academy",
        url: `${SITE_URL}${isAr ? "/ar/about" : "/about"}`,
        mainEntity: { "@id": `${SITE_URL}/#organization` }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: isAr ? "الرئيسية" : "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: isAr ? "عن المنصة" : "About",
            item: `${SITE_URL}${isAr ? "/ar/about" : "/about"}`
          }
        ]
      }
    ]
  }

  return [
    organization,
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Khatwa Academy",
      url: SITE_URL,
      inLanguage: ["en", "ar"],
      publisher: { "@id": `${SITE_URL}/#organization` }
    },
    course,
    getFaqSchema(isAr)
  ]
}

export function resolveKhatwaFontPreloads(isAr: boolean) {
  const fonts = isAr
    ? [
        "/fonts/ibm-plex-sans-arabic-ar-400.woff2",
        "/fonts/ibm-plex-sans-arabic-ar-600.woff2",
        "/fonts/ibm-plex-sans-arabic-ar-700.woff2",
        "/fonts/plus-jakarta-sans-latin.woff2"
      ]
    : ["/fonts/plus-jakarta-sans-latin.woff2"]

  return fonts.map((href) => ({
    rel: "preload",
    href,
    as: "font",
    type: "font/woff2",
    crossorigin: "anonymous"
  }))
}

export function buildKhatwaSeo(options: KhatwaSeoOptions) {
  const cleanPath = options.path === "/" ? "" : options.path
  const ogUrl = `${SITE_URL}${cleanPath}`
  const ogImage = resolveKhatwaOgImage(options.routeKey, options.isAr)

  return {
    seoMeta: {
      title: options.title,
      description: options.description,
      keywords: options.keywords,
      robots: DEFAULT_ROBOTS,
      ogTitle: options.title,
      ogDescription: options.description,
      ogUrl,
      ogType: "website" as const,
      ogSiteName: "Khatwa Academy",
      ogLocale: options.isAr ? "ar_AR" : "en_US",
      ogImage,
      ogImageWidth: 1200,
      ogImageHeight: 630,
      ogImageAlt: options.ogImageAlt,
      twitterCard: "summary_large_image" as const,
      twitterTitle: options.title,
      twitterDescription: options.description,
      twitterImage: ogImage,
      twitterImageAlt: options.ogImageAlt,
      author: "Mahmoud Abdelrahman — Ruxio Studio"
    },
    head: {
      link: resolveKhatwaFontPreloads(options.isAr),
      meta: [
        { name: "googlebot", content: DEFAULT_ROBOTS },
        { name: "bingbot", content: DEFAULT_ROBOTS }
      ],
      script: [
        {
          type: "application/ld+json",
          innerHTML: JSON.stringify(getKhatwaSchemas(options.routeKey, options.isAr))
        }
      ]
    }
  }
}
