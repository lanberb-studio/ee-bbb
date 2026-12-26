---
name: github-issue-and-project-management
description: "GitHub Issue の作成・整理と Project #5 の操作手順（Issueの単位、重複時の削除、ラベル、Status、設計メモ #1 の更新）。Issue を作る・整理する・ラベルを付ける、Project のボードを操作するときに使う"
---

# GitHub Issue / Project 運用ルール

## 1. Issueの単位

- 1 Issue = 1 大項目。小さな作業ごとにIssueを作らない
- 大項目内の論点・作業は、本文の `## 小項目（論点）` にチェックリストで書く
- 大きさは1セッションで扱える程度。作業はIssueごとに新しいセッションで始める

本文テンプレート:

```md
<この大項目で決める・作るもの（1〜2文）>

## 小項目（論点）
- [ ] 論点・作業

## 統合した既存チケット
#xx, #yy（該当部分）
```

`## 統合した既存チケット` は既存チケットを統合したときのみ書く。

## 2. 既存Issueと重複したとき

1. 既存Issueの内容が新Issueの小項目に無ければ、小項目に追記する
2. 追記の有無に関わらず、既存Issueは delete する（close しない）
3. delete には管理者権限が必要。実行できない場合は、対象のIssue番号をlanberbに伝えて削除を依頼する

## 3. ラベル

基準: そのIssueをDoneにするのに必要な行為。1 Issue に1つ。

| ラベル | Doneに必要な行為 |
| --- | --- |
| `architecture` | 設計の議論で決める |
| `design` | デザインツール等でビジュアルを制作する |
| `implementation` | コードを書く |
| `documentation` | 設計メモ等の文書（#1） |

例: タイトルが「デザインの全体設計」でも、Doneに必要なのが議論なら `architecture`。

## 4. Project #5

- Auto-add は無効。Issueを作ったら手動で Project #5 に追加する
- Status: `Backlog` / `In progress` / `Done`。新規は `Backlog`
- #1（設計メモ）はProjectに追加しない

## 5. 設計メモ #1 の更新

大項目Issueを作成・削除したら、#1 の「大項目Issue」一覧を更新する。
