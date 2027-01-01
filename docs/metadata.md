# タイトルとOGP

対象: `title` と `meta` のタグの出し方

## `Meta` 部品

- `title` と `meta` のタグは、`Meta`（`src/features/_/components/Meta.tsx`）だけが書く
- 各ページが `Meta` を1つ置き、題名・説明・画像をpropsで渡す
- 渡されなかった項目には、`Meta` が持つサイト共通の初期値を使う
- React 19がタグを `<head>` に移す。追加のライブラリは使わない

## 確認

- 全ページのHTMLに `title` が1つだけあることを、テストで確かめる。Reactは `title` が複数あると全部を `<head>` に残すため
