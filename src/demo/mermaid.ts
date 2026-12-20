import type { Mermaid } from 'mermaid'

let loading: Promise<Mermaid> | undefined

/** Mermaid は大きいので、表紙の表示を待たせないよう別に読み込む。失敗したら次の機会に読み直す */
export function loadMermaid(): Promise<Mermaid> {
  loading ??= import('mermaid').then(
    ({ default: mermaid }) => {
      const style = getComputedStyle(document.documentElement)
      const token = (name: string) => style.getPropertyValue(`--diagram-${name}`).trim()
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'strict',
        suppressErrorRendering: true,
        theme: 'base',
        fontFamily: style.fontFamily,
        themeVariables: {
          darkMode: true,
          fontSize: '16px',
          background: token('surface'),
          textColor: token('text'),
          lineColor: token('line'),
          primaryColor: token('node'),
          primaryBorderColor: token('border'),
          primaryTextColor: token('text'),
          actorBkg: token('node'),
          actorBorder: token('border'),
          actorTextColor: token('text'),
          actorLineColor: token('line'),
          signalColor: token('line'),
          signalTextColor: token('text'),
        },
        sequence: { useMaxWidth: true, mirrorActors: false, actorMargin: 60, messageFontSize: 16, actorFontSize: 16 },
      })
      return mermaid
    },
    (error: unknown) => {
      loading = undefined
      throw error
    },
  )
  return loading
}
