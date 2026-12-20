import { Activity, useEffect } from 'react'
import type { MouseEvent } from 'react'
import { PresenterView } from './presenter/PresenterView'
import { slides } from './slides'
import { isTyping, useDeck } from './useDeck'
import './App.css'

/** ?presenter が付いていれば発表者用の画面。聴衆用の画面で P を押すと、別ウィンドウで開く */
const isPresenter = new URLSearchParams(location.search).has('presenter')

/** マウスで押したボタンにフォーカスを残さない。残ると、次の Enter が「次へ」ではなくそのボタンに届く */
const keepFocus = (event: MouseEvent) => event.preventDefault()

export default function App() {
  const { index, go } = useDeck(slides.length)
  const page = index + 1

  useEffect(() => {
    const title = index === 0 ? 'docs+' : `${slides[index].title} | docs+`
    document.title = isPresenter ? `発表者用 | ${title}` : title
  }, [index])

  useEffect(() => {
    if (isPresenter) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing || event.repeat) return
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
      if (isTyping(event.target) || event.key.toLowerCase() !== 'p') return
      event.preventDefault()
      // 同じ名前のウィンドウがあれば、新しく開かずにそれを前に出す
      window.open(`${location.pathname}?presenter`, 'docs-plus-presenter', 'popup,width=1200,height=760')
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  if (isPresenter) return <PresenterView index={index} go={go} />

  return (
    <div className="deck">
      <main className="stage">
        {/* 隠れたスライドも状態を保つ。デモを触ったあと前後に動いても、続きから見せられる */}
        {slides.map(({ title, Content }, at) => (
          <Activity key={title} mode={at === index ? 'visible' : 'hidden'}>
            <Content />
          </Activity>
        ))}
      </main>
      <footer className="deck-footer">
        <button type="button" className="page-button" aria-label="前のスライド" disabled={index === 0}
          onMouseDown={keepFocus} onClick={() => go(index - 1)}>←</button>
        <p className="visually-hidden" role="status">{slides[index].title}、{page} / {slides.length}</p>
        <button type="button" className="page-button" aria-label="次のスライド" disabled={page === slides.length}
          onMouseDown={keepFocus} onClick={() => go(index + 1)}>→</button>
      </footer>
    </div>
  )
}
