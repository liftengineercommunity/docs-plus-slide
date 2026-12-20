import { useEffect, useRef, useState } from 'react'
import { slides } from '../slides'
import { InPreview } from '../slides/preview'

/** 聴衆用の画面を 1600×900 とみなして描き、枠の幅に合わせて縮める */
const canvasWidth = 1600

/**
 * スライドの縮小表示。見るだけなので、クリックも入力もフォーカスも受け付けない（inert）。
 * 聴衆用の画面とは別の部品なので、デモの操作やインストールのスクロールは映らない
 */
export function SlidePreview({ index }: { index: number }) {
  const frame = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0)
  const { Content } = slides[index]

  useEffect(() => {
    const element = frame.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / canvasWidth))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="preview-frame" ref={frame} aria-hidden="true" inert>
      <div className="preview-canvas" style={{ transform: `scale(${scale})` }}>
        <InPreview value>
          {/* ページが変わったら作り直す。前のスライドの状態を引き継がないように */}
          <Content key={index} />
        </InPreview>
      </div>
    </div>
  )
}
