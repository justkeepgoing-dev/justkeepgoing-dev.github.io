<script setup lang="ts">
// 관련 문서(front matter related) + 이 문서를 related 로 참조하는 문서(역링크) + 출처 목록
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { data as pages } from '../pages.data'
import { fmtDate } from '../utils'

const { frontmatter } = useData()
const related = computed(() => {
  const id = frontmatter.value.id
  const ids: string[] = frontmatter.value.related ?? []
  const out = ids.map((r) => pages.find((p) => p.id === r)).filter(Boolean) as typeof pages
  for (const p of pages) if (p.related.includes(id) && !out.includes(p) && p.id !== id) out.push(p)
  return out
})
const sources = computed(() => (frontmatter.value.sources ?? []) as { title: string; url: string; checked: string }[])
</script>

<template>
  <section v-if="sources.length" class="kh-sources" aria-label="출처">
    <h2 class="kh-section-title">출처</h2>
    <ul>
      <li v-for="s in sources" :key="s.url">
        <a :href="s.url" target="_blank" rel="noopener noreferrer">{{ s.title }}</a>
        <span class="kh-muted"> · {{ fmtDate(s.checked) }} 확인</span>
      </li>
    </ul>
  </section>
  <section v-if="related.length" class="kh-related" aria-label="관련 문서">
    <h2 class="kh-section-title">관련 문서</h2>
    <div class="kh-related-grid">
      <a v-for="p in related" :key="p.id" :href="withBase(p.url)" class="kh-related-card">
        <span class="kh-related-title">{{ p.title }}</span>
        <span class="kh-related-summary">{{ p.summary }}</span>
      </a>
    </div>
  </section>
</template>
