<script setup lang="ts">
// Mermaid 다이어그램: SSR/JS 미지원 환경에서는 원문 코드를 보여주고, 브라우저에서 SVG로 렌더링한다.
import { onMounted, ref, watch, useId } from 'vue'
import { useData } from 'vitepress'
import { decodeText } from '../utils'

const props = defineProps<{ code: string }>()
const source = decodeText(props.code)
const svg = ref('')
const failed = ref('')
const { isDark } = useData()
const uid = 'kh-mmd-' + (useId() || Math.random().toString(36).slice(2)).replace(/[^a-zA-Z0-9-]/g, '')
let seq = 0

async function render() {
  try {
    const { default: mermaid } = await import('mermaid')
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      theme: isDark.value ? 'dark' : 'neutral',
      fontFamily: 'Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif',
      flowchart: { htmlLabels: true, useMaxWidth: true },
    })
    const out = await mermaid.render(`${uid}-${seq++}`, source)
    // 모바일에서 글자가 지나치게 작아지지 않도록 원래 폭의 85% 미만으로 줄이지 않고 가로 스크롤을 허용한다.
    const vb = /viewBox="[\d.\-]+ [\d.\-]+ ([\d.]+)/.exec(out.svg)
    const minW = vb ? Math.round(Math.min(+vb[1], 1100) * 0.85) : 0
    svg.value = minW ? out.svg.replace(/<svg([^>]*?)style="/, `<svg$1style="min-width:${minW}px;`) : out.svg
    failed.value = ''
  } catch (e: any) {
    failed.value = String(e?.message || e).split('\n')[0]
  }
}
onMounted(render)
watch(isDark, render)
</script>

<template>
  <figure class="kh-mermaid">
    <div v-if="svg" class="kh-mermaid-svg" role="img" :aria-label="'다이어그램: ' + source.split('\n')[0]" v-html="svg" />
    <div v-if="failed" class="kh-error" role="alert"><strong>Mermaid 렌더링 실패</strong><pre>{{ failed }}</pre></div>
    <details class="kh-alt">
      <summary>다이어그램 원문 보기</summary>
      <pre><code>{{ source }}</code></pre>
    </details>
  </figure>
</template>
