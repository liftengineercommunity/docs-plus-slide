import { useState } from 'react'
import type { MouseEvent } from 'react'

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

export function InstallSlide() {
  return (
    <div className="slide slide-install">
      <div>
        <h2>インストールは、1 行。</h2>
        <p className="lead">
          <a href="https://github.com/liftengineercommunity/docs-plus#インストール" target="_blank" rel="noreferrer"
            onMouseDown={keepFocus}>
            github.com/liftengineercommunity/docs-plus<span aria-hidden="true"> ↗</span>
            <span className="visually-hidden">（インストール手順を新しいタブで開く）</span>
          </a>
        </p>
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
    </div>
  )
}
