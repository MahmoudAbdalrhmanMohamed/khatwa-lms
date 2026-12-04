<script setup lang="ts">
import { computed } from "vue"
import { useI18n } from "resuxjs/i18n"
import { REPO_URL, STUDIO_URL } from "~/shared/courses"
import { buildKhatwaSeo } from "~/shared/seo"

const i18n = useI18n()
const isAr = computed(() => i18n.locale.value === "ar")

const seo = buildKhatwaSeo({
  routeKey: "about",
  isAr: i18n.locale.value === "ar",
  title: isAr.value ? "عن المنصة | أكاديمية خطوة" : "About | Khatwa Academy",
  description: isAr.value
    ? "منصة تعليمية مفتوحة المصدر مبنية بإطار Resux لدعم العربية والإنجليزية."
    : "About Khatwa Academy, an open-source bilingual EdTech application built with Resux.",
  keywords: "About Khatwa Academy, open source bilingual LMS, Resux EdTech architecture",
  path: i18n.localePath("/about"),
  ogImageAlt: isAr.value ? "عن أكاديمية خطوة" : "About Khatwa Academy — Open-Source Bilingual LMS"
})

useSeoMeta(seo.seoMeta)
useHead(seo.head)
</script>

<template>
  <main class="container page narrow">
    <p class="eyebrow">{{ i18n.t("brand") }}</p>
    <h1>{{ i18n.t("about.title") }}</h1>
    <p class="lede">{{ i18n.t("about.lede") }}</p>

    <div class="card prose-card">
      <p>{{ i18n.t("about.body1") }}</p>
      <p>{{ i18n.t("about.body2") }}</p>
      <div class="actions">
        <a class="btn primary" :href="REPO_URL" target="_blank" rel="noopener">{{ i18n.t("about.repo") }}</a>
        <a class="btn ghost" :href="STUDIO_URL" target="_blank" rel="noopener">{{ i18n.t("about.studio") }}</a>
      </div>
    </div>
  </main>
</template>
