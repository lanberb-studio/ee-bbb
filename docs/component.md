# コンポーネント

対象: コンポーネントの分け方、UIライブラリの使い方、スタイルの書き方

## 置き場所と使う向き

| 置き場所 | 役割 | 使ってよいコンポーネント |
| --- | --- | --- |
| `src/features/<機能名>/pages/`（ページ本体） | loaderからデータを受け取り、コンポーネントを並べる | `src/features/app/` を除く、`src/features/` のすべての `components/` |
| `src/features/<機能名>/components/` | その機能で使う。データはpropsで受け取る | 同じ機能の `components/`、`src/features/_/components/` |
| `src/features/_/components/` | 複数の場所で使う。どの機能のことも知らない | `src/features/_/components/` |
| `src/features/app/components/` | 全ページで画面に固定して使う | `src/features/` のすべての `components/` |

## ファイルに分ける基準

- 複数の場所で同じ見た目で使うものだけを、コンポーネントのファイルにする
- 1か所でしか使わないものは、使う側のファイルの中で定義する
- 機能が同じでも見た目が違うなら、使う側でそれぞれ定義する。ロジックは `utils/` に切り出して共有する

## Base UI

- `src/features/_/components/` のコンポーネントで包んで使う。ほかの場所から直接使わない
- 包む部品は、実際に使うものだけ作る

## スタイル

- CSS Modulesで書く。`composes` は使わない
- 色・文字・余白などの共通の値は、CSS変数でそろえる
- レイアウトと文字は普通のHTMLで書く。`Box` `Stack` `Text` のような、見た目をpropsで渡す部品は作らない
