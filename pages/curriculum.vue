<script setup lang="ts">
import { computed } from "vue"
import { useI18n } from "resuxjs/i18n"
import { SITE_URL, TRACKS } from "~/shared/courses"

const i18n = useI18n()
const isAr = computed(() => i18n.locale.value === "ar")

useSeoMeta({
  title: isAr.value ? "المنهج الدراسي | أكاديمية خطوة" : "Curriculum | Khatwa Academy",
  description: isAr.value
    ? "استعرض وحدات ومخرجات التعلم في أكاديمية خطوة."
    : "Structured curriculum modules and engineering outcomes across HTML-first rendering, resumability, RTL design, and SEO.",
  ogUrl: `${SITE_URL}${i18n.localePath("/curriculum")}`
})
</script>

<template>
  <main class="container page narrow">
    <p class="eyebrow">{{ i18n.t("brand") }}</p>
    <h1>{{ i18n.t("curriculum.title") }}</h1>
    <p class="lede">{{ i18n.t("curriculum.lede") }}</p>

    <div class="stack-list">
      <article v-for="(track, index) in TRACKS" :key="track.id" class="card">
        <div class="card-meta">
          <span class="tag">0{{ index + 1 }} · {{ i18n.t(`tracks.${track.level}`) }}</span>
          <span class="muted">{{ track.lessons }} {{ i18n.t("tracks.lessons") }} · {{ track.minutes }} {{ i18n.t("tracks.minutes") }}</span>
        </div>
        <h2>{{ isAr ? track.titleAr : track.titleEn }}</h2>
        <p class="muted">{{ isAr ? track.summaryAr : track.summaryEn }}</p>
        <ul class="outcomes">
          <li v-for="point in (isAr ? track.outcomesAr : track.outcomesEn)" :key="point">{{ point }}</li>
        </ul>
      </article>
    </div>

    <div class="actions">
      <a class="btn primary" :href="i18n.localePath('/')">{{ i18n.t("curriculum.back") }}</a>
    </div>
  </main>
</template>
