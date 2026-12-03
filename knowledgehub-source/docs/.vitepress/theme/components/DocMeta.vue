<script setup lang="ts">
// 문서 상단 메타 정보: 카테고리, 수정일, 태그
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { data as pages } from '../pages.data'
import { fmtDate } from '../utils'

const { frontmatter, page } = useData()
const isIndex = computed(() => /(^|\/)index\.md$/.test(page.value.relativePath))
const category = computed(() => pages.find((p) => p.isIndex && p.category === frontmatter.value.category))
</script>

<template>
  <div v-if="frontmatter.id" class="kh-docmeta">
    <a v-if="category && !isIndex" :href="withBase(category.url)" class="kh-chip kh-chip-cat">{{ category.title }}</a>
    <span v-if="frontmatter.updated" class="kh-docmeta-date">{{ fmtDate(frontmatter.updated) }} 수정</span>
    <span v-for="t in frontmatter.tags" :key="t" class="kh-chip">#{{ t }}</span>
  </div>
</template>
