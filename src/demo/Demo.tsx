import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import { documents, findDocument } from './documents'
import { DocumentPane } from './DocumentPane'
import { findings } from './findings'
import type { Finding } from './findings'
import { loadMermaid } from './mermaid'
import { searchDocuments } from './search'
import { StarButton } from './StarButton'
import './demo.css'

/** 前回の audit の結果。カードを判断しても、もう一度 audit を走らせるまでは変わらない */
const auditIssues = findings.filter(({ route }) => route === 'audit').length

type Decision = '取り込む' | '見送る'

const newest = documents.toSorted((a, b) => b.updated.localeCompare(a.updated))

export function Demo() {
  const [query, setQuery] = useState('')
  const [view, setView] = useState<'list' | 'review'>('list')
  const [selected, setSelected] = useState(newest[0].path)
  const [stars, setStars] = useState<ReadonlySet<string>>(() => new Set(['ops/release.md']))
  const [decisions, setDecisions] = useState<{ finding: Finding; decision: Decision }[]>([])
  const docPane = useRef<HTMLElement>(null)
  const listHeading = useRef<HTMLParagraphElement>(null)

  const hits = useMemo(() => searchDocuments(newest, query), [query])
  const open = findings.filter(({ id }) => !decisions.some(({ finding }) => finding.id === id))
  const latest = decisions.at(-1)
  const doc = findDocument(selected)

  // 図のある文書を開いてから待たせないよう、先に読み込んでおく
  useEffect(() => {
    loadMermaid().catch(() => undefined)
  }, [])

  useEffect(() => {
    docPane.current?.scrollTo(0, 0)
  }, [selected])

  function toggleStar(path: string) {
    setStars((previous) => {
      const next = new Set(previous)
      if (!next.delete(path)) next.add(path)
      return next
    })
  }

  function decide(finding: Finding, decision: Decision) {
    setDecisions((previous) => [...previous, { finding, decision }])
    // 押したボタンはカードごと消えるので、フォーカスを一覧の先頭に移す
    listHeading.current?.focus()
  }

  return (
    <section className="demo" aria-label="docs+ の画面のデモ">
      <header className="demo-header">
        <p className="demo-brand"><strong>docs+</strong> shop-api</p>
        <p className="demo-status">
          <span>公開ブランチ main</span>
          <span>文書 {documents.length} 件</span>
          <span className={open.length > 0 ? 'is-stale' : undefined}>確認が要る文書 {open.length} 件</span>
          <span className={auditIssues > 0 ? 'is-issue' : undefined}>最終 audit 12/20 09:30：問題 {auditIssues} 件</span>
        </p>
      </header>

      <div className="demo-toolbar">
        <input type="search" aria-label="検索語・タグ" placeholder="検索語・タグ（例 [api] 決済）"
          autoComplete="off" spellCheck={false} value={query}
          onChange={(event) => {
            setQuery(event.currentTarget.value)
            setView('list')
          }}
          onKeyDown={(event) => {
            // Esc か Enter で検索欄を抜けると、矢印キーがスライドの操作に戻る
            if (event.nativeEvent.isComposing) return
            if (event.key === 'Escape' || event.key === 'Enter') {
              event.preventDefault()
              event.currentTarget.blur()
            }
          }} />
        <div className="demo-views" role="group" aria-label="一覧の切り替え">
          <button type="button" aria-pressed={view === 'list'} onClick={() => setView('list')}>
            {query.trim() ? '検索結果' : '文書の一覧'}
          </button>
          <button type="button" aria-pressed={view === 'review'} onClick={() => setView('review')}>
            確認が要る文書{open.length > 0 && <span className="demo-count">{open.length}</span>}
          </button>
        </div>
      </div>

      <div className="demo-panes">
        <section className="demo-pane demo-results" aria-label="一覧">
          <p className="result-count" data-decided={(view === 'review' && latest) ? '' : undefined} role="status" tabIndex={-1} ref={listHeading}>
            {view === 'list' ? `${hits.length} 件` : latest
              ? `『${latest.finding.proposal}』を${latest.decision === '取り込む' ? '修正案として PR に出しました。マージされるまで本文は変わりません' : '見送りました'}`
              : `指摘 ${open.length} 件`}
          </p>
          {view === 'list' ? (
            <ul className="result-list">
              {hits.map(({ doc: item, excerpt }) => (
                <li key={item.path} className="result-row" data-selected={item.path === selected || undefined}>
                  <button type="button" className="result-item" aria-current={item.path === selected || undefined}
                    onClick={() => setSelected(item.path)}>
                    <span className="result-title">{item.title}</span>
                    <span className="result-line">
                      {excerpt
                        ? excerpt.map(({ text, hit }, at) => hit
                          ? <mark key={at}>{text}</mark>
                          : <Fragment key={at}>{text}</Fragment>)
                        : item.summary}
                    </span>
                    <span className="doc-meta">
                      {item.tags.map((tag) => <span key={tag} className="chip">{tag}</span>)}
                      <span>{item.updated}</span>
                    </span>
                  </button>
                  <StarButton title={item.title} starred={stars.has(item.path)} toggle={() => toggleStar(item.path)} />
                </li>
              ))}
              {hits.length === 0 && <li className="demo-empty">一致する文書がありません。検索語を短くしてみてください。</li>}
            </ul>
          ) : (
            <ul className="finding-list">
              {open.map((finding) => (
                <li key={finding.id} className="finding">
                  <p className="finding-kind">
                    <span className="badge" data-kind={finding.kind}>{finding.kind}</span>
                    {finding.route}で検出
                  </p>
                  <h3>{finding.title}</h3>
                  <p>{finding.detail}</p>
                  <div className="finding-docs">
                    {finding.paths.map((path) => (
                      <button key={path} type="button" aria-current={path === selected || undefined}
                        onClick={() => setSelected(path)}>{path}</button>
                    ))}
                  </div>
                  <p className="finding-proposal">修正案：{finding.proposal}</p>
                  <div className="finding-actions">
                    <button type="button" className="is-primary" onClick={() => decide(finding, '取り込む')}>取り込む</button>
                    <button type="button" onClick={() => decide(finding, '見送る')}>見送る</button>
                  </div>
                </li>
              ))}
              {open.length === 0 && <li className="demo-empty">確認が要る文書はありません。</li>}
            </ul>
          )}
          {view === 'review' && decisions.length > 0 && (
            <button type="button" className="demo-reset" onClick={() => setDecisions([])}>指摘を最初の状態に戻す</button>
          )}
        </section>
        <section className="demo-pane demo-doc" aria-label="文書" ref={docPane}>
          {doc && <DocumentPane key={doc.path} doc={doc} starred={stars.has(doc.path)}
            toggleStar={() => toggleStar(doc.path)} openDocument={setSelected} />}
        </section>
      </div>
    </section>
  )
}
