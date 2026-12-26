---
name: naming-convention
description: "ファイル・ディレクトリ・コード識別子・ブランチの命名規則。ファイルやブランチを作る・名前を付けるときに従う"
---

# 命名規則

## ファイル・ディレクトリ

| 対象 | 形式 | 例 |
| --- | --- | --- |
| Reactコンポーネント | PascalCase。ファイル名 = コンポーネント名 | `BlogList.tsx` |
| CSS Modules | コンポーネントと同名 + `.module.css` | `BlogList.module.css` |
| フック | `use` + PascalCase | `useTheme.ts` |
| その他の TS モジュール | camelCase | `apiRouter.ts` |
| ディレクトリ | kebab-case（コンポーネント単位のディレクトリは PascalCase） | `features/blog/`、`unit/Button/` |
| 画像等のアセット | snake_case | `arrow_left.svg` |
| ドキュメント・ルール・スキル | kebab-case の英語。コンテキストが無くても内容が推測できる名前 | `naming-convention.md`、`github-pull-request/` |

## 共通

- 略語を使わない（例: `pr` ではなく `pull-request`、`btn` ではなく `button`）。広く定着した語（`id`、`url`、`api`、`html`、`css` 等）は可

## コード識別子

| 対象 | 形式 | 例 |
| --- | --- | --- |
| 変数・関数 | camelCase | `listImages` |
| コンポーネント・型・インターフェース | PascalCase | `BlogList`、`ThemeMode` |
| モジュール直下の定数 | UPPER_SNAKE_CASE | `GLOBAL_TRANSITION_DURATION` |
| boolean | `is` / `has` / `can` で始める | `isOpen` |

## ブランチ

- 形式: `<type>/<Issue番号>-<kebab-case の概要>`（`<type>` は `.claude/skills/github-commit/SKILL.md` と同じ）
- 例: `feat/27-ssr-entry`
- Issue が無い場合は `<type>/<概要>`
- Claude Code のクラウド環境など、ブランチ名が指定される環境ではその指定に従う
