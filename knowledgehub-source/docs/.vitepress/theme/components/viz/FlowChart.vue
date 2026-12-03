<script setup lang="ts">
// kh-flow: 단계형 프로세스. horizontal 은 넓은 화면에서 가로, 좁은 화면에서 세로로 재배치된다.
import { inline, toneClass } from '../../utils'

interface Step { title: string; body?: string; owner?: string; output?: string; tone?: string }
defineProps<{ data: { direction?: 'vertical' | 'horizontal'; steps: Step[] } }>()
</script>

<template>
  <ol class="kh-flow" :class="data.direction === 'horizontal' ? 'kh-flow-h' : 'kh-flow-v'">
    <li v-for="(s, i) in data.steps" :key="i" class="kh-flow-step" :class="toneClass(s.tone)">
      <span class="kh-flow-num" aria-hidden="true">{{ i + 1 }}</span>
      <div class="kh-flow-content">
        <div class="kh-flow-title">
          <span class="kh-sr">{{ i + 1 }}단계: </span>{{ s.title }}
          <span v-if="s.owner" class="kh-chip">{{ s.owner }}</span>
        </div>
        <p v-if="s.body" class="kh-flow-body" v-html="inline(s.body)" />
        <p v-if="s.output" class="kh-flow-output"><span>산출물</span> {{ s.output }}</p>
      </div>
    </li>
  </ol>
</template>
