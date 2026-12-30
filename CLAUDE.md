# CLAUDE.md

Claude Code 向けの入口。

## プロジェクト

- lanberb の個人Webサイト（リポジトリ: lanberb-studio/ee-bbb）
- 応答言語: 日本語

## 設計書

最初に [概要](docs/overview.md) を読む。ほかは該当する作業の前に読む。

- [技術構成](docs/technology.md)
- [配信](docs/delivery.md)
- [データの流れ](docs/data-flow.md)
- [コンポーネント](docs/component.md)
- [ディレクトリ](docs/directory.md)
- [エラー](docs/error.md)
- [タイトルとOGP](docs/metadata.md)
- [テスト](docs/test.md)

## ルール

`.claude/rules/` に置く。`paths` の無いルールは起動時に、`paths` のあるルールは該当ファイルを扱うときに自動で読み込まれる。

## スキル

`.claude/skills/` に置く。作業手順（コミット、Pull Request、Issue・Project 操作等）はスキルにある。該当する作業の前に対応するスキルを使う。
