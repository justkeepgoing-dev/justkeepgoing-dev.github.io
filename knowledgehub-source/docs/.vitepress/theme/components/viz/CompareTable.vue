<script setup lang="ts">
// kh-compare: 항목별 비교표. 좁은 화면에서는 첫 열 고정 + 가로 스크롤.
import { inline } from '../../utils'

defineProps<{ data: { criterionLabel?: string; items: string[]; highlight?: number; rows: { criterion: string; values: string[] }[] } }>()
</script>

<template>
  <div class="kh-compare-wrap" tabindex="0" role="region" aria-label="비교표 (가로 스크롤 가능)">
    <table class="kh-compare">
      <thead>
        <tr>
          <th scope="col">{{ data.criterionLabel ?? '구분' }}</th>
          <th v-for="(it, i) in data.items" :key="i" scope="col" :class="{ 'is-hl': data.highlight === i }">{{ it }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(r, i) in data.rows" :key="i">
          <th scope="row">{{ r.criterion }}</th>
          <td v-for="(v, j) in r.values" :key="j" :class="{ 'is-hl': data.highlight === j }" v-html="inline(v)" />
        </tr>
      </tbody>
    </table>
  </div>
</template>
