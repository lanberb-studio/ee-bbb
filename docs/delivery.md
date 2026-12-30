# 配信

対象: HTML・API・画像・JS・CSSの返し方とキャッシュ

## Worker

- Worker 1つで `/api/*` とページのHTMLを返す
- 入口はHono。`/api/*` はAPIに、ページはReact RouterのSSRに渡す

## HTML

- リクエストを受けてからサーバーで描画する（SSR）
- ストリーミングしない。描画がすべて終わってから（`allReady`）、ステータスコードを決めて返す

## キャッシュ

| 対象 | 方法 |
| --- | --- |
| HTML | Workers Cache。言語とテーマの組み合わせごとに保存する |
| 画像・JS・CSS | 長期キャッシュ |
| エラーのHTML、ステッカーの一覧API、検索結果 | 保存しない |

## ドメイン

| ドメイン | 用途 |
| --- | --- |
| `lanberb.studio` | サイト |
| `assets.lanberb.studio` | R2の直接公開。Workerを通さない |

## 画像・動画

- 記事の画像・動画とステッカー画像はR2に置く
- ステッカー画像を静的アセットに置かない。Workers Cacheを有効にすると、静的アセットへのアクセスもWorkersのリクエスト数に含まれるため
