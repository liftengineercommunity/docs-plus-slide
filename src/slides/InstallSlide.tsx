import { use, useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { InPreview } from './preview'

/** コマンドは docs+ 本体の README「インストール」と同じもの。本体で変わったら、ここも直す */
const platforms = [
  {
    name: 'Mac',
    target: 'Apple Silicon',
    where: 'ターミナルで実行',
    command: 'curl -fsSL https://raw.githubusercontent.com/liftengineercommunity/docs-plus/main/mac-install.sh | sh',
  },
  {
    name: 'Windows',
    target: 'x64',
    where: 'PowerShell で実行し、終わったら開き直す',
    command: "$installer = Join-Path $env:TEMP 'docs-plus-install.ps1'; curl.exe -fsSL https://raw.githubusercontent.com/liftengineercommunity/docs-plus/main/windows-install.ps1 -o $installer; if ($LASTEXITCODE -eq 0) { powershell.exe -NoProfile -ExecutionPolicy Bypass -File $installer }",
  },
]

/** 入れた後のコマンド。本体の documents/GETTING-STARTED.md と同じ順・同じ書き方にする */
const steps = [
  {
    title: '準備する',
    note: 'リポジトリごとに 1 回。できた設定と文書を main にマージすると、読めるようになる。',
    commands: [
      { label: '設定を作る', command: 'docs-plus init' },
    ],
  },
  {
    title: '使う',
    note: 'リポジトリの中で実行する。',
    commands: [
      { label: 'アプリで開く', command: 'docs-plus-app' },
      { label: '探す', command: 'docs-plus search デプロイ' },
      { label: '読む', command: 'docs-plus get ops/deploy.md' },
      { label: '状態を見る', command: 'docs-plus status' },
      { label: 'リンク切れなどを調べる', command: 'docs-plus audit' },
      { label: '手元の main を最新にする', command: 'docs-plus sync' },
    ],
  },
  {
    title: 'Claude Code とつなぐ',
    note: 'リポジトリの中で 1 回登録し、Claude Code を開き直す。',
    commands: [
      { label: 'Mac', command: 'claude mcp add docs-plus -- ~/.local/bin/docs-plus mcp' },
      { label: 'Windows', command: 'claude mcp add docs-plus -- "$env:LOCALAPPDATA\\Programs\\docs-plus\\docs-plus.exe" mcp' },
    ],
  },
]

/** マウスで押したものにフォーカスを残さない。残ると、次の Enter がスライド送りにならない */
const keepFocus = (event: MouseEvent) => event.preventDefault()

function CopyButton({ name, command }: { name: string; command: string }) {
  const [result, setResult] = useState<'copied' | 'failed'>()

  async function copy() {
    try {
      await navigator.clipboard.writeText(command)
      setResult('copied')
    } catch {
      setResult('failed')
    }
    setTimeout(() => setResult(undefined), 2000)
  }

  return (
    <>
      <button type="button" className="copy-button" aria-label={`${name} のコマンドをコピー`}
        onMouseDown={keepFocus} onClick={copy}>
        {result === 'copied' ? 'コピーしました' : result === 'failed' ? 'コピーできません' : 'コピー'}
      </button>
      <span className="visually-hidden" role="status">
        {result === 'copied' ? 'コピーしました' : result === 'failed' ? 'コピーできませんでした' : ''}
      </span>
    </>
  )
}

const scrollBehavior = () =>
  matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' as const : 'smooth' as const

export function InstallSlide() {
  const slide = useRef<HTMLDivElement>(null)
  const usage = useRef<HTMLElement>(null)
  const inPreview = use(InPreview)

  // ↑↓ でスクロールする。隠れている間は Activity が effect を外すので、ほかのスライドには効かない。
  // 発表者用の画面の縮小表示では付けない。↑↓ は台本のスクロールに使うため
  useEffect(() => {
    if (inPreview) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
      const direction = { ArrowDown: 1, ArrowUp: -1 }[event.key]
      if (!direction || !slide.current) return
      event.preventDefault()
      slide.current.scrollBy({ top: direction * slide.current.clientHeight * 0.4, behavior: scrollBehavior() })
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [inPreview])

  return (
    <div className="slide slide-install" ref={slide}>
      <div>
        <h2>インストールは、1 行。</h2>
        <div className="lead install-links">
          <a href="https://github.com/liftengineercommunity/docs-plus#インストール" target="_blank" rel="noreferrer"
            onMouseDown={keepFocus}>
            github.com/liftengineercommunity/docs-plus<span aria-hidden="true"> ↗</span>
            <span className="visually-hidden">（インストール手順を新しいタブで開く）</span>
          </a>
          <button type="button" className="copy-button" onMouseDown={keepFocus}
            onClick={() => usage.current?.scrollIntoView({ behavior: scrollBehavior() })}>
            入れた後のコマンド ↓
          </button>
        </div>
      </div>
      <div className="installs">
        {platforms.map(({ name, target, where, command }) => (
          <section key={name} className="install" aria-label={name}>
            <header>
              <h3>{name}<small>{target}</small></h3>
              <p>{where}</p>
              <CopyButton name={name} command={command} />
            </header>
            <pre><code>{command}</code></pre>
          </section>
        ))}
      </div>
      <section className="usage" ref={usage}>
        <h2>入れた後は、これだけ。</h2>
        {steps.map(({ title, note, commands }) => (
          <section key={title}>
            <h3>{title}</h3>
            <p>{note}</p>
            <ul>
              {commands.map(({ label, command }) => (
                <li key={command}>
                  <span>{label}</span>
                  <code>{command}</code>
                  <CopyButton name={label} command={command} />
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p>
          <a href="https://github.com/liftengineercommunity/docs-plus/blob/main/documents/GETTING-STARTED.md"
            target="_blank" rel="noreferrer" onMouseDown={keepFocus}>
            くわしい手順<span aria-hidden="true"> ↗</span>
            <span className="visually-hidden">（新しいタブで開く）</span>
          </a>
        </p>
      </section>
    </div>
  )
}
