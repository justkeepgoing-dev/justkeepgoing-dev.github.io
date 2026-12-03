<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import DocMeta from './components/DocMeta.vue'
import RelatedDocs from './components/RelatedDocs.vue'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <template #doc-before><DocMeta /></template>
    <template #doc-footer-before><RelatedDocs /></template>
  </Layout>
</template>
