<script setup lang="ts">
// kh-graph: 노드·관계 그래프 (SVG). layout: force(자동 배치, 기본) | columns(그룹별 열 배치).
// 배치는 결정적으로 계산되어 SSR 결과와 브라우저 결과가 같다. 노드를 선택하면 연결 관계와 설명을 보여준다.
import { computed, ref, useId } from 'vue'
import { withBase } from 'vitepress'
import { forceSimulation, forceLink, forceManyBody, forceCollide, forceX, forceY } from 'd3-force'
import { inline } from '../../utils'

interface GNode { id: string; label: string; group?: string; description?: string; link?: string }
interface GEdge { source: string; target: string; label?: string; dashed?: boolean }
interface Group { id: string; label: string; tone?: string }
const props = defineProps<{ data: { layout?: 'force' | 'columns'; height?: number; groups?: Group[]; nodes: GNode[]; edges: GEdge[] } }>()

const uid = useId()
const NODE_H = 34
const PAD = 40
const DEFAULT_TONES = ['blue', 'green', 'amber', 'purple', 'red', 'neutral']
const textW = (s: string) => [...s].reduce((w, ch) => w + (/[\u1100-\u11ff\u3130-\u318f\uac00-\ud7a3\u4e00-\u9fff]/.test(ch) ? 13.5 : 7.6), 0)

const groupTone = computed(() => {
  const m: Record<string, string> = {}
  ;(props.data.groups ?? []).forEach((g, i) => (m[g.id] = g.tone ?? DEFAULT_TONES[i % DEFAULT_TONES.length]))
  return m
})

interface PNode extends GNode { x: number; y: number; w: number; h: number; index?: number }
const layout = computed(() => {
  const nodes: PNode[] = props.data.nodes.map((n) => ({ ...n, x: 0, y: 0, w: Math.min(200, Math.max(64, textW(n.label) + 26)), h: NODE_H }))
  const byId = new Map(nodes.map((n) => [n.id, n]))
  if (props.data.layout === 'columns' && props.data.groups?.length) {
    const colW = Math.max(...nodes.map((n) => n.w)) + 150
    props.data.groups.forEach((g, gi) => {
      const members = nodes.filter((n) => n.group === g.id)
      members.forEach((n, j) => { n.x = gi * colW; n.y = j * 72 + 40 })
    })
    nodes.filter((n) => !n.group).forEach((n, j) => { n.x = props.data.groups!.length * colW; n.y = j * 72 + 40 })
  } else {
    const links = props.data.edges.map((e) => ({ source: e.source, target: e.target }))
    const sim = forceSimulation(nodes as any)
      .force('link', forceLink(links).id((d: any) => d.id).distance(130).strength(0.6))
      .force('charge', forceManyBody().strength(-600))
      .force('collide', forceCollide((d: any) => d.w / 2 + 14))
      .force('x', forceX(0).strength(0.07))
      .force('y', forceY(0).strength(0.12))
      .stop()
    for (let i = 0; i < 320; i++) sim.tick()
  }
  // 엣지 기하: 같은 열에서 떨어진 노드끼리는 바깥쪽으로 휘어 다른 노드를 가로지르지 않게 한다.
  const cols = props.data.layout === 'columns'
  const nCols = (props.data.groups?.length ?? 1)
  const raw = props.data.edges.map((e, i) => {
    const s = byId.get(e.source)!, t = byId.get(e.target)!
    let cx = (s.x + t.x) / 2, cy = (s.y + t.y) / 2
    if (cols && Math.abs(s.x - t.x) < 1 && Math.abs(s.y - t.y) > 72 * 1.5) {
      const gi = props.data.groups!.findIndex((g) => g.id === s.group)
      const side = gi >= nCols - 1 && nCols > 1 ? 1 : -1
      const lw0 = e.label ? textW(e.label) * 0.88 + 10 : 0
      const colHalf = Math.max(...nodes.filter((n) => Math.abs(n.x - s.x) < 1).map((n) => n.w / 2))
      cx = s.x + side * (2 * (colHalf + lw0 / 2 + 10) - s.w / 2)
    }
    const clip = (a: PNode, px: number, py: number) => {
      const dx = px - a.x, dy = py - a.y
      const k = Math.min(Math.abs(a.w / 2 / (dx || 1e-6)), Math.abs(a.h / 2 / (dy || 1e-6)), 1)
      return [a.x + dx * k, a.y + dy * k]
    }
    const curved = cx !== (s.x + t.x) / 2
    const [x1, y1] = clip(s, curved ? cx : t.x, curved ? cy : t.y)
    const [x2, y2] = clip(t, curved ? cx : s.x, curved ? cy : s.y)
    const mx = 0.25 * x1 + 0.5 * cx + 0.25 * x2, my = 0.25 * y1 + 0.5 * cy + 0.25 * y2
    const lw = e.label ? textW(e.label) * 0.88 + 10 : 0
    return { ...e, i, x1, y1, x2, y2, cx, cy, mx, my, lw }
  })
  const xs = [...nodes.flatMap((n) => [n.x - n.w / 2, n.x + n.w / 2]), ...raw.flatMap((e) => [e.mx - e.lw / 2, e.mx + e.lw / 2, (e.cx + e.mx) / 2])]
  const ys = [...nodes.flatMap((n) => [n.y - n.h / 2, n.y + n.h / 2]), ...raw.map((e) => e.my)]
  const minX = Math.min(...xs) - PAD, maxX = Math.max(...xs) + PAD
  const minY = Math.min(...ys) - PAD, maxY = Math.max(...ys) + PAD
  const r = (v: number) => Math.round(v * 10) / 10
  nodes.forEach((n) => { n.x = r(n.x - minX); n.y = r(n.y - minY) })
  const edges = raw.map((e) => {
    const X = (v: number) => r(v - minX), Y = (v: number) => r(v - minY)
    return { ...e, d: `M${X(e.x1)},${Y(e.y1)} Q${X(e.cx)},${Y(e.cy)} ${X(e.x2)},${Y(e.y2)}`, mx: X(e.mx), my: Y(e.my) }
  })
  return { nodes, edges, width: Math.ceil(maxX - minX), height: Math.ceil(maxY - minY) }
})

