<script setup lang="ts">
import { useI18n } from "resuxjs/i18n"

const props = defineProps<{
  error?: {
    statusCode?: number
    statusMessage?: string
  }
}>()

const i18n = useI18n()

useSeoMeta({
  title: "404 | Khatwa Academy",
  robots: "noindex, nofollow"
})
</script>

<template>
  <main class="container page narrow">
    <p class="eyebrow">{{ props.error?.statusCode || 404 }}</p>
    <h1>{{ i18n.locale.value === "ar" ? "الصفحة غير موجودة" : "Page not found" }}</h1>
    <p class="lede">
      {{ i18n.locale.value === "ar" ? "المسار المطلوب غير متاح. يمكنك العودة إلى الصفحة الرئيسية." : "The requested page is unavailable. Return to the main tracks below." }}
    </p>
    <div class="actions">
      <a class="btn primary" :href="i18n.localePath('/')">{{ i18n.t("nav.home") }}</a>
      <a class="btn ghost" :href="i18n.localePath('/curriculum')">{{ i18n.t("nav.curriculum") }}</a>
    </div>
  </main>
</template>
