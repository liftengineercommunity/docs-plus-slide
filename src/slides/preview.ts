import { createContext } from 'react'

/**
 * 発表者用の画面の縮小表示の中なら true。縮小表示は見るだけなので、ページ全体に効くキー操作などを付けない。
 * 付けると、発表者用の画面のキー（台本のスクロール）を横取りしてしまう
 */
export const InPreview = createContext(false)
