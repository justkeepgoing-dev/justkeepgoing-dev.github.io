<script setup lang="ts">
// kh-tree: 분류·계층 구조. <details> 기반이라 JS 없이도 펼침/접힘이 동작한다.
import TreeNode, { type TreeItem } from './TreeNode.vue'

defineProps<{ data: { open?: number; nodes: TreeItem[] } }>()
</script>

<template>
  <ul class="kh-tree">
    <TreeNode v-for="(n, i) in data.nodes" :key="i" :node="n" :depth="0" :open="data.open ?? 2" />
  </ul>
</template>
