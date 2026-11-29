<script setup lang="ts">
import { useI18n } from "resuxjs/i18n"
import { REPO_URL, STUDIO_URL } from "~/shared/courses"

const i18n = useI18n()
</script>

<template>
  <div class="shell">
    <a class="skip" href="#main">{{ i18n.locale.value === "ar" ? "تخطَّ إلى المحتوى" : "Skip to content" }}</a>
    <SiteNav />
    <div id="main">
      <slot />
    </div>
    <footer class="site-footer">
      <div class="container footer-row">
        <p>{{ i18n.t("footer.copy") }}</p>
        <div class="footer-links">
          <a :href="REPO_URL" target="_blank" rel="noopener">GitHub</a>
          <a :href="STUDIO_URL" target="_blank" rel="noopener">Ruxio</a>
        </div>
      </div>
    </footer>
  </div>
</template>
