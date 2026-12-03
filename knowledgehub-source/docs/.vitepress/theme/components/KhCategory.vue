<script setup lang="ts">
// 카테고리 index.md 에서 <KhCategory /> 로 사용: 해당 카테고리 문서 카드 목록 자동 생성
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { data as pages } from '../pages.data'

const { frontmatter } = useData()
const docs = computed(() =>
  pages
    .filter((p) => p.category === frontmatter.value.category && !p.isIndex)
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || a.title.localeCompare(b.title, 'ko')),
)
</script>

<template>
  <div v-if="docs.length" class="kh-card-grid">
    <a v-for="p in docs" :key="p.id" :href="withBase(p.url)" class="kh-card kh-card-link">
      <span class="kh-card-title">{{ p.title }}</span>
      <p class="kh-card-body">{{ p.summary }}</p>
      <span class="kh-card-tags"><span v-for="t in p.tags" :key="t" class="kh-chip">#{{ t }}</span></span>
    </a>
  </div>
  <p v-else class="kh-muted">아직 문서가 없습니다.</p>
</template>
