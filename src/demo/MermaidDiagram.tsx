import { useEffect, useId, useState } from 'react'
import { loadMermaid } from './mermaid'

type Rendered = { status: 'loading' } | { status: 'done'; svg: string } | { status: 'error' }

export function MermaidDiagram({ source }: { source: string }) {
  const id = 'mermaid-' + useId().replace(/[^\w-]/g, '')
  const [rendered, setRendered] = useState<Rendered>({ status: 'loading' })

  useEffect(() => {
    let current = true
    loadMermaid()
      .then((mermaid) => mermaid.render(id, source))
      .then(({ svg }) => { if (current) setRendered({ status: 'done', svg }) })
      .catch(() => { if (current) setRendered({ status: 'error' }) })
    return () => { current = false }
  }, [id, source])

  if (rendered.status === 'error') {
    return (
      <figure className="diagram">
        <p role="alert">図を描けませんでした</p>
        <pre><code>{source}</code></pre>
      </figure>
    )
  }
  return rendered.status === 'done'
    // svg は、同梱した文書から Mermaid（securityLevel: strict）が作ったもの
    ? <figure className="diagram" dangerouslySetInnerHTML={{ __html: rendered.svg }} />
    : <figure className="diagram" aria-busy="true">図を描いています…</figure>
}
