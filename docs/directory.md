# ディレクトリ

対象: `src/` と `static/` の構成、置き場所、読み込んでよい向き

## 構成

機能ではなくページで分ける。

```text
static/             記事のMDX。blogs/ と works/
src/
├── core/           アプリを動かす仕組み
│   ├── routes.ts         URLとページの対応表
│   ├── renderer.tsx      SSR
│   ├── server.ts         サーバーの入口。ルーティングだけを行う
│   ├── client.tsx        ブラウザの入口
│   ├── api/              データごとのAPI。サーバー専用
│   └── canvas/           描画エンジン。Reactを知らず、外を読み込まない
├── pages/          ページごと
│   ├── blogList/         ページ本体と loader.ts は直下。ほかは components/・hooks/・utils/
│   └── error/            エラーページ
├── app/            アプリ全体で使うもの
│   ├── App.tsx           全ページ共通の外枠
│   ├── global.css
│   ├── components/       共通の部品。CSSも同じ場所
│   ├── hooks/            フックと、共有する値のContext
│   └── utils/            言語・テーマのCookieの読み書きと初回の判定など
└── assets/         画像、アイコン、日英の辞書
```

## 全ページ共通の外枠

- `App.tsx` に、Canvas・ヘッダー・`<Outlet />`・フッターを直接書く
- `routes.ts` で全ページの親に置く。ページを移っても残るため、Canvasは作り直されない

## 読み込んでよい向き

- `core` → `pages` → `app` の一方向
- 例外:
  - `core/canvas/` は `pages` と `app` からも読み込んでよい
  - `pages` から `core/api/` は、型だけ読み込んでよい（`import type`）
- サーバー専用のファイル（`server.ts` `renderer.tsx` `api/`）は、ブラウザ側から読み込めないようにチェックする
- `shared/` は作らない

## 置き場所

- 記事: `static/`。`public/` はViteがそのまま公開し、下書きも見えてしまうため使わない
- API: `src/core/api/`。複数のページから使える。1ファイルに型（スキーマ）と処理を書く
- テスト: 対象のファイルと同じ階層
- 名前の付け方: `.claude/rules/naming-convention.md`
