---
description: ".agents/rules/（ルール）と .agents/skills/（スキル）の作成・改名・削除・更新ルール。ファイル名と書き方は documentation-rules.md に従う"
---

# ルール・スキルの作成ルール

## 共通

- 正本は `.agents/` に置く。どのエージェントからも同じ内容を参照するため
- Claude Code は `.agents/` を自動で読まない。Claude Code 用の読み込み口を下記の方法で用意する
- シンボリックリンクは使わない。Windows では git の設定により、clone 時にリンク先パスを書いたテキストファイルになるため

## ルール

- 置き場所: `.agents/rules/<name>.md`。1ファイル1テーマ
- 冒頭に frontmatter を書く:

  ```md
  ---
  description: "<対象と内容を1文で>"
  ---
  ```

  - `description` は必須。本文に `対象:` の行は書かない
  - `paths` は書かない。Claude Code の `paths` は `.claude/rules/` に置いたルールでのみ有効で、`@パス` 読み込みでは効かないため
- 作成・改名・削除したら、AGENTS.md の「作業別の必読ルール」表を更新する
- 表のパスは `@.agents/rules/<name>.md` の形で書く。Markdownリンクやバッククォートで囲まない
  - 理由: Claude Code は AGENTS.md 内の `@パス` を読み込み指示として扱い、起動時に読み込む。他のエージェントにはパスとして見える

## スキル

1. 正本を `.agents/skills/<name>/SKILL.md` に作る
   - frontmatter に `name` と `description` を書き、本文に手順を書く
   - 補助ファイルは同じフォルダに置き、本文からリンクする
2. Claude Code 用の読み込み口を `.claude/skills/<name>/SKILL.md` に作る（下記テンプレート）
   - Claude Code はここの `name` / `description` でスキルを使うか判断する
3. `name` / `description` を変更したら、正本と読み込み口の両方を同じ内容に更新する

読み込み口のテンプレート:

```md
---
name: <name>
description: <正本と同じ description>
---

@.agents/skills/<name>/SKILL.md

上の読み込みが展開されていない場合は、`.agents/skills/<name>/SKILL.md` を読んで従うこと。
```

- 未検証: スキル本文での `@` 参照の展開（公式ドキュメントはローカルスキルの機能として挙げるが、詳細の記載なし）。最初のスキル作成時に動作を確認し、結果をこのルールに反映する
