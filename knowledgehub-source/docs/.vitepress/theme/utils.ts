// 공용 유틸: 안전한 인라인 서식, base64 디코딩, 아이콘 매핑
import {
  Network, Code2, Brain, BookOpen, Database, Workflow, Layers, Search, ShieldCheck, Users, GitBranch,
  Boxes, FileText, Lightbulb, Target, CircleCheck, TriangleAlert, Compass, Puzzle, Cpu, Server, ListTree,
  Scale, Bot, Factory, Wrench, Bell, Share2, Clock, Sparkles, BookMarked, FolderTree, MessagesSquare,
  ClipboardCheck, Table, Settings, Zap, Link, Tag,
} from 'lucide-vue-next'
import type { Component } from 'vue'

/** scripts/lib/kh.mjs 의 ICON_NAMES, guide/components.md 목록과 동일하게 유지한다. */
export const ICONS: Record<string, Component> = {
  network: Network, code: Code2, brain: Brain, book: BookOpen, database: Database, workflow: Workflow,
  layers: Layers, search: Search, shield: ShieldCheck, users: Users, 'git-branch': GitBranch, boxes: Boxes,
  file: FileText, lightbulb: Lightbulb, target: Target, check: CircleCheck, alert: TriangleAlert,
  compass: Compass, puzzle: Puzzle, cpu: Cpu, server: Server, tree: ListTree, scale: Scale, bot: Bot,
  factory: Factory, wrench: Wrench, bell: Bell, share: Share2, clock: Clock, sparkles: Sparkles,
  bookmark: BookMarked, folder: FolderTree, chat: MessagesSquare, clipboard: ClipboardCheck,
  table: Table, settings: Settings, zap: Zap, link: Link, tag: Tag,
}

export function decodePayload<T = unknown>(s: string): T | null {
  if (!s) return null
  try {
    const bin = atob(s)
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0))
    return JSON.parse(new TextDecoder().decode(bytes)) as T
  } catch {
    return null
  }
}

export function decodeText(s: string): string {
  try {
    return new TextDecoder().decode(Uint8Array.from(atob(s), (c) => c.charCodeAt(0)))
  } catch {
    return ''
  }
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

/** HTML 을 먼저 이스케이프한 뒤 **굵게**, `코드`, 줄바꿈만 허용한다. */
export function inline(s?: string): string {
  if (!s) return ''
  return esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>')
}

export const TONES = ['blue', 'green', 'amber', 'purple', 'red', 'neutral'] as const
export const toneClass = (t?: string) => `kh-tone-${t || 'neutral'}`

export { fmtDate } from './date'
