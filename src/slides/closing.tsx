export function StatusSlide() {
  return (
    <div className="slide">
      <h2>v1.0.0 で、ここまで動く。</h2>
      <dl className="features">
        <div>
          <dt>2 ペインのデスクトップ画面</dt>
          <dd>左で探し、右で読む。</dd>
        </div>
        <div>
          <dt>Mermaid の図</dt>
          <dd>文書の中のコードを、そのまま図で見せる。</dd>
        </div>
        <div>
          <dt>検索の記録</dt>
          <dd>人と AI が開いた文書を、検索の順位に使う。</dd>
        </div>
        <div>
          <dt>監査と、取り込みの事前チェック</dt>
          <dd>作法の問題と、今取り込めるかを画面で見る。</dd>
        </div>
      </dl>
    </div>
  )
}

export function NextSlide() {
  return (
    <div className="slide">
      <div>
        <h2>次は、AI による定期健診。</h2>
        <p className="lead">今の audit は機械的な検査。意味の矛盾は、書く瞬間にしか確かめられない。</p>
      </div>
      <dl className="roadmap">
        <div className="is-main">
          <dt>定期健診</dt>
          <dd>変わった文書とその関連を AI が読み、矛盾と古さの修正案を PR にする。</dd>
        </div>
        <div>
          <dt>常駐の検知</dt>
          <dd>AI を使っていない間も、変更に気づく。</dd>
        </div>
        <div>
          <dt>意味検索</dt>
          <dd>追加するかを検討する。</dd>
        </div>
      </dl>
    </div>
  )
}

export function ClosingSlide() {
  return (
    <div className="slide slide-statement">
      <div>
        <h2>書くのは AI。<br />決めるのは人。</h2>
        <p className="lead">docs+ は、知識を探すだけでなく、守る仕組み。</p>
      </div>
      <p className="note">github.com/liftengineercommunity/docs-plus</p>
    </div>
  )
}
