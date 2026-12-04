<script setup lang="ts">
import { computed, ref } from "vue"
import { useI18n } from "resuxjs/i18n"
import {
  TRACKS,
  loadStoredStringIds,
  saveStoredStringIds
} from "~/shared/courses"
import { KHATWA_FAQS, buildKhatwaSeo } from "~/shared/seo"

const STORAGE_KEY = "khatwa-tracks-v1"
const i18n = useI18n()
const isAr = computed(() => i18n.locale.value === "ar")
const activeLevel = ref<"all" | "beginner" | "intermediate" | "advanced">("all")
const completedIds = ref<string[]>([])

function hydrateFromStorage() {
  completedIds.value = loadStoredStringIds(STORAGE_KEY)
}

const filteredTracks = computed(() => {
  if (activeLevel.value === "all") return TRACKS
  return TRACKS.filter((t) => t.level === activeLevel.value)
})

const completionPercent = computed(() => Math.round((completedIds.value.length / TRACKS.length) * 100))

function setLevel(level: "all" | "beginner" | "intermediate" | "advanced") {
  activeLevel.value = level
}

function toggleComplete(id: string) {
  if (completedIds.value.includes(id)) {
    completedIds.value = completedIds.value.filter((item) => item !== id)
  } else {
    completedIds.value = [...completedIds.value, id]
  }
  saveStoredStringIds(STORAGE_KEY, completedIds.value)
}

const seo = buildKhatwaSeo({
  routeKey: "home",
  isAr: i18n.locale.value === "ar",
  title: isAr.value ? "أكاديمية خطوة | تعلّم هندسة الويب السريعة" : "Khatwa Academy | Interactive Web Engineering LMS",
  description: isAr.value
    ? "منصة تعليمية تفاعلية ثنائية اللغة مبنية بإطار Resux مع مسارات ودروس متدرجة واختبار من 8 أسئلة."
    : "Bilingual Arabic/English micro-learning LMS built on Resux featuring track filters, interactive code lessons, persistent progress, and an 8-question exam.",
  keywords: "Khatwa Academy, bilingual web engineering LMS, Resux learning tracks, Arabic RTL course, Core Web Vitals course",
  path: i18n.localePath("/"),
  ogImageAlt: isAr.value ? "أكاديمية خطوة — منصة تعليمية تفاعلية" : "Khatwa Academy — Interactive Web Engineering LMS"
})

useSeoMeta(seo.seoMeta)
useHead(seo.head)
</script>

<template>
  <main class="container page">
    <button type="button" hidden aria-hidden="true" tabindex="-1" data-rx-hydrate="khatwa-tracks-v1" @click="hydrateFromStorage"></button>
    <section class="hero">
      <p class="eyebrow">{{ i18n.t("hero.badge") }}</p>
      <h1>{{ i18n.t("hero.title") }}</h1>
      <p class="lede">{{ i18n.t("hero.lede") }}</p>
      <div class="actions">
        <a class="btn primary" href="#quiz">{{ i18n.t("hero.ctaPrimary") }}</a>
        <a class="btn ghost" :href="i18n.localePath('/curriculum')">{{ i18n.t("hero.ctaSecondary") }}</a>
      </div>
    </section>

    <section class="section" aria-labelledby="tracks-heading">
      <div class="section-bar">
        <div>
          <h2 id="tracks-heading">{{ i18n.t("tracks.heading") }}</h2>
          <p class="muted">{{ i18n.t("tracks.sub") }}</p>
        </div>
        <div class="progress-card">
          <span class="muted">{{ i18n.t("tracks.progressLabel") }}: <strong>{{ completionPercent }}%</strong></span>
          <div class="progress-track" aria-hidden="true">
            <div class="progress-fill" :style="{ width: completionPercent + '%' }"></div>
          </div>
        </div>
      </div>

      <div class="filter-row" role="group" :aria-label="i18n.t('tracks.heading')">
        <button class="chip-btn" :class="{ active: activeLevel === 'all' }" type="button" @click="setLevel('all')">
          {{ i18n.t("tracks.all") }}
        </button>
        <button class="chip-btn" :class="{ active: activeLevel === 'beginner' }" type="button" @click="setLevel('beginner')">
          {{ i18n.t("tracks.beginner") }}
        </button>
        <button class="chip-btn" :class="{ active: activeLevel === 'intermediate' }" type="button" @click="setLevel('intermediate')">
          {{ i18n.t("tracks.intermediate") }}
        </button>
        <button class="chip-btn" :class="{ active: activeLevel === 'advanced' }" type="button" @click="setLevel('advanced')">
          {{ i18n.t("tracks.advanced") }}
        </button>
      </div>

      <div class="card-grid">
        <article v-for="track in filteredTracks" :key="track.id" class="card">
          <div class="card-meta">
            <span class="tag">{{ i18n.t(`tracks.${track.level}`) }}</span>
            <span class="muted">{{ track.lessons }} {{ i18n.t("tracks.lessons") }} · {{ track.minutes }} {{ i18n.t("tracks.minutes") }}</span>
          </div>
          <h3>{{ isAr ? track.titleAr : track.titleEn }}</h3>
          <p class="muted">{{ isAr ? track.summaryAr : track.summaryEn }}</p>
          <ul class="outcomes">
            <li v-for="point in (isAr ? track.outcomesAr : track.outcomesEn)" :key="point">{{ point }}</li>
          </ul>
          <div class="card-footer-actions">
            <a class="lesson-link" :href="`${i18n.localePath('/curriculum')}#${track.id}`">{{ i18n.t("tracks.openLessons") }}</a>
            <button
              class="btn"
              :class="completedIds.includes(track.id) ? 'done' : 'ghost'"
              type="button"
              @click="toggleComplete(track.id)"
            >
              {{ completedIds.includes(track.id) ? i18n.t("tracks.completed") : i18n.t("tracks.markDone") }}
            </button>
          </div>
        </article>
      </div>
    </section>

    <QuizRunner />

    <section class="section" aria-labelledby="khatwa-faq-heading">
      <div class="faq-header">
        <h2 id="khatwa-faq-heading">{{ isAr ? "أسئلة شائعة عن المنهج والتعلّم" : "Curriculum & Assessment Q&A" }}</h2>
        <p class="muted">{{ isAr ? "إجابات مباشرة حول المسارات والدروس البرمجية وتصدير الملاحظات." : "Direct answers about learning tracks, study notes export, and bilingual testing." }}</p>
      </div>
      <div class="card-grid">
        <article v-for="faq in KHATWA_FAQS" :key="faq.id" class="card">
          <h3>{{ isAr ? faq.qAr : faq.qEn }}</h3>
          <p class="muted">{{ isAr ? faq.aAr : faq.aEn }}</p>
        </article>
      </div>
    </section>
  </main>
</template>
