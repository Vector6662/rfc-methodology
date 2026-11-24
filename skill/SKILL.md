---
name: rfc
description: >-
  Write, update, or review an RFC (design-decision document). Use when creating
  or editing any file under the project's rfcs/ directory, recording a design
  decision, or checking an RFC for conformance. Provides a template and a
  zero-dependency linter.
---

# RFC skill

本工程的 RFC(设计决策文档)放在**工程根目录的 `rfcs/`**。本 skill 提供起稿模板与合规校验。

## 怎么用

1. 复制本 skill 的 `template.md` 到 `rfcs/<name>.md`。
2. 照模板填写——**结构与写作规则都写在模板的注释里,此处不复制**(一个事实只写一处)。
3. 校验:`node <此 skill 目录>/lint.mjs rfcs/<name>.md`,修到无 ERROR(WARN 酌情处理)。

就这些。规则细节在 `template.md`,硬性合规项由 `lint.mjs` 保证。
