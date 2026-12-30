---
name: naming-convention
description: "ファイル・ディレクトリ・コードに名前を付けるときに従う"
---

# 命名規則

## 共通

- 大原則: 簡潔さと正確さの2点を守る
- 英語で書く
- 略語を使わない（例: `pr` ではなく `pull-request`、`btn` ではなく `button`）。広く定着した語（`id`、`url`、`api`、`html`、`css` 等）は可

## ファイル名・ディレクトリ名

ルートからのディレクトリごとに規則を分ける。

### AIエージェントの設定（`.claude/` 等）

- 正確さを簡潔さより優先する。名前から内容を推測できること
- 余分な単語を付けない:
  - ディレクトリ名と同じ単語をファイル名に重ねない（例: `rules/documentation.md`。`rules/documentation-rules.md` にしない）
  - 無くても内容を推論できる単語を付けない
- 上記を満たした上で、視覚的な簡潔さを意識する
- 形式は lower kebab-case

### `src/`（`**/components/`・`**/assets/` 配下を除く）

- ディレクトリ名: 1語が望ましい
  - 2語以上になる場合は、ディレクトリの責務が大きすぎる可能性がある。作業を止めて作業者に確認する
  - `src/pages/` 直下は例外。役割が明確に分かる最小限の語数にし、lowerCamelCase で書く。同じドメインのページは1語目をそろえる（例: `blog`、`blogList`）
- `.tsx` ファイル（コンポーネント）: UpperCamelCase（例: `App.tsx`）。`src/core/` の `renderer.tsx`・`client.tsx` は lowerCamelCase
- 上記以外のファイル名: lowerCamelCase（例: `apiRouter.ts`、`useTheme.ts`）

### `**/components/`（コンポーネント）

階層を問わず、`components` という名前のディレクトリ配下すべてに適用する。

- ディレクトリ名（`components/` の中を分ける場合）: 1語が望ましい。機能名（ドメイン名）を使う
  - 2語以上になる場合は、作業を止めて作業者に確認する
- `.tsx` ファイル（コンポーネント）: ファイル名・コンポーネント名を UpperCamelCase にする
  - `src/pages/` の中: `<ドメイン名><UI名>`（例: `BlogList.tsx`）。ドメイン名にはページ名を使う
  - `src/app/` の中: ドメイン名を付けず、汎用的な名前にする（例: `Button.tsx`）。1語に限らない
  - UI名: 広く知られたUIコンポーネント名を、機能全体で共通の語として使う
    - 一覧: `List`
    - 一覧の1行・1アイテム: `Item`
    - ダイアログ: `Modal`
    - ボタン: `Button`
    - アイコン: `Icon`
  - 同じドメイン内で同じUIのコンポーネントが複数必要な場合は、ドメイン名とUI名の間に識別する語を入れる（例: `BlogTagList.tsx`、`BlogArticleList.tsx`）
- CSS Modules: 対応するコンポーネントと同名 + `.module.css`（例: `BlogList.module.css`）
- 上記以外のファイル: lowerCamelCase

### `**/assets/`（静的アセット）

階層を問わず、`assets` という名前のディレクトリ配下すべてに適用する。

- ディレクトリ名: 1語が望ましい。機能名（ドメイン名）が望ましい
- ファイル名: lower kebab-case（例: `arrow-left.svg`）

### その他

- `docs/`: lower kebab-case
- 上記以外: そのファイルを使うツールが指定する規則、無ければ一般的に使われている規則に従う

## コード

- 変数・関数: lowerCamelCase（例: `listImages`）
- コンポーネント・型・インターフェース: UpperCamelCase（例: `BlogList`、`ThemeMode`）
  - ファイルの中だけで使うコンポーネントは対象外。先頭に `_` を付けた名前も使える（例: `_Button`）
- モジュール直下の定数: UPPER_SNAKE_CASE（例: `GLOBAL_TRANSITION_DURATION`）
- boolean: `is` / `has` / `can` で始める（例: `isOpen`）
