<script setup lang="ts">
// kh-architecture: 계층형 시스템 구성도 + 데이터 흐름. 노드를 선택하면 연결된 흐름을 강조한다.
import { computed, ref } from 'vue'
import { ChevronDown } from 'lucide-vue-next'
import { inline, toneClass } from '../../utils'

interface Node { id: string; title: string; body?: string }
interface Layer { title: string; tone?: string; nodes: Node[] }
interface Flow { from: string; to: string; label?: string }
const props = defineProps<{ data: { layers: Layer[]; flows?: Flow[] } }>()

const selected = ref<string | null>(null)
const names = computed(() => Object.fromEntries(props.data.layers.flatMap((l) => l.nodes.map((n) => [n.id, n.title]))))
const flows = computed(() => props.data.flows ?? [])
const linked = computed(() => {
  const s = selected.value
  if (!s) return new Set<string>()
  return new Set(flows.value.filter((f) => f.from === s || f.to === s).flatMap((f) => [f.from, f.to]))
})
const toggle = (id: string) => (selected.value = selected.value === id ? null : id)
const flowActive = (f: Flow) => !selected.value || f.from === selected.value || f.to === selected.value
</script>

<template>
  <div class="kh-arch" :class="{ 'kh-has-sel': selected }">
    <template v-for="(l, i) in data.layers" :key="i">
      <div class="kh-arch-layer" :class="toneClass(l.tone)">
        <div class="kh-arch-layer-title">{{ l.title }}</div>
        <div class="kh-arch-nodes">
          <button
            v-for="n in l.nodes" :key="n.id" type="button" class="kh-arch-node"
            :class="{ 'is-sel': selected === n.id, 'is-linked': linked.has(n.id) }"
            :aria-pressed="selected === n.id" @click="toggle(n.id)"
          >
            <span class="kh-arch-node-title">{{ n.title }}</span>
            <span v-if="n.body" class="kh-arch-node-body" v-html="inline(n.body)" />
          </button>
        </div>
      </div>
      <div v-if="i < data.layers.length - 1" class="kh-arch-arrow" aria-hidden="true"><ChevronDown :size="18" /></div>
    </template>
    <div v-if="flows.length" class="kh-arch-flows">
      <div class="kh-arch-flows-title">데이터 흐름 <span class="kh-muted">(구성 요소를 누르면 관련 흐름만 강조)</span></div>
      <ol>
        <li v-for="(f, i) in flows" :key="i" :class="{ 'is-dim': !flowActive(f) }">
          <strong>{{ names[f.from] }}</strong> → <strong>{{ names[f.to] }}</strong><span v-if="f.label">: {{ f.label }}</span>
        </li>
      </ol>
    </div>
  </div>
</template>
