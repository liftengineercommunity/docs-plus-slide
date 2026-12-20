/** 上の段を右へ、GitHub で折り返して、下の段を左へ戻る一周の流れ。読み上げもこの順になる */
export function PipelineSlide() {
  return (
    <div className="slide">
      <h2>PR を通って、正本になる。</h2>
      <div className="pipeline">
        <p className="zone zone-local">手元の PC</p>
        <p className="zone zone-remote">GitHub（外部通信はここだけ）</p>
        <ol>
          <li className="step-write"><strong>AI が書く</strong>MCP で文書を作る・直す</li>
          <li className="step-check"><strong>書く前の確認</strong>似た文書を読むまで書けない</li>
          <li className="step-pr"><strong>PR</strong>CI で audit、人がレビュー</li>
          <li className="step-main"><strong>main が正本</strong>履歴と差分が残る</li>
          <li className="step-sync"><strong>取り込む</strong>了承してから sync</li>
          <li className="step-search"><strong>検索する</strong>索引も検索もローカル</li>
        </ol>
      </div>
    </div>
  )
}
