import type { ComponentType } from 'react'
import { DemoSlide } from './DemoSlide'
import { ConceptSlide, HandoffSlide, LayersSlide, ProblemSlide, TitleSlide } from './opening'

export interface Slide {
  title: string
  Content: ComponentType
}

export const slides: Slide[] = [
  { title: '表紙', Content: TitleSlide },
  { title: '課題', Content: ProblemSlide },
  { title: 'コンセプト', Content: ConceptSlide },
  { title: '検知と取り込み', Content: HandoffSlide },
  { title: '概要層と本文層', Content: LayersSlide },
  { title: 'デモ', Content: DemoSlide },
]
