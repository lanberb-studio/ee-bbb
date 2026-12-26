---
name: documentation-rules
description: "CLAUDE.md・docs/ の作成・更新ルールと、CLAUDE.md・docs/・ルール・スキル共通の書き方。ルール・スキル固有の作り方は rules-and-skills-authoring-rules.md"
paths:
  - "CLAUDE.md"
  - "docs/**/*.md"
  - ".claude/rules/**/*.md"
  - ".claude/skills/**/*.md"
---

# ドキュメント運用ルール

## CLAUDE.md

- 役割: コンテキストを持たない Claude Code が、アーキテクチャをキャッチアップする入口
- 書くもの:
  - プロジェクトの概要（数行）
  - 清書された設計書へのリンク
- 書かないもの:
  - 詳細な内容（`docs/` に書いてリンクする）
  - 設計メモ・議論中の内容へのリンク（Issue #1 など）
  - ルールの本文（`.claude/rules/` に書く）
- `docs/` の設計書を追加・改名・削除したら、CLAUDE.md のリンクを更新する

## docs/

- 置くもの: 設計書
- 設計書は清書。決定事項のみ書く。議論・未決事項はIssueで扱い、設計書からはIssue番号で参照する
- `docs/blog/` は記事データの置き場で、このルールの対象外

## ファイルの分け方

- 内容はドキュメント単位でファイルを分ける。1ファイルに項目を足し続けない
- ファイル名: コンテキストが無くても内容が推測できる英語の kebab-case（例: `.claude/rules/github-issue-and-project-rules.md`）

## 書き方

- AIが読みやすい形にする:
  - 冒頭に対象を1行で書く（`docs/` は `対象: ...` の行、ルール・スキルは frontmatter の `description`）
  - 前置きや冗長な日本語表現を使わない
  - 箇条書き・表を使う。順序が意味を持つ手順は番号付きリストにする
  - 完全一致が必要な文字列（ファイル名・ラベル名・Status名等）はコード表記にする
- 既存ドキュメントを書き換えるときは、内容を欠損させずに表現を変える・文字数を削る。欠損が避けられない場合は書き換えない
