<script setup lang="ts">
import { computed, ref } from "vue"
import { useI18n } from "resuxjs/i18n"
import { copyTextReliable, downloadStudyNotesFile } from "~/shared/clipboard"
import {
  TRACKS,
  formatCurriculumMarkdown,
  loadStoredStringIds,
  saveStoredStringIds
} from "~/shared/courses"
import { buildKhatwaSeo } from "~/shared/seo"

const LESSON_KEY = "khatwa-lessons-v1"
const i18n = useI18n()
const isAr = computed(() => i18n.locale.value === "ar")
const doneLessons = ref<string[]>([])
const copied = ref(false)

function hydrateFromStorage() {
  doneLessons.value = loadStoredStringIds(LESSON_KEY)
}

const totalLessonCount = computed(() =>
  TRACKS.reduce((sum, track) => sum + track.lessonItems.length, 0)
)
const lessonPercent = computed(() =>
  totalLessonCount.value === 0 ? 0 : Math.round((doneLessons.value.length / totalLessonCount.value) * 100)
)
const progressText = computed(() =>
  i18n.t("curriculum.progress", {
    done: doneLessons.value.length,
    total: totalLessonCount.value,
    percent: lessonPercent.value
  })
)

function toggleLesson(lessonId: string) {
  if (doneLessons.value.includes(lessonId)) {
    doneLessons.value = doneLessons.value.filter((x) => x !== lessonId)
  } else {
    doneLessons.value = [...doneLessons.value, lessonId]
  }
  copied.value = false
  saveStoredStringIds(LESSON_KEY, doneLessons.value)
}

async function copyNotes() {
  const md = formatCurriculumMarkdown(doneLessons.value, isAr.value)
  const ok = await copyTextReliable(md)
  if (ok) copied.value = true
}

function downloadNotes() {
  const md = formatCurriculumMarkdown(doneLessons.value, isAr.value)
  downloadStudyNotesFile("khatwa-study-notes.md", md)
}

const seo = buildKhatwaSeo({
  routeKey: "curriculum",
  isAr: i18n.locale.value === "ar",
  title: isAr.value ? "الدروس التفاعلية والمنهج | أكاديمية خطوة" : "Interactive Curriculum | Khatwa Academy",
  description: isAr.value
    ? "ثمانية دروس تقنية مع أمثلة برمجية وتوثيق التقدم وتصدير ملخص المذاكرة."
    : "Structured curriculum modules with interactive code lessons, study progress, and Markdown study note export.",
  keywords: "Khatwa curriculum, Resux code lessons, Arabic RTL lessons, web performance study notes",
  path: i18n.localePath("/curriculum"),
  ogImageAlt: isAr.value ? "الدروس التفاعلية | أكاديمية خطوة" : "Khatwa Academy Interactive Curriculum & Study Notes"
})

useSeoMeta(seo.seoMeta)
useHead(seo.head)
</script>

<template>
  <main class="container page narrow">
    <button type="button" hidden aria-hidden="true" tabindex="-1" data-rx-hydrate="khatwa-lessons-v1" @click="hydrateFromStorage"></button>
    <p class="eyebrow">{{ i18n.t("brand") }}</p>
    <h1>{{ i18n.t("curriculum.title") }}</h1>
    <p class="lede">{{ i18n.t("curriculum.lede") }}</p>

    <div class="study-toolbar">
      <strong>{{ progressText }}</strong>
      <div class="actions-inline">
        <button class="btn primary" type="button" @click="copyNotes">
          {{ copied ? i18n.t("curriculum.copiedNotes") : i18n.t("curriculum.copyNotes") }}
        </button>
        <button class="btn ghost" type="button" @click="downloadNotes">
          {{ i18n.t("curriculum.downloadNotes") }}
        </button>
      </div>
    </div>

    <div class="stack-list">
      <article v-for="(track, index) in TRACKS" :id="track.id" :key="track.id" class="card">
        <div class="card-meta">
          <span class="tag">0{{ index + 1 }} · {{ i18n.t(`tracks.${track.level}`) }}</span>
          <span class="muted">{{ track.lessons }} {{ i18n.t("tracks.lessons") }} · {{ track.minutes }} {{ i18n.t("tracks.minutes") }}</span>
        </div>
        <h2>{{ isAr ? track.titleAr : track.titleEn }}</h2>
        <p class="muted">{{ isAr ? track.summaryAr : track.summaryEn }}</p>

        <div class="lesson-stack">
          <section v-for="lesson in track.lessonItems" :key="lesson.id" class="lesson-box">
            <div class="lesson-head">
              <h3>{{ isAr ? lesson.titleAr : lesson.titleEn }}</h3>
              <button
                class="chip-btn"
                :class="{ active: doneLessons.includes(lesson.id) }"
                type="button"
                @click="toggleLesson(lesson.id)"
              >
                {{ doneLessons.includes(lesson.id) ? i18n.t("curriculum.lessonDone") : i18n.t("curriculum.markLesson") }}
              </button>
            </div>
            <p class="muted">{{ isAr ? lesson.summaryAr : lesson.summaryEn }}</p>
            <pre class="code-box" dir="ltr"><code>{{ lesson.codeSnippet }}</code></pre>
            <p class="takeaway">{{ isAr ? lesson.takeawayAr : lesson.takeawayEn }}</p>
          </section>
        </div>
      </article>
    </div>

    <div class="actions">
      <a class="btn primary" :href="i18n.localePath('/')">{{ i18n.t("curriculum.back") }}</a>
    </div>
  </main>
</template>
