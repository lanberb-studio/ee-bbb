---
name: github-pull-request
description: "Pull Request のタイトル・本文テンプレート・マージの扱い。Pull Request を作成・更新するときに使う"
---

# Pull Request ルール

## タイトル

- コミットメッセージと同じ形式: `<type>: <概要>`（`.claude/skills/github-commit/SKILL.md`）
- 複数の type を含む場合は、主目的の type を使う

## 本文

- テンプレート: `.github/pull_request_template.md`。コメントの指示に従って埋める（不要なセクションの削除条件もコメントに記載）
- `gh api` 等で作成する場合もテンプレートの見出し構成に従う

## 運用

- base ブランチ: `master`
- 作成時は必ずドラフトにする（厳守）
- レビューを期待しない間（作業中）はドラフトのままにする
- レビュー可能な状態になった時点で、初めて Ready for review にする
- マージは lanberb が行う。エージェントはマージしない
- レビューの指摘を直したら、同じ Pull Request に追加でコミットする（force push しない）
