// KnowledgeHub 공용 라이브러리: front matter 파싱, 문서 스캔, 시각화 블록 검증.
// VitePress 설정(빌드 시점)과 scripts/validate.mjs가 함께 사용한다.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import YAML from 'yaml'
import Ajv from 'ajv'

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
export const DOCS = path.join(ROOT, 'docs')
export const SCHEMAS = path.join(ROOT, 'schemas')

/** 지원하는 선언형 시각화 블록 (```kh-<type>) */
export const VIZ_TYPES = ['cards', 'flow', 'architecture', 'graph', 'compare', 'tree', 'quiz', 'chart']

/** theme/utils.ts 의 ICONS 와 동일하게 유지한다. */
export const ICON_NAMES = ['network', 'code', 'brain', 'book', 'database', 'workflow', 'layers', 'search', 'shield', 'users',
  'git-branch', 'boxes', 'file', 'lightbulb', 'target', 'check', 'alert', 'compass', 'puzzle', 'cpu', 'server', 'tree', 'scale',
  'bot', 'factory', 'wrench', 'bell', 'share', 'clock', 'sparkles', 'bookmark', 'folder', 'chat', 'clipboard', 'table',
  'settings', 'zap', 'link', 'tag']

const ajv = new Ajv({ allErrors: true, strict: false })
const validators = {}
function validator(name) {
  if (!validators[name]) {
    const file = name === 'frontmatter'
      ? path.join(SCHEMAS, 'frontmatter.schema.json')
      : path.join(SCHEMAS, 'viz', `${name}.schema.json`)
    validators[name] = ajv.compile(JSON.parse(fs.readFileSync(file, 'utf8')))
  }
  return validators[name]
}

function ajvErrors(v) {
  return (v.errors || []).map((e) => `${e.instancePath || '(root)'} ${e.message}${e.params?.additionalProperty ? ` (${e.params.additionalProperty})` : ''}`)
}

export function parseFrontmatter(src) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(src)
  if (!m) return { data: null, body: src, error: null }
  try {
    return { data: YAML.parse(m[1]) ?? {}, body: src.slice(m[0].length), error: null }
  } catch (e) {
    return { data: null, body: src.slice(m[0].length), error: String(e.message || e) }
  }
}

export function validateFrontmatter(data) {
  const v = validator('frontmatter')
  return v(data) ? [] : ajvErrors(v)
}

/** 시각화 블록 데이터(YAML/JSON 문자열)를 파싱하고 스키마+의미 검증. */
export function parseViz(type, source) {
  if (!VIZ_TYPES.includes(type)) return { data: null, errors: [`지원하지 않는 블록 kh-${type}. 지원: ${VIZ_TYPES.map((t) => 'kh-' + t).join(', ')}`] }
  let data
  try {
    data = YAML.parse(source)
  } catch (e) {
    return { data: null, errors: [`YAML 파싱 실패: ${e.message}`] }
  }
  const v = validator(type)
  if (!v(data)) return { data, errors: ajvErrors(v) }
  return { data, errors: semanticCheck(type, data) }
}

function semanticCheck(type, d) {
  const errs = []
  const dupCheck = (ids, what) => {
    const seen = new Set()
    for (const id of ids) {
      if (seen.has(id)) errs.push(`${what} id 중복: ${id}`)
      seen.add(id)
    }
    return seen
  }
  if (type === 'cards') {
    for (const c of d.cards) if (c.icon && !ICON_NAMES.includes(c.icon)) errs.push(`card "${c.title}": 지원하지 않는 icon ${c.icon}`)
  }
  if (type === 'graph') {
    const ids = dupCheck(d.nodes.map((n) => n.id), 'node')
    const groups = new Set((d.groups || []).map((g) => g.id))
    for (const n of d.nodes) if (n.group && d.groups && !groups.has(n.group)) errs.push(`node ${n.id}: 정의되지 않은 group ${n.group}`)
    for (const e of d.edges) {
      if (!ids.has(e.source)) errs.push(`edge source 없음: ${e.source}`)
      if (!ids.has(e.target)) errs.push(`edge target 없음: ${e.target}`)
    }
    if (d.layout === 'columns' && !d.groups) errs.push('layout: columns 는 groups 가 필요합니다')
  }
  if (type === 'architecture') {
    const ids = dupCheck(d.layers.flatMap((l) => l.nodes.map((n) => n.id)), 'node')
    for (const f of d.flows || []) {
      if (!ids.has(f.from)) errs.push(`flow from 없음: ${f.from}`)
      if (!ids.has(f.to)) errs.push(`flow to 없음: ${f.to}`)
    }
  }
  if (type === 'compare') {
    d.rows.forEach((r, i) => {
      if (r.values.length !== d.items.length) errs.push(`rows[${i}] (${r.criterion}) 값 개수 ${r.values.length} ≠ items 개수 ${d.items.length}`)
    })
    if (d.highlight != null && d.highlight >= d.items.length) errs.push('highlight 가 items 범위를 벗어남')
  }
  if (type === 'quiz') {
    d.questions.forEach((q, i) => {
      if (q.answer >= q.options.length) errs.push(`questions[${i}] answer 가 options 범위를 벗어남`)
    })
  }
  return errs
}

/** docs 아래 Markdown 문서 목록 (.vitepress, public 제외) */
export function listDocs(dir = DOCS) {
  const out = []
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name.startsWith('.') || ent.name === 'public' || ent.name === 'node_modules') continue
    const p = path.join(dir, ent.name)
    if (ent.isDirectory()) out.push(...listDocs(p))
    else if (ent.name.endsWith('.md')) out.push(p)
  }
  return out.sort()
}

/** 문서 경로 → 사이트 URL (cleanUrls) */
export function toUrl(file) {
  const rel = path.relative(DOCS, file).replace(/\\/g, '/')
  return '/' + rel.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
}

/** 카테고리(=docs 하위 폴더) 목록과 문서 메타데이터 */
export function loadSite() {
  const pages = listDocs().map((file) => {
    const { data } = parseFrontmatter(fs.readFileSync(file, 'utf8'))
    return { file, url: toUrl(file), fm: data || {} }
  })
  const categories = []
  for (const ent of fs.readdirSync(DOCS, { withFileTypes: true })) {
    if (!ent.isDirectory() || ent.name.startsWith('.') || ent.name === 'public') continue
    const idx = pages.find((p) => p.file === path.join(DOCS, ent.name, 'index.md'))
    if (!idx) continue
    const items = pages
      .filter((p) => p.file.startsWith(path.join(DOCS, ent.name) + path.sep) && p !== idx && p.fm.status !== 'draft')
      .sort((a, b) => (a.fm.order ?? 999) - (b.fm.order ?? 999) || String(a.fm.title).localeCompare(String(b.fm.title), 'ko'))
    categories.push({ slug: ent.name, index: idx, items })
  }
  categories.sort((a, b) => (a.index.fm.order ?? 999) - (b.index.fm.order ?? 999) || a.slug.localeCompare(b.slug))
  return { pages, categories }
}
