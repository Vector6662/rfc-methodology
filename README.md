# rfc-methodology

一个**研发仓库**,产出一套 RFC(设计决策文档)方法论的**工具链 + Agent Skill**。

设计哲学与方案讨论留在 `design/`,**不随 skill 交付给模型**;交付物(`skill/`)只含清晰
指令、模板与校验器。结构术语用中文(已定),提示/规则用英文(便于各模型/工具)。

## 布局

| 路径 | 作用 |
|---|---|
| `skill/schema.mjs` | **唯一真源**:章节、枚举、槽、提示、规则 |
| `skill/lint.mjs` | 通用校验器(读 `schema.mjs`,零依赖) |
| `skill/template.md` | **由 schema 生成**,勿手改 |
| `skill/review-template.md` | review 文档模板(issue 跟踪式日志;非 schema-lint) |
| `skill/SKILL.md` | 精简入口指令 |
| `scripts/generate-template.mjs` | `schema.mjs` → `skill/template.md` |
| `scripts/install.mjs` | 复制 `skill/` 到各 CLI 的 skill 目录 |
| `test/` | 一致性(模板=生成)+ lint 回归 |
| `design/` | 仓库内部:动机、决策、调研(不交付) |

## 开发

```sh
node scripts/generate-template.mjs   # 改 schema.mjs 后重新生成模板
node --test                          # 模板一致性 + lint 回归
node skill/lint.mjs rfcs/*.md        # 校验 RFC(只校验 rfc-NNN-*.md,其余跳过)
```

命名:RFC 为 `rfcs/rfc-NNN-<slug>.md`,review 为 `rfcs/review-rfc-NNN-<slug>.md`;
linter 按文件名只校验 `rfc-NNN-*.md`,review/草稿以 `⊘` 跳过。

改 `schema.mjs` 是唯一入口;`template.md` 与 `lint.mjs` 都从它派生,一致性由测试守护
(改了 schema 忘了重新生成 → `node --test` 失败,与 mmt 的 dist bundle 一致性测试同套路)。

## 安装为各 CLI 的 skill(复制,非 symlink)

```sh
node scripts/install.mjs             # 装到 Claude Code / OpenCode / Codex
node scripts/install.mjs --dry-run   # 预览目标路径
```

- 目标:`~/.claude/skills/rfc`、`~/.config/opencode/skills/rfc`、`~/.agents/skills/rfc`(Codex;OpenCode 亦兼容读取)。
- Cursor 的全局 skill 路径未确认,暂不纳入。
- 用复制而非 symlink;**改动后需重新运行**以更新各处副本。

## 状态

schema 已 Accepted;暂不版本化(未进入稳定阶段)。设计演进与依据见 `design/`。许可证待定。
