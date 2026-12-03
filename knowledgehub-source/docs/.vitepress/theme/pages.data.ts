// 모든 문서의 메타데이터를 빌드 시점에 수집한다 (홈, 최근 변경, 관련 문서, 카테고리 목록에서 사용).
import { createContentLoader } from 'vitepress'
import { fmtDate } from './date'

export interface PageMeta {
  id: string
  url: string
  title: string
  category: string
  summary: string
  tags: string[]
  updated: string
  related: string[]
  icon?: string
  order?: number
  isIndex: boolean
}

declare const data: PageMeta[]
export { data }

export default createContentLoader('**/*.md', {
  transform(raw): PageMeta[] {
    return raw
      .filter((p) => p.frontmatter.id && p.frontmatter.status !== 'draft')
      .map((p) => ({
        id: p.frontmatter.id,
        url: p.url,
        title: p.frontmatter.title,
        category: p.frontmatter.category,
        summary: p.frontmatter.summary ?? '',
        tags: p.frontmatter.tags ?? [],
        updated: fmtDate(p.frontmatter.updated),
        related: p.frontmatter.related ?? [],
        icon: p.frontmatter.icon,
        order: p.frontmatter.order,
        isIndex: /\/$/.test(p.url),
      }))
  },
})
