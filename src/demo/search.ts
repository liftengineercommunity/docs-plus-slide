import type { DemoDocument } from './documents'

export interface Piece {
  text: string
  hit: boolean
}

export interface SearchHit {
  doc: DemoDocument
  /** 一致した語に印を付けた抜粋。検索語が空・タグだけのときは undefined */
  excerpt?: Piece[]
}

const normalize = (text: string) => text.normalize('NFKC').toLowerCase()

/** 検索する本文。Markdown の記号と図のコードは、抜粋に出ると読みにくいので落とす */
const plainBody = (doc: DemoDocument) => doc.body
  .replace(/```[\s\S]*?```/g, ' ')
  .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
  .replace(/^\s*[-|:\s]+$/gm, ' ')
  .replace(/[#*`|]|\[[ x]\]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim()

function countHits(text: string, word: string) {
  return normalize(text).split(word).length - 1
}

function excerptOf(doc: DemoDocument, words: string[]): Piece[] {
  const sources = [doc.summary, plainBody(doc)].map((text) => text.normalize('NFKC'))
  const source = sources.find((text) => words.some((word) => normalize(text).includes(word))) ?? sources[0]
  const lower = source.toLowerCase()
  const first = Math.min(...words.map((word) => lower.indexOf(word)).filter((at) => at >= 0), source.length)
  const start = first === source.length ? 0 : Math.max(0, first - 12)
  const text = (start > 0 ? '…' : '') + source.slice(start, start + 120)

  const pieces: Piece[] = []
  let rest = text
  while (rest) {
    const lowerRest = rest.toLowerCase()
    const [at, length] = words
      .map((word) => [lowerRest.indexOf(word), word.length] as const)
      .filter(([found]) => found >= 0)
      .sort((a, b) => a[0] - b[0] || b[1] - a[1])[0] ?? [rest.length, 0]
    if (at > 0) pieces.push({ text: rest.slice(0, at), hit: false })
    if (length > 0) pieces.push({ text: rest.slice(at, at + length), hit: true })
    rest = rest.slice(at + length)
  }
  return pieces
}

/**
 * docs+ の検索（SPEC 5.2）を小さく再現する。NFKC と大小をそろえた部分一致、複数語は AND、
 * [タグ] はタグでの絞り込み、重みはタイトル 8・タグ 4・要約 2・本文 1。更新日と行動の記録による加点は省く
 */
export function searchDocuments(documents: DemoDocument[], query: string): SearchHit[] {
  const tags: string[] = []
  const words = normalize(query)
    .replace(/\[([^\]]+)\]/g, (_, tag: string) => {
      tags.push(tag.trim())
      return ' '
    })
    .split(/\s+/)
    .filter(Boolean)

  return documents
    .filter((doc) => tags.every((tag) => doc.tags.some((own) => normalize(own) === tag)))
    .flatMap((doc) => {
      const body = plainBody(doc)
      const scores = words.map((word) =>
        8 * countHits(doc.title, word)
        + 4 * countHits(doc.tags.join(' '), word)
        + 2 * countHits(doc.summary, word)
        + countHits(body, word))
      if (scores.some((score) => score === 0)) return []
      return [{ doc, score: scores.reduce((sum, score) => sum + score, 0) }]
    })
    .sort((a, b) => b.score - a.score || b.doc.updated.localeCompare(a.doc.updated))
    .map(({ doc }) => ({ doc, excerpt: words.length > 0 ? excerptOf(doc, words) : undefined }))
}