const selected = ref<string | null>(null)
const neighbors = computed(() => {
  const s = selected.value
  if (!s) return null
  const set = new Set([s])
  for (const e of props.data.edges) if (e.source === s || e.target === s) { set.add(e.source); set.add(e.target) }
  return set
})
const label = (id: string) => props.data.nodes.find((n) => n.id === id)?.label ?? id
const sel = computed(() => props.data.nodes.find((n) => n.id === selected.value))
const selEdges = computed(() => props.data.edges.filter((e) => e.source === selected.value || e.target === selected.value))
const groupLabel = (id?: string) => props.data.groups?.find((g) => g.id === id)?.label
const toggle = (id: string) => (selected.value = selected.value === id ? null : id)
const minWidth = computed(() => `${Math.round(layout.value.width * 0.85)}px`)
const href = (l: string) => (/^https?:/.test(l) ? l : withBase(l.replace(/\.md(#|$)/, '$1')))
</script>

<template>
  <div class="kh-graph">
    <div v-if="data.groups?.length" class="kh-graph-legend">
      <span v-for="g in data.groups" :key="g.id" class="kh-legend-item" :class="`kh-tone-${groupTone[g.id]}`"><i />{{ g.label }}</span>
    </div>
    <div class="kh-graph-scroll">
      <svg
        :viewBox="`0 0 ${layout.width} ${layout.height}`" :style="{ minWidth, maxHeight: data.height ? data.height + 'px' : undefined }"
        class="kh-graph-svg" role="group" :aria-label="`관계 그래프: 노드 ${data.nodes.length}개, 관계 ${data.edges.length}개`"
      >
        <defs>
          <marker :id="`${uid}-arrow`" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" class="kh-graph-arrow" />
          </marker>
        </defs>
        <g class="kh-graph-edges">
          <g v-for="e in layout.edges" :key="e.i" :class="{ 'is-dim': neighbors && !(neighbors.has(e.source) && neighbors.has(e.target) && (e.source === selected || e.target === selected)) }">
            <path :d="e.d" :class="{ dashed: e.dashed }" :marker-end="`url(#${uid}-arrow)`" />
            <template v-if="e.label">
              <rect :x="e.mx - e.lw / 2" :y="e.my - 9" :width="e.lw" height="18" rx="4" class="kh-graph-lbg" />
              <text :x="e.mx" :y="e.my" class="kh-graph-elabel" text-anchor="middle" dominant-baseline="central">{{ e.label }}</text>
            </template>
          </g>
        </g>
        <g
          v-for="n in layout.nodes" :key="n.id" class="kh-graph-node" :class="[`kh-tone-${n.group ? groupTone[n.group] : 'neutral'}`, { 'is-sel': selected === n.id, 'is-dim': neighbors && !neighbors.has(n.id) }]"
          :transform="`translate(${n.x - n.w / 2},${n.y - n.h / 2})`" tabindex="0" role="button" :aria-pressed="selected === n.id" :aria-label="n.label"
          @click="toggle(n.id)" @keydown.enter.prevent="toggle(n.id)" @keydown.space.prevent="toggle(n.id)"
        >
          <rect :width="n.w" :height="n.h" rx="8" />
          <text :x="n.w / 2" :y="n.h / 2" text-anchor="middle" dominant-baseline="central">{{ n.label }}</text>
        </g>
      </svg>
    </div>
    <p class="kh-graph-hint kh-muted">노드를 누르면 연결 관계와 설명이 표시됩니다.<span class="kh-mobile-only"> 그래프는 좌우로 스크롤할 수 있습니다.</span></p>
    <div v-if="sel" class="kh-graph-detail" role="status">
      <div class="kh-graph-detail-head">
        <strong>{{ sel.label }}</strong>
        <span v-if="groupLabel(sel.group)" class="kh-chip">{{ groupLabel(sel.group) }}</span>
        <a v-if="sel.link" :href="href(sel.link)" class="kh-more">문서 보기 →</a>
      </div>
      <p v-if="sel.description" v-html="inline(sel.description)" />
      <ul v-if="selEdges.length">
        <li v-for="(e, i) in selEdges" :key="i">{{ label(e.source) }} —<em>{{ e.label ?? '관계' }}</em>→ {{ label(e.target) }}</li>
      </ul>
    </div>
    <details class="kh-alt">
      <summary>텍스트로 보기 (관계 {{ data.edges.length }}개)</summary>
      <ul>
        <li v-for="(e, i) in data.edges" :key="i">{{ label(e.source) }} —{{ e.label ?? '관계' }}→ {{ label(e.target) }}</li>
      </ul>
      <dl v-if="data.nodes.some((n) => n.description)">
        <template v-for="n in data.nodes.filter((n) => n.description)" :key="n.id">
          <dt>{{ n.label }}</dt>
          <dd v-html="inline(n.description)" />
        </template>
      </dl>
    </details>
  </div>
</template>
