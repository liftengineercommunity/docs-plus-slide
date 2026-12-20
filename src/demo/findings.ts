/** 「確認が要る文書」のカード。route は、docs+ のどの仕組みで見つかる指摘かを示す */
export interface Finding {
  id: string
  kind: '矛盾' | '重複' | '古さ' | '表記ゆれ'
  route: string
  title: string
  detail: string
  proposal: string
  paths: string[]
}

export const findings: Finding[] = [
  {
    id: 'retry-limit',
    kind: '矛盾',
    route: '書く前の確認',
    title: '再試行の上限が「3 回」と「5 回」で食い違う',
    detail: '12 月 10 日の定例で 3 回に決まったが、運用手順は 5 回のまま。',
    proposal: '運用手順を 3 回に直す',
    paths: ['spec/payment-errors.md', 'ops/payment-incident.md'],
  },
  {
    id: 'deploy-duplicate',
    kind: '重複',
    route: '書く前の確認',
    title: 'リリース前の確認が 2 か所に書かれている',
    detail: 'CI・タグ・検証環境の確認が、両方の文書にある。',
    proposal: '確認の項目をリリース手順にまとめる',
    paths: ['ops/release.md', 'ops/deploy-checklist.md'],
  },
  {
    id: 'order-status-stale',
    kind: '古さ',
    route: '関連文書の変更',
    title: '「決済は必ず終わっている」という前提が古い',
    detail: '関連する「決済の流れ」が 12 月 16 日に変わり、決済は非同期になった。',
    proposal: '「支払い待ち」の状態を足す',
    paths: ['design/order-status.md', 'spec/payment-flow.md'],
  },
  {
    id: 'tag-variant',
    kind: '表記ゆれ',
    route: 'audit',
    title: 'タグの表記ゆれ: runbook / runbooks',
    detail: '機械的な監査が見つけた、作法の問題。',
    proposal: 'タグを runbook にそろえる',
    paths: ['ops/deploy-checklist.md'],
  },
]
