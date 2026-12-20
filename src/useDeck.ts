import { useCallback, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'

/** URL は /3 のように 1 始まりのページ番号。読めない・範囲外なら表紙にする */
function pageFromUrl(count: number) {
  const page = Number(location.pathname.slice(1))
  return Number.isInteger(page) && page >= 1 && page <= count ? page - 1 : 0
}

/** 文字を打つ欄では、矢印も Enter もその欄のもの */
const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement && target.closest('input, textarea, select, [contenteditable]') !== null

/** ボタンやリンクの上の Enter は、それを押す操作 */
const isPressable = (target: EventTarget | null) =>
  target instanceof HTMLElement && target.closest('button, a, summary') !== null

export function useDeck(count: number) {
  const [index, setIndex] = useState(() => pageFromUrl(count))

  const go = useCallback((next: number) => {
    if (next < 0 || next >= count || next === index) return
    const update = () => flushSync(() => setIndex(next))
    // types を知らないブラウザでは、動きを付けずに切り替える
    if ('startViewTransition' in document && 'ViewTransition' in window && 'types' in ViewTransition.prototype) {
      const transition = document.startViewTransition({ update, types: [next > index ? 'forward' : 'backward'] })
      // 続けてキーを押すと前の動きは打ち切られる。異常ではない
      transition.ready.catch(() => undefined)
    } else {
      update()
    }
  }, [count, index])

  useEffect(() => {
    history.replaceState(null, '', index === 0 ? '/' : `/${index + 1}`)
  }, [index])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing || event.repeat) return
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
      if (isTyping(event.target)) return
      if (event.key === 'ArrowRight' || (event.key === 'Enter' && !isPressable(event.target))) {
        event.preventDefault()
        go(index + 1)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        go(index - 1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [go, index])

  return { index, go }
}
