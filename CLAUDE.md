# CLAUDE.md

Claude Code 向けの入口。

## プロジェクト

- lanberb の個人Webサイト（リポジトリ: lanberb-studio/ee-bbb）
- 応答言語: 日本語

## ルール

`.claude/rules/` に置く。`paths` の無いルールは起動時に、`paths` のあるルールは該当ファイルを扱うときに自動で読み込まれる。

## スキル

`.claude/skills/` に置く。作業手順（コミット、Pull Request、Issue・Project 操作等）はスキルにある。該当する作業の前に対応するスキルを使う。
