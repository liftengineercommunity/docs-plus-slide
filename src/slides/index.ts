import type { ComponentType } from 'react'
import { ClosingSlide, StatusSlide } from './closing'
import { DemoSlide } from './DemoSlide'
import { InstallSlide } from './InstallSlide'
import { ConceptSlide, HandoffSlide, LayersSlide, ProblemSlide, TitleSlide } from './opening'
import { PipelineSlide } from './PipelineSlide'
import { TechSlide } from './TechSlide'

export interface Slide {
  title: string
  Content: ComponentType
  /** 発表で使う目安の秒数。全部足して 5 分（300 秒）にする */
  seconds: number
  /** 発表者用の画面に出す台本。1 要素が 1 段落。【】の中は、話す言葉ではなく操作の合図 */
  notes: string[]
}

export const slides: Slide[] = [
  {
    title: '表紙',
    Content: TitleSlide,
    seconds: 15,
    notes: [
      'docs+ を紹介します。',
      'GitHub で管理している Markdown の文書から、矛盾・重複・古さを減らすための仕組みです。',
    ],
  },
  {
    title: '課題',
    Content: ProblemSlide,
    seconds: 30,
    notes: [
      'チームの文書は、増えるほど食い違っていきます。',
      'たとえば、決済エラーの仕様では自動の再試行は最大 3 回。ところが障害対応の手順書では、最大 5 回です。',
      'どちらが正しいのかは、両方を読んだ人にしか気づけません。文書が何百本にもなると、人が全部読んで確かめるのはもう無理です。',
    ],
  },
  {
    title: 'コンセプト',
    Content: ConceptSlide,
    seconds: 20,
    notes: [
      'そこで docs+ は、検索よりも保守に重きを置きました。',
      '検索は入り口にすぎません。核にあるのは、AI が文書を書き、食い違いに気づき、人の判断で直していく仕組みです。',
    ],
  },
  {
    title: '検知と取り込み',
    Content: HandoffSlide,
    seconds: 25,
    notes: [
      '役割は 2 つに分けています。',
      'GitHub での変更は、自動で見つけます。fetch して「手元より何コミット先にあるか」を伝えるだけで、手元の文書は変えません。',
      '取り込むかどうかは、人が決めます。AI が示す概要を見て、了承してから sync で手元に取り込みます。',
    ],
  },
  {
    title: '概要層と本文層',
    Content: LayersSlide,
    seconds: 35,
    notes: [
      '全員が全部を読まなくていいように、文書を 2 つの層に分けています。',
      '上の概要層には、題名・タグ・要約だけがあります。まずここだけ読み、本文は必要になったら開きます。',
      '一覧の応答を概要だけにすると、大きさは 314 KB から 26 KB に減りました。これは開発メンバー個人が、別のシステムで測った値です。',
    ],
  },
  {
    title: '仕組み',
    Content: PipelineSlide,
    seconds: 40,
    notes: [
      '流れを一周たどります。',
      '手元の PC で、AI が MCP を通して文書を作ったり直したりします。ただし、似た文書を読むまでは書けません。ここで矛盾や重複に気づかせます。',
      '書いたものは PR にして、CI で audit を走らせ、人がレビューします。マージされた main が正本で、履歴と差分が残ります。',
      '各自は了承してから sync で取り込みます。索引も検索もすべてローカルで、外と通信するのは GitHub だけです。',
    ],
  },
  {
    title: 'デモ',
    Content: DemoSlide,
    seconds: 65,
    notes: [
      '画面を、操作を縮めて再現しました。',
      '【検索欄に「再試行」と入れる】検索すると、さきほどの 2 つの文書が並びます。【Esc で検索欄を抜ける】',
      '【「確認が要る文書」を押す】こちらが、確認が要る文書の一覧です。再試行の上限の矛盾が、書く前の確認で見つかっています。12 月 10 日の定例で 3 回に決まったのに、運用手順は 5 回のままでした。',
      '【1 枚目のカードで「取り込む」を押す】取り込むと、修正案が PR になります。マージされるまで、本文は変わりません。',
      'なお、実物の画面は見るだけです。この判断は、各自の AI クライアントで行います。',
    ],
  },
  {
    title: '実装の現在地',
    Content: StatusSlide,
    seconds: 25,
    notes: [
      'v1.0.0 で動くのは、この 4 つです。',
      '左で探して右で読む、2 ペインの画面。文書の中の Mermaid を、そのまま図で見せる表示。人と AI が開いた文書を、検索の順位に使う仕組み。そして、監査の結果と、今取り込めるかの事前チェックです。',
    ],
  },
  {
    title: '技術選定',
    Content: TechSlide,
    seconds: 20,
    notes: [
      '本体は Rust です。文書検索には速さが要ります。ほかの選択肢は、それだけで重くなるので外しました。最近流行ってきているので、使ってみたかったのもあります。',
      'デスクトップアプリは Tauri です。同じ Rust から本体を呼べて、画面は React で作れます。',
    ],
  },
  {
    title: 'インストール',
    Content: InstallSlide,
    seconds: 15,
    notes: [
      'インストールは 1 行です。Mac はターミナル、Windows は PowerShell で実行します。',
      '【聴衆用の画面で ↓ を押してスクロールする】入れた後に使うコマンドも、ここにまとめました。',
    ],
  },
  {
    title: 'まとめ',
    Content: ClosingSlide,
    seconds: 10,
    notes: [
      '書くのは AI、決めるのは人。docs+ は、知識を探すだけでなく、守る仕組みです。',
      'ありがとうございました。',
    ],
  },
]

/** 発表の持ち時間。タイマーはここから数え下げる */
export const talkSeconds = slides.reduce((total, { seconds }) => total + seconds, 0)
