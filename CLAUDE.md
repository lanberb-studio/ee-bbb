# CLAUDE.md

Claude Code 向けの入口。

## プロジェクト

- lanberb の個人Webサイト（リポジトリ: lanberb-studio/ee-bbb）
- 応答言語: 日本語

## 設計書

最初に [概要](docs/architecture/overview.md) を読む。ほかは該当する作業の前に読む。

- [技術選定](docs/architecture/technology.md)
- [配信方法](docs/architecture/delivery.md)
- [データの流れ](docs/architecture/data-flow.md)
- [コンポーネント設計](docs/architecture/component.md)
- [ディレクトリ設計](docs/architecture/directory.md)
- [エラーの扱い](docs/architecture/error.md)
- [タイトルとOGP](docs/architecture/metadata.md)
- [テスト](docs/architecture/test.md)

## ルール

`.claude/rules/` に置く。`paths` の無いルールは起動時に、`paths` のあるルールは該当ファイルを扱うときに自動で読み込まれる。

## スキル

`.claude/skills/` に置く。作業手順（コミット、Pull Request、Issue・Project 操作等）はスキルにある。該当する作業の前に対応するスキルを使う。
