<script setup lang="ts">
import { computed, ref } from "vue"
import { useI18n } from "resuxjs/i18n"
import { QUIZ_QUESTIONS } from "~/shared/courses"

const i18n = useI18n()
const currentIndex = ref(0)
const selectedOption = ref<number | null>(null)
const score = ref(0)
const isFinished = ref(false)

const currentQuestion = computed(() => QUIZ_QUESTIONS[currentIndex.value] ?? QUIZ_QUESTIONS[0])
const isAr = computed(() => i18n.locale.value === "ar")
const hasAnswered = computed(() => selectedOption.value !== null)
const isCorrect = computed(() => selectedOption.value === currentQuestion.value.correctIndex)
const scoreLabel = computed(() => i18n.t("quiz.score", { score: score.value, total: QUIZ_QUESTIONS.length }))
const finishedBodyLabel = computed(() => i18n.t("quiz.finishedBody", { score: score.value, total: QUIZ_QUESTIONS.length }))
const questionCountLabel = computed(() => i18n.t("quiz.questionCount", { current: currentIndex.value + 1, total: QUIZ_QUESTIONS.length }))

function chooseOption(idx: number) {
  // Prevent mutating score twice for the active question
  if (selectedOption.value !== null || isFinished.value) return
  selectedOption.value = idx
  if (idx === currentQuestion.value.correctIndex) {
    score.value++
  }
}

function nextQuestion() {
  if (selectedOption.value === null) return
  if (currentIndex.value + 1 >= QUIZ_QUESTIONS.length) {
    isFinished.value = true
    return
  }
  currentIndex.value++
  selectedOption.value = null
}

function restartQuiz() {
  currentIndex.value = 0
  selectedOption.value = null
  score.value = 0
  isFinished.value = false
}
</script>

<template>
  <section id="quiz" class="quiz-box" aria-labelledby="quiz-heading">
    <div class="quiz-head">
      <div>
        <h2 id="quiz-heading">{{ i18n.t("quiz.heading") }}</h2>
        <p class="muted">{{ i18n.t("quiz.sub") }}</p>
      </div>
      <span class="score-pill">
        {{ scoreLabel }}
      </span>
    </div>

    <div v-if="isFinished" class="quiz-finish">
      <h3>{{ i18n.t("quiz.finishedTitle") }}</h3>
      <p class="lede-sm">{{ finishedBodyLabel }}</p>
      <button class="btn primary" type="button" @click="restartQuiz">
        {{ i18n.t("quiz.reset") }}
      </button>
    </div>

    <div v-else class="quiz-body">
      <p class="step-label">
        {{ questionCountLabel }}
      </p>
      <h3 class="q-title">
        {{ isAr ? currentQuestion.promptAr : currentQuestion.promptEn }}
      </h3>

      <div class="options-stack">
        <button
          v-for="(option, idx) in (isAr ? currentQuestion.optionsAr : currentQuestion.optionsEn)"
          :key="idx"
          type="button"
          class="opt-btn"
          :class="{
            'is-correct': hasAnswered && idx === currentQuestion.correctIndex,
            'is-wrong': hasAnswered && selectedOption === idx && idx !== currentQuestion.correctIndex
          }"
          :disabled="hasAnswered"
          @click="chooseOption(idx)"
        >
          {{ option }}
        </button>
      </div>

      <div v-if="hasAnswered" class="quiz-feedback" role="status" aria-live="polite">
        <strong :class="isCorrect ? 'txt-ok' : 'txt-warn'">
          {{ isCorrect ? i18n.t("quiz.correct") : i18n.t("quiz.wrong") }}
        </strong>
        <p>{{ isAr ? currentQuestion.explanationAr : currentQuestion.explanationEn }}</p>
        <div class="actions">
          <button class="btn primary" type="button" @click="nextQuestion">
            {{ i18n.t("quiz.next") }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
