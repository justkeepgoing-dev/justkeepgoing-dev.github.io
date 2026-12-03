<script setup lang="ts">
// 홈: 빠른 검색, 카테고리 카드, 최근 변경 문서
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { Search, ArrowRight, BookOpen } from 'lucide-vue-next'
import { data as pages } from '../pages.data'
import { ICONS } from '../utils'

const categories = computed(() =>
  pages
    .filter((p) => p.isIndex && p.category !== 'home')
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999))
    .map((c) => ({ ...c, count: pages.filter((p) => p.category === c.category && !p.isIndex).length })),
)
const recent = computed(() =>
  pages.filter((p) => !p.isIndex && p.category !== 'home').sort((a, b) => b.updated.localeCompare(a.updated)).slice(0, 6),
)
const catTitle = (slug: string) => categories.value.find((c) => c.category === slug)?.title ?? slug
const glossary = computed(() => pages.filter((p) => p.tags.includes('용어사전')))

function openSearch() {
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, metaKey: true, bubbles: true }))
}
</script>

<template>
  <div class="kh-home">
    <header class="kh-home-head">
      <h1>KnowledgeHub</h1>
      <p>AI와의 대화에서 정리한 학습 지식을 개념·관계·흐름으로 모아 둔 개인 지식 저장소입니다.</p>
      <button type="button" class="kh-home-search" @click="openSearch">
        <Search :size="18" aria-hidden="true" />
        <span>용어, 약어, 개념 검색 (예: KG, 온톨로지)</span>
        <kbd>Ctrl K</kbd>
      </button>
      <div v-if="glossary.length" class="kh-home-quick">
        <a v-for="g in glossary" :key="g.id" :href="withBase(g.url)" class="kh-chip"><BookOpen :size="14" aria-hidden="true" /> {{ g.title }}</a>
      </div>
    </header>

    <section aria-labelledby="kh-cat-h">
      <h2 id="kh-cat-h" class="kh-section-title">학습 분야</h2>
      <div class="kh-card-grid">
        <a v-for="c in categories" :key="c.id" :href="withBase(c.url)" class="kh-card kh-card-link">
          <div class="kh-card-head">
            <span v-if="c.icon && ICONS[c.icon]" class="kh-icon"><component :is="ICONS[c.icon]" :size="18" aria-hidden="true" /></span>
            <span class="kh-card-title">{{ c.title }}</span>
            <span class="kh-count">{{ c.count }}개 문서</span>
          </div>
          <p class="kh-card-body">{{ c.summary }}</p>
        </a>
      </div>
    </section>

    <section aria-labelledby="kh-recent-h">
      <h2 id="kh-recent-h" class="kh-section-title">최근 변경 문서 <a :href="withBase('/recent')" class="kh-more">전체 보기 <ArrowRight :size="14" aria-hidden="true" /></a></h2>
      <ul class="kh-list">
        <li v-for="p in recent" :key="p.id">
          <a :href="withBase(p.url)">
            <span class="kh-list-title">{{ p.title }}</span>
            <span class="kh-list-summary">{{ p.summary }}</span>
          </a>
          <span class="kh-list-meta">{{ catTitle(p.category) }} · {{ p.updated }}</span>
        </li>
      </ul>
    </section>
  </div>
</template>
