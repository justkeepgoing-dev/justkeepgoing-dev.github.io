<script setup lang="ts">
// kh-quiz: 객관식 문제. 선택 후 정답 확인 → 정오 표시와 해설.
import { computed, reactive, useId } from 'vue'
import { inline } from '../../utils'

interface Q { question: string; options: string[]; answer: number; explanation?: string }
const props = defineProps<{ data: { questions: Q[] } }>()
const picked = reactive<Record<number, number | undefined>>({})
const checked = reactive<Record<number, boolean>>({})
const score = computed(() => props.data.questions.filter((q, i) => checked[i] && picked[i] === q.answer).length)
const doneCount = computed(() => Object.values(checked).filter(Boolean).length)
const uid = useId()
function reset() {
  for (const k of Object.keys(picked)) delete picked[+k]
  for (const k of Object.keys(checked)) delete checked[+k]
}
</script>

<template>
  <div class="kh-quiz">
    <fieldset v-for="(q, i) in data.questions" :key="i" class="kh-quiz-q">
      <legend><span class="kh-quiz-num">Q{{ i + 1 }}</span> <span v-html="inline(q.question)" /></legend>
      <label
        v-for="(o, j) in q.options" :key="j" class="kh-quiz-opt"
        :class="{ 'is-correct': checked[i] && j === q.answer, 'is-wrong': checked[i] && picked[i] === j && j !== q.answer }"
      >
        <input v-model="picked[i]" type="radio" :name="`q-${uid}-${i}`" :value="j" :disabled="checked[i]" />
        <span v-html="inline(o)" />
      </label>
      <div class="kh-quiz-actions">
        <button type="button" class="kh-btn" :disabled="picked[i] === undefined || checked[i]" @click="checked[i] = true">정답 확인</button>
        <span v-if="checked[i]" class="kh-quiz-result" :class="picked[i] === q.answer ? 'ok' : 'ng'" role="status">
          {{ picked[i] === q.answer ? '정답입니다' : `오답입니다 · 정답: ${q.options[q.answer]}` }}
        </span>
      </div>
      <p v-if="checked[i] && q.explanation" class="kh-quiz-exp" v-html="inline(q.explanation)" />
    </fieldset>
    <div class="kh-quiz-summary">
      <span>확인한 문제 {{ doneCount }}/{{ data.questions.length }} · 정답 {{ score }}</span>
      <button v-if="doneCount" type="button" class="kh-btn kh-btn-ghost" @click="reset">다시 풀기</button>
    </div>
  </div>
</template>
