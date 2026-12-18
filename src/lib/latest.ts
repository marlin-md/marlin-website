// 构建时从更新日志取最新版本号与日期（只在 .astro 里用，避免把整份日志打进前端脚本）
import changelog from '../content/changelog.md?raw'

export interface Release {
  version: string
  date: string
  summary: string
}

function parseLatest(text: string): Release {
  // 标题下的一句摘要可以没有（如 2.6.2 直接是「### 修正」），没有时摘要为空，不能跳过这一版
  const m = text.match(/^## (\d+\.\d+\.\d+) — (\d{4}-\d{2}-\d{2})[^\S\n]*\n+(?:([^\n#][^\n]*))?/m)
  if (!m) throw new Error('changelog.md 里找不到「## x.y.z — YYYY-MM-DD」格式的版本标题')
  // 摘要按纯文本显示：Markdown 链接只留文字，去掉行内代码的反引号
  const summary = (m[3] ?? '').trim().replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/`([^`]+)`/g, '$1')
  return { version: m[1], date: m[2], summary }
}

export const latest = parseLatest(changelog)
