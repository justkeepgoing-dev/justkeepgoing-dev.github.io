#!/usr/bin/env node
// KnowledgeHub 콘텐츠 검증: front matter, ID/관련 문서, 내부 링크, 시각화 블록 스키마, 금지 패턴.
// 사용법: node scripts/validate.mjs   (오류가 있으면 exit 1)
import fs from 'node:fs'
import path from 'node:path'
import { DOCS, ROOT, ICON_NAMES, listDocs, parseFrontmatter, validateFrontmatter, parseViz, toUrl } from './lib/kh.mjs'

const errors = []
const warnings = []
const rel = (f) => path.relative(ROOT, f)
const err = (f, msg) => errors.push(`${rel(f)}: ${msg}`)
const warn = (f, msg) => warnings.push(`${rel(f)}: ${msg}`)

const SECRET_PATTERNS = [
  [/gh[pousr]_[A-Za-z0-9]{30,}/, 'GitHub 토큰'],
  [/github_pat_[A-Za-z0-9_]{30,}/, 'GitHub 토큰'],
  [/sk-[A-Za-z0-9_-]{20,}/, 'API 키(sk-)'],
  [/AKIA[0-9A-Z]{16}/, 'AWS 키'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, '개인 키'],
  [/xox[baprs]-[A-Za-z0-9-]{10,}/, 'Slack 토큰'],
]

const files = listDocs()
const docs = []
for (const file of files) {
  const src = fs.readFileSync(file, 'utf8')
  const base = path.basename(file)
  if (!/^[a-z0-9]+(-[a-z0-9]+)*\.md$/.test(base)) err(file, `파일명은 소문자 kebab-case 여야 합니다 (${base})`)
  const { data, body, error } = parseFrontmatter(src)
  if (error) { err(file, `front matter YAML 오류: ${error}`); continue }
  if (!data) { err(file, 'front matter 가 없습니다'); continue }
  for (const e of validateFrontmatter(data)) err(file, `front matter ${e}`)
  if (data.icon && !ICON_NAMES.includes(data.icon)) err(file, `지원하지 않는 icon: ${data.icon}`)
  const relDir = path.relative(DOCS, path.dirname(file)).split(path.sep)[0]
  const expected = relDir === '' ? 'home' : relDir
  if (data.category && data.category !== expected) err(file, `category "${data.category}" ≠ 폴더 "${expected}"`)
  {
    const noCode = body.replace(/^(`{3,}|~{3,})[\s\S]*?^\1/gm, '').replace(/`[^`\n]+`/g, '')
    const m = /\*\*[^*\n]+?[)\]"'.!?:]\*\*[가-힣]/.exec(noCode)
    if (m) err(file, `굵게 표시가 렌더링되지 않습니다: ${m[0]} → 닫는 ** 앞이 문장부호이고 뒤에 한글이 붙으면 CommonMark 규칙상 굵게가 풀립니다. 문장부호를 ** 밖으로 빼세요`)
  }
  if (/<script[\s>]|<style[\s>]/i.test(body)) err(file, '<script>/<style> 태그는 콘텐츠에 사용할 수 없습니다 (코드 변경은 별도 검토 대상)')
  for (const [re, label] of SECRET_PATTERNS) if (re.test(src)) err(file, `비밀정보로 보이는 패턴 발견: ${label}`)
  docs.push({ file, data, body })
}

// ID 중복 / 관련 문서 / 제목 중복
const byId = new Map()
for (const d of docs) {
  if (!d.data.id) continue
  if (byId.has(d.data.id)) err(d.file, `id 중복: ${d.data.id} (${rel(byId.get(d.data.id).file)})`)
  else byId.set(d.data.id, d)
}
const titles = new Map()
for (const d of docs) {
  for (const r of d.data.related || []) if (!byId.has(r)) err(d.file, `related 에 존재하지 않는 문서 id: ${r}`)
  const key = String(d.data.title || '').trim().toLowerCase()
  if (titles.has(key)) warn(d.file, `제목이 ${rel(titles.get(key))} 와 같습니다 (중복 문서 여부 확인)`)
  else titles.set(key, d.file)
}

// 내부 링크 검사
const urls = new Set(files.map(toUrl))
function linkExists(from, target) {
  const clean = target.split('#')[0].split('?')[0]
  if (!clean) return true
  let abs
  if (clean.startsWith('/')) abs = clean
  else abs = path.posix.join(path.posix.dirname(toUrl(from).replace(/\/$/, '/index')), clean)
  abs = abs.replace(/\.(md|html)$/, '').replace(/\/index$/, '/')
  if (urls.has(abs) || urls.has(abs + '/') || urls.has(abs.replace(/\/$/, ''))) return true
  return fs.existsSync(path.join(DOCS, 'public', clean.startsWith('/') ? clean : abs))
}
const isExternal = (t) => /^(https?:|mailto:|tel:|#)/.test(t)

for (const d of docs) {
  // 코드 블록을 제외하고 Markdown 링크 수집
  const stripped = d.body.replace(/^(`{3,}|~{3,})[\s\S]*?^\1/gm, '').replace(/`[^`\n]+`/g, '')
  for (const m of stripped.matchAll(/!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    const t = m[1]
    if (isExternal(t)) continue
    if (!linkExists(d.file, t)) err(d.file, `깨진 내부 링크: ${t}`)
  }
  // 시각화 블록 검사
  for (const m of d.body.matchAll(/^```kh-([a-z]+)[^\n]*\n([\s\S]*?)^```/gm)) {
    const line = d.body.slice(0, m.index).split('\n').length
    const { data, errors: es } = parseViz(m[1], m[2])
    for (const e of es) err(d.file, `kh-${m[1]} 블록(본문 ${line}행): ${e}`)
    const links = JSON.stringify(data || {}).matchAll(/"link":"([^"]+)"/g)
    for (const l of links) if (!isExternal(l[1]) && !linkExists(d.file, l[1])) err(d.file, `kh-${m[1]} 블록 링크 깨짐: ${l[1]}`)
  }
}

for (const w of warnings) console.warn('경고  ' + w)
for (const e of errors) console.error('오류  ' + e)
console.log(`검증 완료: 문서 ${files.length}개, 오류 ${errors.length}개, 경고 ${warnings.length}개`)
process.exit(errors.length ? 1 : 0)
