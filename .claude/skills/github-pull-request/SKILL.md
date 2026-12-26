---
name: github-pull-request
description: "Pull Request のタイトル・本文テンプレート・マージの扱い。Pull Request を作成・更新するときに使う"
---

# Pull Request ルール

## タイトル

- コミットメッセージと同じ形式: `<type>: <概要>`（`.claude/skills/github-commit/SKILL.md`）
- 複数の type を含む場合は、主目的の type を使う

## 本文

テンプレート:

```md
## 概要
<何を・なぜ変えるか（1〜3文）>

## 変更内容
- <変更点>

## 関連Issue
Closes #xx

## 確認方法
- <確認した内容・手順>
```

- `## 関連Issue`: PR のマージで Issue が完了する場合は `Closes #xx`、一部だけ進める場合は `Refs #xx`。無ければセクションごと省く
- `## 確認方法`: ドキュメントのみの変更なら省く

## 運用

- base ブランチ: `master`
- マージは lanberb が行う。エージェントはマージしない
- レビューの指摘を直したら、同じ PR に追加でコミットする（force push しない）
