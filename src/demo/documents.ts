/** デモ用の文書。架空の EC サイト「shop-api」の開発チームの知識という想定で、中身はすべて作り話 */
export interface DemoDocument {
  path: string
  title: string
  tags: string[]
  summary: string
  /** 更新日（YYYY-MM-DD） */
  updated: string
  related: string[]
  body: string
}

export const documents: DemoDocument[] = [
  {
    path: 'spec/payment-flow.md',
    title: '決済の流れ',
    tags: ['決済', '設計'],
    summary: '注文の確定から決済の結果が届くまでの、各システムのやり取り。',
    updated: '2026-12-16',
    related: ['spec/payment-errors.md'],
    body: `## 全体の流れ

注文 API は決済の結果を待たずに応答を返します。結果は Webhook で受け取ります。

\`\`\`mermaid
sequenceDiagram
  participant C as 画面
  participant O as 注文 API
  participant P as 決済サービス
  C->>O: 注文を確定する
  O->>P: 決済を依頼する
  O-->>C: 受付済みを返す
  P-->>O: 結果を Webhook で通知
  O->>O: 注文の状態を更新
\`\`\`

## 2026-12-16 の変更

決済の依頼を**非同期**にしました。注文の直後は、決済がまだ終わっていない状態があります。

失敗したときの扱いは [決済 API のエラー仕様](payment-errors.md) を見てください。
`,
  },
  {
    path: 'spec/payment-errors.md',
    title: '決済 API のエラー仕様',
    tags: ['api', '決済'],
    summary: 'エラーコードと返却形式、再試行の上限。',
    updated: '2026-12-15',
    related: ['spec/payment-flow.md', 'minutes/2026-12-10.md'],
    body: `## 再試行

タイムアウトのときだけ自動で再試行します。自動の再試行は**最大 3 回**までです。

## エラーコード

| コード | 意味 | 再試行 |
|---|---|---|
| \`PAY-001\` | カードが拒否された | しない |
| \`PAY-002\` | 残高が足りない | しない |
| \`PAY-003\` | タイムアウト | する |

上限の根拠は [12 月 10 日の定例](../minutes/2026-12-10.md) にあります。
`,
  },
  {
    path: 'minutes/2026-12-10.md',
    title: '定例議事録 2026-12-10',
    tags: ['議事録', '決済'],
    summary: '再試行の上限を 5 回から 3 回に変えることを決めた。',
    updated: '2026-12-10',
    related: [],
    body: `## 決まったこと

- 決済の自動再試行は、上限を **5 回から 3 回**に減らす
- 理由は、決済サービス側の混雑を長引かせないため

## やること

- [x] エラー仕様を直す
- [ ] 運用手順に古い回数が残っていないか確かめる
`,
  },
  {
    path: 'ops/release.md',
    title: 'リリース手順',
    tags: ['runbook', 'デプロイ'],
    summary: '本番へのリリースの手順と、戻し方。',
    updated: '2026-11-28',
    related: ['ops/deploy-checklist.md'],
    body: `## 手順

1. \`main\` の CI が通っていることを確かめる
2. リリースのタグを付ける
3. 検証環境で注文を 1 件通す
4. 本番に反映し、15 分間エラー率を見る

## 戻し方

ひとつ前のタグを、もう一度本番に反映します。

\`\`\`sh
make deploy TAG=v2.14.0
\`\`\`
`,
  },
  {
    path: 'guide/onboarding.md',
    title: '開発環境の準備',
    tags: ['オンボーディング'],
    summary: '参加した初日に、手元で API を動かすまで。',
    updated: '2026-10-19',
    related: ['ops/release.md'],
    body: `## 手元で動かす

\`\`\`sh
make setup
make dev
\`\`\`

## 最初に読む文書

- [決済の流れ](../spec/payment-flow.md)
- [リリース手順](../ops/release.md)
`,
  },
  {
    path: 'design/order-status.md',
    title: '注文ステータスの設計',
    tags: ['設計', '注文'],
    summary: '注文の状態と、状態が変わる条件。',
    updated: '2026-09-04',
    related: ['spec/payment-flow.md'],
    body: `## 状態

| 状態 | 意味 |
|---|---|
| \`paid\` | 支払い済み |
| \`shipped\` | 発送済み |
| \`canceled\` | 取り消し |

## 前提

注文を確定した時点で、決済は必ず終わっています。そのため「支払い待ち」の状態は持ちません。
`,
  },
  {
    path: 'ops/payment-incident.md',
    title: '決済障害の対応手順',
    tags: ['runbook', '決済'],
    summary: '決済のエラーが増えたときの、確認と連絡の順番。',
    updated: '2026-08-21',
    related: ['spec/payment-errors.md'],
    body: `## まず確かめること

1. 決済サービスの稼働状況
2. \`PAY-003\`（タイムアウト）の件数

## 再試行について

自動の再試行は**最大 5 回**までです。5 回とも失敗した注文だけを、手動で確認します。

## 連絡

30 分以内に収まらないときは、サポートチームに知らせます。
`,
  },
  {
    path: 'ops/deploy-checklist.md',
    title: 'デプロイ前の確認',
    tags: ['runbooks', 'デプロイ'],
    summary: '本番に反映する前に確かめること。',
    updated: '2026-07-02',
    related: [],
    body: `## 確認すること

- \`main\` の CI が通っている
- リリースのタグが付いている
- 検証環境で注文を 1 件通した
- 反映後 15 分間、エラー率を見る人が決まっている
`,
  },
]

export const findDocument = (path: string) => documents.find((doc) => doc.path === path)
