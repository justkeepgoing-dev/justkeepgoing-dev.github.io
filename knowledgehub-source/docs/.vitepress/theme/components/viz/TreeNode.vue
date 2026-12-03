<script setup lang="ts">
import { inline } from '../../utils'

export interface TreeItem { label: string; description?: string; children?: TreeItem[] }
defineProps<{ node: TreeItem; depth: number; open: number }>()
defineOptions({ name: 'TreeNode' })
</script>

<template>
  <li class="kh-tree-item">
    <details v-if="node.children?.length" :open="depth < open">
      <summary>
        <span class="kh-tree-label">{{ node.label }}</span>
        <span v-if="node.description" class="kh-tree-desc" v-html="inline(node.description)" />
      </summary>
      <ul>
        <TreeNode v-for="(c, i) in node.children" :key="i" :node="c" :depth="depth + 1" :open="open" />
      </ul>
    </details>
    <div v-else class="kh-tree-leaf">
      <span class="kh-tree-label">{{ node.label }}</span>
      <span v-if="node.description" class="kh-tree-desc" v-html="inline(node.description)" />
    </div>
  </li>
</template>
