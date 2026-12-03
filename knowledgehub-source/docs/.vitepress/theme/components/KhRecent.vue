<script setup lang="ts">
// 최근 변경 내역: front matter updated 기준 날짜별 그룹
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { data as pages } from '../pages.data'

const cats = Object.fromEntries(pages.filter((p) => p.isIndex).map((p) => [p.category, p.title]))
const groups = computed(() => {
  const m = new Map<string, typeof pages>()
  for (const p of [...pages].filter((p) => p.category !== 'home').sort((a, b) => b.updated.localeCompare(a.updated))) {
    if (!m.has(p.updated)) m.set(p.updated, [])
    m.get(p.updated)!.push(p)
  }
  return [...m.entries()]
})
</script>

<template>
  <div class="kh-recent">
    <section v-for="[date, list] in groups" :key="date">
      <h2 class="kh-section-title">{{ date }}</h2>
      <ul class="kh-list">
        <li v-for="p in list" :key="p.id">
          <a :href="withBase(p.url)"><span class="kh-list-title">{{ p.title }}</span><span class="kh-list-summary">{{ p.summary }}</span></a>
          <span class="kh-list-meta">{{ cats[p.category] ?? p.category }}</span>
        </li>
      </ul>
    </section>
  </div>
</template>
