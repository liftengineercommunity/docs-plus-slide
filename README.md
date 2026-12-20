# docs-plus-slide

[docs+](https://github.com/liftengineercommunity/docs-plus) の発表用スライドです。Vite + React + TypeScript の静的サイトで、サーバーや API には接続しません。

## 操作

| キー | 動き |
|---|---|
| `→` / `Enter` | 次のスライド |
| `←` | 前のスライド |
| `↑` / `↓` | 9 枚目（インストール）でのスクロール |
| `Esc` | デモの検索欄から抜ける（入力中は矢印キーが文字の移動になります） |

`/7` のように URL にページ番号を付けると、そのスライドを直接開けます。

## 開発

```sh
npm install
npm run dev
npm run build    # dist/ に出力
npm run lint
```

- スライドの並び: `src/slides/index.ts`
- デモの文書と指摘: `src/demo/documents.ts`、`src/demo/findings.ts`（架空のチームの作り話）

## Cloudflare Pages

| 設定 | 値 |
|---|---|
| ビルドコマンド | `npm run build` |
| 出力ディレクトリ | `dist` |
| Node.js | `.node-version` の値 |

SPA のフォールバックは、トップレベルに `404.html` が無ければ Cloudflare Pages が自動で行います。そのため `404.html` は置きません。`_redirects` は実在するファイルより優先されるので、`/* /index.html 200` も書きません。

## デモと実物の違い

- 実物の画面は表示専用です。「取り込む」「見送る」の判断は、各自の AI クライアントで行います。
- 実物の `audit` は機械的な検査で、意味の矛盾は見つけません。矛盾と重複は「書く前の確認」で見つかります。デモのカードには、どの仕組みで見つかるかを書いています。
- 矛盾・重複・古さ・表記ゆれを 1 か所に並べたのも、一覧の ☆ も、状態行の最終 audit も、デモのための簡略化です。
