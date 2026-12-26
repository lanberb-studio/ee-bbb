---
name: rules-and-skills-authoring-rules
description: ".claude/rules/（ルール）と .claude/skills/（スキル）の作成・改名・削除・更新ルール。ファイル名と書き方は documentation-rules.md に従う"
paths:
  - ".claude/rules/**/*.md"
  - ".claude/skills/**/*.md"
---

# ルール・スキルの作成ルール

## 使い分け

- ルール: 常に、または特定ファイルを扱うときに守る決まり。起動時か該当ファイルを扱うときに自動で読み込まれる
- スキル: 特定の作業の手順。呼び出されたとき、または Claude が関連すると判断したときだけ読み込まれる
- 判断基準: 作業をするときにだけ必要な手順・決まり（コミット、Pull Request、Issue 操作等）はスキル。どの作業でも、または特定ファイルを扱う間は常に守る決まり（命名、ドキュメントの書き方等）はルール

## frontmatter（ルール・スキル共通）

[Agent Skills 仕様](https://agentskills.io/specification) の形式で書く。

| フィールド | 必須 | 制約 |
| --- | --- | --- |
| `name` | ○ | 64文字以内。小文字英数字とハイフンのみ。先頭・末尾のハイフン、連続ハイフン不可。ルールはファイル名（拡張子なし）、スキルはフォルダ名と一致させる |
| `description` | ○ | 1024文字以内。何をするか・いつ使うかを書く |
| `paths` | ルールのみ・任意 | Claude Code の形式。下記参照 |

- スキルは Claude Code の追加フィールド（`allowed-tools` 等）も使える。必要な場合のみ書く

## ルール

- 置き場所: `.claude/rules/<name>.md`。1ファイル1テーマ
- `paths`:
  - 特定のファイルを扱うときだけ必要なルールに書く。無いルールは起動時に毎回読み込まれる
  - 値は glob パターンのリスト。リポジトリルートからの相対パスで、引用符で囲む
  - Claude が該当ファイルを Read・Write・Edit したときに読み込まれる。`sed -i` 等のシェルでの変更では読み込まれない
  - 例:

    ```yaml
    paths:
      - "src/**/*.{ts,tsx}"
      - "docs/**/*.md"
    ```

## スキル

- 置き場所: `.claude/skills/<name>/SKILL.md`
- 補助ファイルは同じフォルダに置き、`SKILL.md` から相対パスでリンクする
- `SKILL.md` は500行以内。長い参考資料は補助ファイルに分ける
