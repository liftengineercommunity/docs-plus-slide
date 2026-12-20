import { useCallback, useEffect, useEffectEvent, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

/** URL は /3 のように 1 始まりのページ番号。読めない・範囲外なら表紙にする */
function pageFromUrl(count: number) {
  const page = Number(location.pathname.slice(1))
  return Number.isInteger(page) && page >= 1 && page <= count ? page - 1 : 0
}

/** 文字を打つ欄では、矢印も Enter もその欄のもの */
export const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement && target.closest('input, textarea, select, [contenteditable]') !== null

/** ボタンやリンクの上の Enter は、それを押す操作 */
const isPressable = (target: EventTarget | null) =>
  target instanceof HTMLElement && target.closest('button, a, summary') !== null

/**
 * 聴衆用の画面と発表者用の画面で、ページを伝え合う。同じブラウザの別ウィンドウ同士なので、サーバーは要らない。
 * 開いたばかりの画面は hello を送り、受けた側が今のページを返す
 */
type DeckMessage = { type: 'go'; index: number } | { type: 'hello' }
const channelName = 'docs-plus-deck'

export function useDeck(count: number) {
  const [index, setIndex] = useState(() => pageFromUrl(count))
  const channel = useRef<BroadcastChannel>(undefined)

  /** ページを切り替える。動きを付けるのは、スライドを映している画面だけで意味がある */
  const show = useCallback((next: number) => {
    const update = () => flushSync(() => setIndex(next))
    // types を知らないブラウザでは、動きを付けずに切り替える
    if ('startViewTransition' in document && 'ViewTransition' in window && 'types' in ViewTransition.prototype) {
      const transition = document.startViewTransition({ update, types: [next > index ? 'forward' : 'backward'] })
      // 続けてキーを押すと前の動きは打ち切られる。異常ではない
      transition.ready.catch(() => undefined)
    } else {
      update()
    }
  }, [index])

  /** この画面での操作。もう一方の画面にも伝える */
  const go = useCallback((next: number) => {
    if (next < 0 || next >= count || next === index) return
    show(next)
    channel.current?.postMessage({ type: 'go', index: next } satisfies DeckMessage)
  }, [count, index, show])

  const onMessage = useEffectEvent(({ data }: MessageEvent<DeckMessage>) => {
    if (data.type === 'hello') {
      channel.current?.postMessage({ type: 'go', index } satisfies DeckMessage)
    } else if (data.type === 'go' && Number.isInteger(data.index) && data.index >= 0 && data.index < count
      && data.index !== index) {
      show(data.index)
    }
  })

  useEffect(() => {
    if (!('BroadcastChannel' in window)) return
    const opened = new BroadcastChannel(channelName)
    channel.current = opened
    opened.addEventListener('message', onMessage)
    opened.postMessage({ type: 'hello' } satisfies DeckMessage)
    return () => {
      opened.close()
      channel.current = undefined
    }
  }, [])

  // ?presenter のような問い合わせは残す。発表者用の画面を開き直しても、発表者用のままにするため
  useEffect(() => {
    history.replaceState(null, '', (index === 0 ? '/' : `/${index + 1}`) + location.search)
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
