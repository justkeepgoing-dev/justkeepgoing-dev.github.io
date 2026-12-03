// Markdown 확장: ```kh-<type> 선언형 시각화 블록과 ```mermaid 블록을 Vue 컴포넌트로 변환한다.
// 블록 데이터는 빌드 시점에 스키마로 검증되며, 오류가 있으면 빌드가 실패한다(dev 서버에서는 오류 상자로 표시).
import type MarkdownIt from 'markdown-it'
import { parseViz } from '../../scripts/lib/kh.mjs'

const b64 = (s: string) => Buffer.from(s, 'utf8').toString('base64')
const isBuild = process.argv.includes('build')

export function khMarkdown(md: MarkdownIt) {
  const fallback = md.renderer.rules.fence!
  md.renderer.rules.fence = (tokens, idx, options, env, self) => {
    const token = tokens[idx]
    const lang = token.info.trim().split(/\s+/)[0]
    if (lang === 'mermaid') {
      return `<KhMermaid code="${b64(token.content)}" />\n`
    }
    const m = /^kh-([a-z]+)$/.exec(lang)
    if (!m) return fallback(tokens, idx, options, env, self)
    const { data, errors } = parseViz(m[1], token.content)
    if (errors.length) {
      const where = `${env?.relativePath ?? '?'} (본문 ${(token.map?.[0] ?? 0) + 1}행 kh-${m[1]})`
      if (isBuild) throw new Error(`시각화 블록 오류: ${where}\n - ${errors.join('\n - ')}`)
      return `<KhBlock type="${m[1]}" payload="" error="${b64(where + '\n' + errors.join('\n'))}" />\n`
    }
    return `<KhBlock type="${m[1]}" payload="${b64(JSON.stringify(data))}" />\n`
  }
}
