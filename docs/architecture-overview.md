# アーキテクチャ概要

対象: サイト全体の構成と技術選定。決定事項のみ記載する。未決事項は末尾のIssueで扱う。

前提: 再設計が正。既存実装は参考程度で、互換性は考慮しない。

## サイト構成

| ページ | 内容 |
| --- | --- |
| トップ | ステッカー機能あり |
| About | Contact を内包。ナビの Contact から About の該当位置へ自動スクロール |
| Blog | 一覧・詳細 |
| Works | 一覧・詳細。詳細は全件に用意（本文の有無は入稿時に選ぶ） |
| Gallery | 個人POC。コンテンツは別リポジトリ louvre に置き、各ページのOGP画像をカードで並べる |
| エラー | 404 / 5xx。番号を前面に出さず、どちら側の問題かを伝える |

## 要件

- 日英対応: URLは分けず、`?en`（boolean）で英語。判定はサーバー側。`Accept-Language` / `Sec-CH-Lang` は使わない
- Canvas演出: 全ページ。ページ遷移しても途切れない
- 記事: MD/MDX をリポジトリに置く。CMSなし
- 画像・動画: Cloudflare R2
- OGP画像: ビルド時に生成（Workers の CPU・サイズ制限を避けるため）
- RSSあり。解析・いいね・コメントなし。記事検索はビルド時の一覧から
- reduced motion・アクセシビリティに対応
- ステッカー: 用意したステッカーからランダムに1枚、訪問者が名前を書いて背景に貼る。他の訪問者にも同じ座標で見える。リアルタイム反映なし（再読み込みで反映）。書き込みの防御（不適切な文字列・大量投稿）が必要
- 依存を増やさない。同じ機能のライブラリを共存させない

## 技術構成

| 領域 | 採用 | 理由・補足 |
| --- | --- | --- |
| レンダリング | SSR（記事も事前生成しない。SSR＋キャッシュ） | ページごとのmeta/OGP、`?en`・ステッカー等リクエストで変わる要素があるため |
| 実行環境 | Cloudflare Workers（Worker 1つで `/api/*` とSSRを振り分け） | |
| サーバー | Hono | API・ミドルウェア・Cron の入口 |
| ルーティング | React Router 8 データモード | サーバー: `createStaticHandler` → `createStaticRouter` → `StaticRouterProvider`。クライアント: `createBrowserRouter` + `hydrationData`。React 19.2.7+ / Vite 7+ 必須。`react-router-dom` は使わない |
| SSRの接続 | 自前実装 | `<head>` は React 19 の `<title>` / `<meta>` ホイスティングで出力 |
| ビルド | Vite | MDX変換・`import.meta.glob` もViteで行う |
| スタイル | CSS Modules | Emotion は使わない |
| 状態管理 | zustand（ブラウザ側の状態のみ） | Workers ではモジュール直下のストアがリクエスト間で共有されるため、言語・テーマ等リクエストごとの値は loader で渡す。`createContext` / `useContext` は極力使わない |
| テーマ保存 | Cookie | SSRとハイドレーションの不一致を避けるため（localStorage不可） |
| UI文言の日英 | 自前の辞書 | |
| アニメーション | animejs の計算エンジン部分のみ | DOM操作には使わない |
| DB | Cloudflare D1（想定） | ステッカー用 |
| テスト | Vitest / Playwright | 導入のみ。方針は未定 |
| コードハイライト | なし | |

不採用: TanStack Start（Honoと機能が重複）、TanStack Router（Start なしのSSRが experimental）、HonoX（0.x・MPA）、React Router フレームワークモード、Emotion、GSAP。

## 未決事項

| Issue | 内容 |
| --- | --- |
| #25 | デザインの全体設計（トップの役割、各ページ、ナビ、フォント等） |
| #26 | 演出・Canvasエンジンの設計 |
| #27 | アプリケーションのアーキテクチャ設計（ディレクトリ構成等） |
| #28 | 記事基盤の設計（翻訳、記事検索、OGP生成等） |
| #29 | ステッカー機能の設計（DB、書き込みの防御等） |

決定したら本ドキュメントに反映する。
