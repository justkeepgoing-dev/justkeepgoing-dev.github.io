import { defineConfig, type DefaultTheme } from 'vitepress'
import { loadSite } from '../../scripts/lib/kh.mjs'
import { khMarkdown } from './khMarkdown'

// docs/<카테고리>/index.md 가 있는 폴더를 카테고리로 보고 사이드바·내비게이션을 자동 생성한다.
const site = loadSite()

const sidebar: DefaultTheme.SidebarMulti = {}
for (const c of site.categories) {
  sidebar[`/${c.slug}/`] = [
    {
      text: c.index.fm.title,
      link: c.index.url,
      items: c.items.map((p) => ({ text: p.fm.title, link: p.url })),
    },
  ]
}

// 한글 부분 일치 검색 보조: 검색 색인용 HTML에만 한글 어절의 접미 부분열(2글자 이상)을 덧붙인다.
// 예) "지식그래프는" → "식그래프는 그래프는 래프는 프는" 도 색인되어 "그래프"로 검색 가능.
// (클라이언트로 함수를 보내면 eval 이 필요해 CSP 와 충돌하므로, 빌드 전용 _render 에서만 처리한다.)
function hangulSuffixes(text: string): string {
  const out = new Set<string>()
  for (const w of text.match(/[\uac00-\ud7a3A-Za-z0-9]+/g) ?? []) {
    if (!/[\uac00-\ud7a3]/.test(w) || w.length <= 2) continue
    for (let i = 1; i <= w.length - 2; i++) out.add(w.slice(i))
  }
  return [...out].join(' ')
}
function searchRender(html: string, fm: Record<string, any>): string {
  const extra = [...(fm.aliases ?? []), ...(fm.tags ?? [])].join(' ')
  const parts = html.split(/(?=<h[1-6][^>]*\sid=)/)
  const out = parts.map((chunk) => {
    const text = chunk.replace(/<[^>]+>/g, ' ')
    const sfx = hangulSuffixes(text)
    return sfx ? `${chunk}<p>${sfx}</p>` : chunk
  })
  if (extra) {
    const i = out.findIndex((c) => /^<h1/.test(c))
    out[i >= 0 ? i : 0] += `<p>${extra} ${hangulSuffixes(extra)}</p>`
  }
  return out.join('')
}

const base = '/knowledge-hub/'

export default defineConfig({
  base,
  lang: 'ko-KR',
  title: 'KnowledgeHub',
  description: '개인 학습 지식 저장소',
  cleanUrls: true,
  lastUpdated: false,
  srcExclude: ['**/README.md'],
  head: [
    ['meta', { name: 'robots', content: 'noindex, nofollow' }],
    ['meta', { name: 'theme-color', content: '#ffffff' }],
    ['link', { rel: 'icon', href: base + 'favicon.svg', type: 'image/svg+xml' }],
  ],
  markdown: {
    config: (md) => khMarkdown(md as any),
    theme: { light: 'github-light', dark: 'github-dark' },
  },
  vite: {
    build: { chunkSizeWarningLimit: 4000 },
  },
  themeConfig: {
    logo: { src: '/favicon.svg', alt: '' },
    nav: [
      { text: '홈', link: '/' },
      ...site.categories.map((c) => ({ text: c.index.fm.title, link: c.index.url, activeMatch: `^/${c.slug}/` })),
      { text: '최근 변경', link: '/recent' },
    ],
    sidebar,
    outline: { level: [2, 3], label: '이 문서의 목차' },
    docFooter: { prev: '이전 문서', next: '다음 문서' },
    darkModeSwitchLabel: '테마',
    lightModeSwitchTitle: '라이트 모드로 전환',
    darkModeSwitchTitle: '다크 모드로 전환',
    sidebarMenuLabel: '메뉴',
    returnToTopLabel: '맨 위로',
    langMenuLabel: '언어',
    notFound: { title: '문서를 찾을 수 없습니다', quote: '주소가 바뀌었거나 아직 작성되지 않은 문서입니다.', linkText: '홈으로' },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '검색', buttonAriaLabel: '검색' },
          modal: {
            displayDetails: '상세 보기',
            resetButtonTitle: '검색어 지우기',
            backButtonTitle: '닫기',
            noResultsText: '검색 결과가 없습니다',
            footer: { selectText: '선택', navigateText: '이동', closeText: '닫기' },
          },
        },
        miniSearch: {
          searchOptions: { combineWith: 'AND' },
        },
        async _render(src, env, md) {
          const html = md.render(src, env)
          if (env.frontmatter?.search === false) return ''
          return searchRender(html, env.frontmatter ?? {})
        },
      },
    },
  },
})
