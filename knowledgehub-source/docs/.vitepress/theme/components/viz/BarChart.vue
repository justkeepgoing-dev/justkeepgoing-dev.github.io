<script setup lang="ts">
// kh-chart (type: bar): 가로 막대 차트. HTML/CSS 로 그려 모바일에서도 글자가 줄어들지 않는다.
import { computed } from 'vue'
import { toneClass } from '../../utils'

interface Item { label: string; value: number; note?: string; tone?: string }
const props = defineProps<{ data: { unit?: string; max?: number; items: Item[] } }>()
const max = computed(() => (props.data.max ?? Math.max(...props.data.items.map((i) => i.value), 0)) || 1)
const pct = (v: number) => `${Math.max(0, Math.min(100, (v / max.value) * 100))}%`
const fmt = (v: number) => v.toLocaleString('ko-KR') + (props.data.unit ?? '')
</script>

<template>
  <div class="kh-chart" role="list">
    <div v-for="(it, i) in data.items" :key="i" class="kh-chart-row" role="listitem" :aria-label="`${it.label}: ${fmt(it.value)}`">
      <div class="kh-chart-label">{{ it.label }}<span v-if="it.note" class="kh-muted"> · {{ it.note }}</span></div>
      <div class="kh-chart-track" aria-hidden="true">
        <div class="kh-chart-bar" :class="toneClass(it.tone || 'blue')" :style="{ width: pct(it.value) }" />
      </div>
      <div class="kh-chart-value">{{ fmt(it.value) }}</div>
    </div>
  </div>
</template>
