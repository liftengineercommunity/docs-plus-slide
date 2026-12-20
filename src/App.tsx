import { Activity, useEffect } from 'react'
import type { MouseEvent } from 'react'
import { slides } from './slides'
import { useDeck } from './useDeck'
import './App.css'

/** マウスで押したボタンにフォーカスを残さない。残ると、次の Enter が「次へ」ではなくそのボタンに届く */
const keepFocus = (event: MouseEvent) => event.preventDefault()

export default function App() {
  const { index, go } = useDeck(slides.length)
  const page = index + 1

  useEffect(() => {
    document.title = index === 0 ? 'docs+' : `${slides[index].title} | docs+`
  }, [index])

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
