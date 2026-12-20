import { useEffect, useState } from 'react'

/**
 * 止めたり再開したりできるストップウォッチ。経過は「止めるまでに貯めた分」と「今回動かし始めてからの分」の和で出す。
 * 刻みごとに 1 秒足すやり方だと、タブが裏に回って刻みが遅れたときにずれるため
 */
export function useTimer() {
  const [stored, setStored] = useState(0)
  const [startedAt, setStartedAt] = useState<number>()
  const [now, setNow] = useState(0)
  const running = startedAt !== undefined

  useEffect(() => {
    if (startedAt === undefined) return
    const id = setInterval(() => setNow(Date.now()), 200)
    return () => clearInterval(id)
  }, [startedAt])

  const elapsedMs = stored + (startedAt === undefined ? 0 : Math.max(0, now - startedAt))

  function toggle() {
    const at = Date.now()
    if (startedAt === undefined) {
      setStartedAt(at)
    } else {
      setStored(stored + Math.max(0, at - startedAt))
      setStartedAt(undefined)
    }
    setNow(at)
  }

  function reset() {
    setStored(0)
    setStartedAt(undefined)
  }

  return { elapsedMs, running, toggle, reset }
}
