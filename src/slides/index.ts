import type { ComponentType } from 'react'
import { ClosingSlide, StatusSlide } from './closing'
import { DemoSlide } from './DemoSlide'
import { InstallSlide } from './InstallSlide'
import { ConceptSlide, HandoffSlide, LayersSlide, ProblemSlide, TitleSlide } from './opening'
import { PipelineSlide } from './PipelineSlide'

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
  { title: '仕組み', Content: PipelineSlide },
  { title: 'デモ', Content: DemoSlide },
  { title: '実装の現在地', Content: StatusSlide },
  { title: 'インストール', Content: InstallSlide },
  { title: 'まとめ', Content: ClosingSlide },
]
