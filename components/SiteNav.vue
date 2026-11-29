<script setup lang="ts">
import { useI18n } from "resuxjs/i18n"

const i18n = useI18n()

function toggleTheme() {
  const root = globalThis.document?.documentElement
  if (!root) return
  const next = root.dataset.theme === "dark" ? "light" : "dark"
  root.dataset.theme = next
  try {
    globalThis.localStorage.setItem("khatwa-theme", next)
  } catch {}
}
</script>

<template>
  <header class="site-header">
    <div class="container nav-row">
      <a class="brand" :href="i18n.localePath('/')">
        <span class="brand-dot" aria-hidden="true">K</span>
        <span>{{ i18n.t("brand") }}</span>
      </a>

      <nav class="main-nav" aria-label="Primary">
        <a :href="i18n.localePath('/')">{{ i18n.t("nav.home") }}</a>
        <a :href="i18n.localePath('/curriculum')">{{ i18n.t("nav.curriculum") }}</a>
        <a :href="i18n.localePath('/about')">{{ i18n.t("nav.about") }}</a>
      </nav>

      <div class="nav-controls">
        <a
          class="ctrl-btn"
          :href="i18n.switchLocalePath(i18n.locale.value === 'ar' ? 'en' : 'ar')"
        >
          {{ i18n.locale.value === "ar" ? "English" : "العربية" }}
        </a>
        <button class="ctrl-btn" type="button" @click="toggleTheme" :aria-label="i18n.locale.value === 'ar' ? 'تبديل المظهر' : 'Toggle theme'">
          {{ i18n.locale.value === "ar" ? "المظهر" : "Theme" }}
        </button>
      </div>
    </div>
  </header>
</template>
