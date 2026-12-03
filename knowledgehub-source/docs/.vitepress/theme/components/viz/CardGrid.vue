<script setup lang="ts">
// kh-cards: 개념 카드 그리드
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { ICONS, inline, toneClass } from '../../utils'

interface Card { title: string; subtitle?: string; icon?: string; body?: string; points?: string[]; tags?: string[]; link?: string; tone?: string }
const props = defineProps<{ data: { columns?: number; cards: Card[] } }>()
const style = computed(() => (props.data.columns ? { '--kh-cols': String(props.data.columns) } : {}))
const href = (l: string) => (/^https?:/.test(l) ? l : withBase(l.replace(/\.md(#|$)/, '$1')))
</script>

<template>
  <div class="kh-card-grid" :class="{ 'kh-fixed-cols': data.columns }" :style="style">
    <component
      :is="c.link ? 'a' : 'div'"
      v-for="(c, i) in data.cards"
      :key="i"
      :href="c.link ? href(c.link) : undefined"
      class="kh-card"
      :class="[toneClass(c.tone), { 'kh-card-link': c.link }]"
    >
      <div class="kh-card-head">
        <span v-if="c.icon && ICONS[c.icon]" class="kh-icon"><component :is="ICONS[c.icon]" :size="18" aria-hidden="true" /></span>
        <span class="kh-card-titles">
          <span class="kh-card-title">{{ c.title }}</span>
          <span v-if="c.subtitle" class="kh-card-subtitle">{{ c.subtitle }}</span>
        </span>
      </div>
      <p v-if="c.body" class="kh-card-body" v-html="inline(c.body)" />
      <ul v-if="c.points?.length" class="kh-card-points">
        <li v-for="(p, j) in c.points" :key="j" v-html="inline(p)" />
      </ul>
      <span v-if="c.tags?.length" class="kh-card-tags"><span v-for="t in c.tags" :key="t" class="kh-chip">{{ t }}</span></span>
    </component>
  </div>
</template>
