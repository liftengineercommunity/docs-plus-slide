import type { ComponentProps } from 'react'
import Markdown from 'react-markdown'
import type { ExtraProps } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { findDocument } from './documents'
import type { DemoDocument } from './documents'
import { MermaidDiagram } from './MermaidDiagram'
import { StarButton } from './StarButton'

/** ```mermaid のコードブロックだけ図にする。描き直すたびに作り直されないよう、モジュールの直下に置く */
function Pre({ node, children }: ComponentProps<'pre'> & ExtraProps) {
  const code = node?.children[0]
  if (code?.type === 'element' && Array.isArray(code.properties.className)
    && code.properties.className.includes('language-mermaid')) {
    return <MermaidDiagram source={code.children.map((child) => (child.type === 'text' ? child.value : '')).join('')} />
  }
  return <pre>{children}</pre>
}

/** 文書からの相対リンクを、文書フォルダからのパスにする */
const resolvePath = (from: string, href: string) => new URL(href, `https://docs.invalid/${from}`).pathname.slice(1)

export function DocumentPane({ doc, starred, toggleStar, openDocument }: {
  doc: DemoDocument
  starred: boolean
  toggleStar: () => void
  openDocument: (path: string) => void
}) {
  return (
    <article>
      <header className="doc-header">
        <div className="doc-title">
          <h3>{doc.title}</h3>
          <StarButton title={doc.title} starred={starred} toggle={toggleStar} />
        </div>
        <p className="doc-meta">
          <span>{doc.path}</span>
          {doc.tags.map((tag) => <span key={tag} className="chip">{tag}</span>)}
          <span>更新 {doc.updated}</span>
        </p>
        <p className="doc-summary">{doc.summary}</p>
      </header>
      <div className="doc-body">
        <Markdown skipHtml remarkPlugins={[remarkGfm]} components={{
          pre: Pre,
          h2: ({ children }) => <h4>{children}</h4>,
          a: ({ href, children }) => {
            const target = href ? findDocument(resolvePath(doc.path, href)) : undefined
            return target
              ? <button type="button" className="doc-link" onClick={() => openDocument(target.path)}>{children}</button>
              : <>{children}</>
          },
        }}>{doc.body}</Markdown>
      </div>
    </article>
  )
}
