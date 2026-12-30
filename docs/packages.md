# パッケージ

対象: 使うパッケージとサービス、依存の方針

## 配信・サーバー

| 領域 | 技術 | 用途と使い方 |
| --- | --- | --- |
| 実行環境 | Cloudflare Workers | Worker 1つでAPIとHTMLを返す |
| サーバー | Hono | リクエストの入口。API・ミドルウェア・Cronを受け持つ |
| DB | CloudflareのDB（D1想定） | ステッカーの保存 |
| ストレージ | Cloudflare R2 | 画像・動画・ステッカー画像 |

## フロントエンド

| 領域 | 技術 | 用途と使い方 |
| --- | --- | --- |
| UI | React 19 | `title` と `meta` を `<head>` に移す機能も使う |
| ルーティング | React Router 8 データモード | サーバーとブラウザで同じルート定義を使う。SSRのつなぎ込みは自前 |
| UIライブラリ | Base UI | ダイアログなど、挙動のある部品 |
| スタイル | CSS Modules | 共通の値はCSS変数 |
| 状態管理 | `useState` / `useContext` | ライブラリは使わない |
| 日英の文言 | 自前の辞書 | `src/assets/` に置く |
| アニメーション | animejs | 計算エンジンだけを使う。DOM操作には使わない |
| 記事 | MDX | `static/` に置く |

## 開発

| 領域 | 技術 | 用途と使い方 |
| --- | --- | --- |
| ビルド | Vite（`@cloudflare/vite-plugin`） | 開発サーバーも本番と同じWorkersの実行環境で動く |
| Workerの設定・デプロイ | cf | 設定は `cloudflare.config.ts`。Wranglerは使わない |
| テスト | Vitest、happy-dom | `.ts` のロジック。happy-domはフックのテストでブラウザの代わりに使う |
| コンポーネントの確認 | Storybook、Playwright | 動かした様子を録画し、Pull Requestに添付する |
| 言語・整形・パッケージ管理 | TypeScript、Biome、pnpm | |

## 依存パッケージの方針

- 依存は必要なものだけにする。同じ機能のライブラリを共存させない
- 使っていないものは消す
- 最新の正式版を使う
- React Compilerは使わない
