export function TitleSlide() {
  return (
    <div className="slide slide-title">
      <div>
        <h1>docs<span>+</span></h1>
        <p className="lead">
          GitHub で管理する Markdown の知識から、<br />
          矛盾・重複・古さを減らす。
        </p>
      </div>
    </div>
  )
}

export function ProblemSlide() {
  return (
    <div className="slide">
      <div>
        <h2>文書は、増えるほど食い違う。</h2>
        <p className="lead">重複し、古くなる。全部を読んで確かめるのは、もう無理。</p>
      </div>
      <div className="excerpts">
        <div className="excerpt">
          <p className="excerpt-path">spec/payment-errors.md</p>
          <p className="excerpt-body">自動の再試行は<br /><mark>最大 3 回</mark>まで。</p>
        </div>
        <div className="excerpt">
          <p className="excerpt-path">ops/payment-incident.md</p>
          <p className="excerpt-body">自動の再試行は<br /><mark>最大 5 回</mark>まで。</p>
        </div>
      </div>
    </div>
  )
}

export function ConceptSlide() {
  return (
    <div className="slide slide-statement">
      <div>
        <h2>検索より、保守。</h2>
        <p className="lead">
          検索は入り口にすぎない。<br />
          核は、AI が文書を書き、食い違いに気づき、<br />
          人の判断で直していく仕組み。
        </p>
      </div>
    </div>
  )
}

export function HandoffSlide() {
  return (
    <div className="slide">
      <h2>検知は自動。取り込みは判断。</h2>
      <dl className="handoff">
        <div>
          <dt>自動</dt>
          <dd>GitHub の変更を fetch で見つけ、「何コミット先にあるか」を伝える。手元の文書は変えない。</dd>
        </div>
        <div className="is-human">
          <dt>人の判断</dt>
          <dd>AI が示す概要を見て決める。了承してから、sync で手元に取り込む。</dd>
        </div>
      </dl>
    </div>
  )
}

export function LayersSlide() {
  return (
    <div className="slide">
      <h2>全員が、全部読まなくていい。</h2>
      <div className="layers">
        <div className="layer-doc">
          <div className="layer-summary">
            <p className="layer-name">概要層：まずここだけ読む</p>
            <p>決済 API のエラー仕様</p>
            <p>api ・ 決済</p>
            <p>エラーコードと返却形式、再試行の上限</p>
          </div>
          <div className="layer-body">
            <p className="layer-name">本文層：必要になったら開く</p>
            <p>決済 API が返すエラーコードと、呼び出し側の扱いを定める。対象は…</p>
          </div>
        </div>
        <div>
          <p className="figure-change"><small>314 KB から</small>26 KB へ</p>
          <p className="figure-caption">
            一覧の応答を概要だけにしたときの大きさ。<br />
            開発メンバーが個人で運用するシステムでの実測。
          </p>
        </div>
      </div>
    </div>
  )
}
