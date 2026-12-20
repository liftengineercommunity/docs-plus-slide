import { useEffect, useRef } from 'react'
import type { MouseEvent } from 'react'
import { slides, talkSeconds } from '../slides'
import { isTyping } from '../useDeck'
import { SlidePreview } from './SlidePreview'
import { useTimer } from './useTimer'
import './presenter.css'

/** マウスで押したボタンにフォーカスを残さない。残ると、次の Enter が「次へ」ではなくそのボタンに届く */
const keepFocus = (event: MouseEvent) => event.preventDefault()

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

/** 各スライドを話し始める予定の時刻（秒）。最後に全体の長さが入る */
const plannedStarts = slides.reduce<number[]>((starts, { seconds }) => [...starts, starts.at(-1)! + seconds], [0])

/** 台本の【】は操作の合図。話す言葉と見分けられるよう、別の見た目にする */
function Note({ text }: { text: string }) {
  return (
    <p>
      {text.split(/(【[^】]*】)/).filter(Boolean).map((part, at) => part.startsWith('【')
        ? <span key={at} className="presenter-cue">{part.slice(1, -1)}</span>
        : part)}
    </p>
  )
}

interface Props {
  index: number
  go: (next: number) => void
}

export function PresenterView({ index, go }: Props) {
  const { elapsedMs, running, toggle, reset } = useTimer()
  const notes = useRef<HTMLElement>(null)
  const slide = slides[index]
  const next = slides[index + 1]

  const remainingMs = talkSeconds * 1000 - elapsedMs
  const over = remainingMs < 0
  // 残りは切り上げて 5:00 から始め、超過は切り捨てて +0:00 から数える
  const shownSeconds = over ? Math.floor(-remainingMs / 1000) : Math.ceil(remainingMs / 1000)
  const level = over || shownSeconds <= 30 ? 'danger' : shownSeconds <= 60 ? 'warn' : 'normal'

  const elapsed = elapsedMs / 1000
  const start = plannedStarts[index]
  const end = plannedStarts[index + 1]
  const pace = elapsedMs === 0
    ? 'S キーで開始'
    : elapsed > end + 1
      ? `予定より ${Math.round(elapsed - end)} 秒遅れ`
      : elapsed < start - 1
        ? `予定より ${Math.round(start - elapsed)} 秒早い`
        : '予定どおり'
  const paceLevel = elapsed > end + 1 ? 'late' : 'ok'

  // ページが変わったら、台本は頭から
  useEffect(() => {
    notes.current?.scrollTo(0, 0)
  }, [index])

  // S で開始と一時停止。R のリセットは、止めているときだけ効く。話している途中で押し間違えても消えないように。
  // ↑↓ は長い台本のスクロール
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing || event.repeat) return
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
      if (isTyping(event.target)) return
      const key = event.key.toLowerCase()
      if (key === 's') {
        event.preventDefault()
        toggle()
      } else if (key === 'r' && !running) {
        event.preventDefault()
        reset()
      } else if (key === 'arrowdown' || key === 'arrowup') {
        event.preventDefault()
        const box = notes.current
        box?.scrollBy({ top: (key === 'arrowdown' ? 1 : -1) * box.clientHeight * 0.5 })
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [reset, running, toggle])

  return (
    <div className="presenter">
      <header className="presenter-top">
        <div className="presenter-timer" data-level={level}>
          <p className="presenter-time" role="timer" aria-label={over ? `${clock(shownSeconds)} 超過` : `残り ${clock(shownSeconds)}`}>
            {over && '+'}{clock(shownSeconds)}
          </p>
          <p className="presenter-time-label">
            {over ? '超過' : running ? '残り' : elapsedMs === 0 ? `持ち時間 ${clock(talkSeconds)}` : '一時停止中'}
          </p>
        </div>
        <div className="presenter-controls">
          <button type="button" className="presenter-button is-primary" onMouseDown={keepFocus} onClick={toggle}>
            {running ? '一時停止' : elapsedMs === 0 ? '開始' : '再開'}<kbd>S</kbd>
          </button>
          <button type="button" className="presenter-button" onMouseDown={keepFocus} onClick={reset}
            disabled={running || elapsedMs === 0}>
            リセット<kbd>R</kbd>
          </button>
        </div>
        <div className="presenter-pace">
          <p className="presenter-pace-main" data-level={paceLevel} role="status">{pace}</p>
          <p>このスライドの目安 {slide.seconds} 秒（{clock(start)}〜{clock(end)}）</p>
        </div>
      </header>

      <div className="presenter-progress" aria-hidden="true">
        {slides.map(({ title, seconds }, at) => (
          <span key={title} className="presenter-segment" style={{ flexGrow: seconds }}
            data-state={at < index ? 'done' : at === index ? 'current' : undefined} />
        ))}
        <span className="presenter-progress-now" style={{ left: `${Math.min(elapsed / talkSeconds, 1) * 100}%` }} />
      </div>

      <main className="presenter-main">
        <section className="presenter-notes" aria-label="台本" ref={notes}>
          <p className="presenter-label">{index + 1} / {slides.length}</p>
          <h1>{slide.title}</h1>
          {slide.notes.map((text) => <Note key={text} text={text} />)}
        </section>
        <aside className="presenter-previews" aria-label="スライド">
          <section>
            <p className="presenter-label">今のスライド</p>
            <div className="preview-slot"><SlidePreview index={index} /></div>
          </section>
          <section>
            {next ? (
              <>
                <p className="presenter-label">次：{next.title}（目安 {next.seconds} 秒）</p>
                <div className="preview-slot"><SlidePreview index={index + 1} /></div>
              </>
            ) : <p className="presenter-label">次：なし（最後のスライド）</p>}
          </section>
        </aside>
      </main>

      <footer className="presenter-footer">
        <p>← → でページ送り（聴衆用の画面も動きます）、↑ ↓ で台本のスクロール</p>
        <button type="button" className="page-button" aria-label="前のスライド" disabled={index === 0}
          onMouseDown={keepFocus} onClick={() => go(index - 1)}>←</button>
        <button type="button" className="page-button" aria-label="次のスライド" disabled={!next}
          onMouseDown={keepFocus} onClick={() => go(index + 1)}>→</button>
      </footer>
    </div>
  )
}
