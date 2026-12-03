<script setup lang="ts">
// 선언형 시각화 블록 디스패처. ```kh-<type> 블록이 이 컴포넌트로 변환된다.
import { computed, type Component } from 'vue'
import { decodePayload, decodeText } from '../utils'
import CardGrid from './viz/CardGrid.vue'
import FlowChart from './viz/FlowChart.vue'
import Architecture from './viz/Architecture.vue'
import KnowledgeGraph from './viz/KnowledgeGraph.vue'
import CompareTable from './viz/CompareTable.vue'
import TreeView from './viz/TreeView.vue'
import Quiz from './viz/Quiz.vue'
import BarChart from './viz/BarChart.vue'

const props = defineProps<{ type: string; payload: string; error?: string }>()

const registry: Record<string, Component> = {
  cards: CardGrid, flow: FlowChart, architecture: Architecture, graph: KnowledgeGraph,
  compare: CompareTable, tree: TreeView, quiz: Quiz, chart: BarChart,
}
const data = computed(() => decodePayload<Record<string, any>>(props.payload))
const errorText = computed(() => (props.error ? decodeText(props.error) : data.value ? '' : '데이터를 읽을 수 없습니다.'))
</script>

<template>
  <div v-if="errorText" class="kh-error" role="alert">
    <strong>시각화 블록 오류 (kh-{{ type }})</strong>
    <pre>{{ errorText }}</pre>
  </div>
  <figure v-else class="kh-block" :class="`kh-block-${type}`">
    <figcaption v-if="data!.title" class="kh-block-title">{{ data!.title }}</figcaption>
    <component :is="registry[type]" :data="data" />
  </figure>
</template>
