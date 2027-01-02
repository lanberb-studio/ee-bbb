# ディレクトリ

対象: `src/` と `static/` の構成、置き場所、読み込んでよい向き

## 構成

機能で分ける。

```text
static/                 記事のMDX。blogs/ と works/
src/
├── core/               アプリを動かす仕組み
│   ├── routes.ts           URLとページの対応表
│   ├── renderer.tsx        SSR
│   ├── server.ts           サーバーの入口。ルーティングだけを行う
│   └── client.tsx          ブラウザの入口
├── features/           機能ごと
│   ├── _/                  共通のもの。特定の機能を知らない
│   │   ├── api.ts              loaderがAPIを呼ぶ方法。サーバーとブラウザで差し替える
│   │   ├── components/         共通の部品。Button、Modal、Canvasなど
│   │   ├── hooks/              共通のフックと、共有する値のContext
│   │   ├── utils/              言語・テーマのCookieの読み書きと初回の判定など
│   │   └── canvas-engines/     描画エンジン。Reactを知らず、外を読み込まない
│   ├── app/                全ページ共通の外枠
│   │   ├── App.tsx
│   │   ├── global.css
│   │   └── components/         画面に固定で使うUI。Navigation、Header、Footer
│   └── blog/               機能の例
│       ├── pages/              ページ本体とloader
│       ├── api.ts              画面側からAPIを呼ぶ窓口
│       ├── server.ts           HonoのAPI。サーバー専用
│       ├── components/         CSSも同じ場所
│       ├── hooks/
│       └── utils/
└── assets/             画像、アイコン、日英の辞書
```

- `features/<機能名>/` の中のフォルダは、必要なものだけ作る
- トップやエラーページも、1つの機能として `features/` に置く

## 全ページ共通の外枠

- `App.tsx` に、Canvas・ヘッダー・`<Outlet />`・フッターを直接書く
- `routes.ts` で全ページの親に置く。ページを移っても残るため、Canvasは作り直されない

## 読み込んでよい向き

- `core` → `features/app` → ほかの `features/<機能名>` → `features/_` の一方向
- ほかの機能を読み込んでよいのは、`features/<機能名>/pages/` と `features/app/` のファイルだけ。`features/app/` を読み込んでよいのは `core` だけ
- サーバー専用のファイル（`core/server.ts` `core/renderer.tsx` `features/<機能名>/server.ts`）は、ブラウザ側から読み込めないようにチェックする。型だけの読み込み（`import type`）はよい
- `shared/` は作らない

## 置き場所

- 記事: `static/`。`public/` はViteがそのまま公開し、下書きも見えてしまうため使わない
- API: `src/features/<機能名>/server.ts`。1ファイルに型（スキーマ）と処理を書く
- テスト: 対象のファイルと同じ階層
- 名前の付け方: `.claude/rules/naming-convention.md`
