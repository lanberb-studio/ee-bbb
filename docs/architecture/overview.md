# アーキテクチャの概要

対象: サイト全体の構成と、`docs/architecture/` の各ADRへの入口

## 構成

- Cloudflare WorkersのWorker 1つで、API（Hono）とページのHTML（React RouterのSSR）を返す
- 画面はReact。Canvasの演出は全ページで続き、ページを移っても途切れない
- 記事はMDXでリポジトリに置く。画像・動画はR2に置く

`src/` のコードはこの設計へ移行する前のもの。食い違う場合はこの設計が正。

## リクエストの流れ

```mermaid
flowchart TB
    browser["ブラウザ"]

    subgraph cloudflare["Cloudflare"]
        subgraph worker["Worker（1つ）"]
            server["server.ts<br>Honoで振り分け<br>言語・テーマのCookieを読む"]
            cache[("Workers Cache<br>言語・テーマ別のHTML")]
            renderer["renderer.tsx<br>SSR"]
            loader["各ページのloader"]
            api["api/<br>HonoのAPI"]
        end
        static["静的アセット<br>JS・CSS"]
        r2[("R2<br>画像・動画")]
        db[("DB（D1想定）<br>ステッカー")]
    end

    browser -->|"URLを開く<br>サイト内の遷移"| server
    browser --> static
    browser -->|"assets.lanberb.studio"| r2
    server -->|"ページ"| cache
    cache -->|"保存が無いとき"| renderer
    renderer --> loader
    loader -->|"関数として呼ぶ"| api
    server -->|"/api/*"| api
    api --> db
```

## コードを使う向き

矢印の先を読み込む。点線は型だけ。

```mermaid
flowchart TB
    core["core/<br>入口・ルート・SSR"]
    api["core/api/<br>サーバー専用"]
    pages["pages/<br>ページごと"]
    app["app/<br>全体で使うもの、App.tsx"]
    canvas["core/canvas/<br>描画エンジン"]

    core --> api
    core --> pages
    core --> app
    pages -.->|"型だけ"| api
    pages --> app
    pages --> canvas
    app --> canvas
```

## ページ

言語でURLを分けない。

| URL | 内容 |
| --- | --- |
| `/` | トップ |
| `/about` | About。Contactはこの中のセクション |
| `/blog` | ブログ一覧 |
| `/blog/:slug` | ブログ記事 |
| `/works` | 実績一覧 |
| `/works/:slug` | 実績の詳細 |
| `/gallery` | ギャラリー |

## ADR一覧

| ファイル | 決めたこと |
| --- | --- |
| [technology.md](technology.md) | 使う技術と依存パッケージ |
| [delivery.md](delivery.md) | HTML・画像・JS・CSSの配信とキャッシュ |
| [data-flow.md](data-flow.md) | データの取得、言語・テーマ、状態の置き場所 |
| [component.md](component.md) | コンポーネントの分け方とスタイル |
| [directory.md](directory.md) | ディレクトリと、読み込んでよい向き |
| [error.md](error.md) | エラーの扱い |
| [metadata.md](metadata.md) | タイトルとOGPのタグ |
| [test.md](test.md) | テストの範囲とツール |
