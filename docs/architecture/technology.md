# 技術選定

対象: 使う技術と依存パッケージ

- 状態: 採用
- 決定日: 2026-12-30
- 議論: #32、#27

## 背景

- 要件: ページごとのmeta・OGP、日英対応、途切れないCanvasの演出、ステッカーの保存
- 依存は増えるほど管理の負担になる

## 決定

| 領域 | 採用 |
| --- | --- |
| 実行環境 | Cloudflare Workers |
| サーバー | Hono |
| DB | CloudflareのDB（D1想定）。ステッカーだけで使う |
| ストレージ | Cloudflare R2 |
| UI | React 19 |
| ルーティング | React Router 8 データモード。SSRのつなぎ込みは自前 |
| UIライブラリ | Base UI |
| スタイル | CSS Modules |
| 状態管理 | ライブラリなし（`useState` / `useContext`） |
| UI文言の日英 | 自前の辞書 |
| アニメーション | animejs。計算エンジンだけを使い、DOM操作には使わない |
| 記事 | MDX |
| ビルド | Vite（`@cloudflare/vite-plugin`） |
| テスト | Vitest |
| コンポーネントの確認 | Storybook、Playwright |
| 言語・整形・パッケージ管理 | TypeScript、Biome、pnpm |

依存パッケージの方針:

- 同じ機能のライブラリを共存させない
- 使っていないものは消す
- 残すものは最新の正式版に上げる
- React Compilerは入れない

## 理由

- Hono: API・ミドルウェア・Cronの入口を自分で持てる
- React Router データモード: SSR用のAPIが公式で安定している。`Request` / `Response` を使うためHonoに収まる
- Base UI: フォーカス制御などの細かい挙動を、自分で作って保守する負担を避ける。見た目が付いておらず、CSS Modulesで書ける
- CSS Modules: Vite標準で依存がなく、実行時のコストもない
- animejsの使い方を絞る: 演出をライブラリに依存させない

## 見送った案

| 案 | 見送った理由 |
| --- | --- |
| TanStack Start | Honoと機能が重なる |
| TanStack Router | Startを使わないSSRが公式で試験段階 |
| HonoX | ページを移るたびに全体を読み込み直す |
| Emotion | 実行時にCSSを作る方式で、SSRでは追加の仕組みが要る |
| UI部品をすべて自作 | 細かい挙動の保守が重い |
| zustand | 共有する値が数個だけで、Reactの標準機能で足りる |
| CMS | 外部サービスへの依存が増える |
| GSAP | 機能が多すぎる |

UIライブラリごとの比較と、依存の追加・削除の一覧は #32 と #27 を参照。
