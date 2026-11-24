# rfc-methodology

一个**研发仓库**,产出一套 RFC(设计决策文档)方法论的**工具链 + Agent Skill**。

设计哲学、方案讨论与依据留在本仓库(`design/`),**不随 skill 交付给模型**;
交付物(`skill/`)只含清晰指令、模板与校验器——模型只拿到"必要的上下文"。

## 布局

| 路径 | 作用 |
|---|---|
| `skill/` | **交付物**。安装为全局 skill 后供任意工程/模型使用 |
| `skill/SKILL.md` | 精简入口指令(指向模板,不复制结构/规则) |
| `skill/template.md` | RFC 模板;结构与写作规则写在注释里,填完即删 |
| `skill/lint.mjs` | 零依赖结构校验器 |
| `design/` | **仓库内部**,不交付:血统、事实依据、MADR 解读、方案讨论 |

## 安装为全局 skill

把 `skill/` 作为名为 `rfc` 的全局 skill 提供给 agent host。例如 OpenCode:

```sh
mkdir -p ~/.config/opencode/skills
ln -s "$PWD/skill" ~/.config/opencode/skills/rfc
```

之后在任意工程里,模型写/审 RFC 时触发 `rfc` skill。RFC 存放于各工程根目录的 `rfcs/`。

## 校验

```sh
node ~/.config/opencode/skills/rfc/lint.mjs rfcs/*.md
```

ERROR 必须修复;WARN 提示过程混入、超长或 phase 重述决策。

## 状态

schema 已 Accepted;设计演进与依据见 `design/`。许可证待定。
