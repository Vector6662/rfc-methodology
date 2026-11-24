# MADR 解读:可借鉴之处

| | |
|---|---|
| 状态 | Draft |
| 最后更新 | 2026-11-21 |
| 目的 | 逐节解读 MADR 4.x 模板,筛出值得并入本方法论的部分 |

> 本文结论在 2026-11-21 的评审中更新:Decision Drivers 由"借用"改为"不采用"
> (但带来"理由→依据"的命名修正);Confirmation 由"决策级字段"改为"下沉到 phase 化的实现状态"。

## 1. 背景

本方法论(定义见 `methodology.rfc.md`)是独立推导出来的,但调查发现它与 **MADR
(Markdown Architectural Decision Records)** 高度重合。MADR 是 ADR 的完整形式化,
有十余年沉淀。与其自造,不如逐节解读 MADR,把成熟的槽位借过来。

一个前提差异必须先讲清:**MADR 是"一个决策一个文件";本方法论是"一个功能一份 RFC,
内含多条决策"。** 所以我们不照搬 MADR 的文件组织,而是把 MADR 的**单决策结构**
内联成 RFC §2 里的每一条 `## Decision N`。

## 2. MADR 4.x 模板逐节解读

以下结构均来自 `adr/madr` 仓库 `template/adr-template.md` 原文(已核对):

| MADR 元素 | MADR 原意 | 对本方法论的价值 | 处置 |
|---|---|---|---|
| `status`(enum) | proposed/accepted/deprecated/superseded… | 直接支撑我们的状态机 | **借用**,改为 Draft/Accepted/Implemented/Verified/Superseded,并下沉到 phase |
| `date` | 最后更新日期 | = 我们头部的"最后更新" | 已有 |
| `decision-makers` / `consulted` / `informed` | 谁决策、谁被咨询、谁被告知(RACI 式) | 小团队价值有限 | **不采用**,需要时再加 |
| **Context and Problem Statement** | 背景与问题,并"显式界定决策范围" | = 我们的 §1 背景 + §3 边界 | 已有;吸收"显式写范围"的要求 |
| **Decision Drivers** | 做取舍时真正权衡的**力/质量/约束** | 与"依据"重叠,独立成槽得不偿失 | **不采用**,见 §3.1 |
| **Considered Options** | 列出考虑过的选项 | = 我们的"否决备选"的展开形式 | 轻量版保留一行即可 |
| **Decision Outcome** | `Chosen option: "X", because …` | = 我们的"决策 + 依据" | 已有 |
| **Consequences(Good & Bad)** | 决策带来的正面**和**负面后果 | **直接佐证"副作用"而非"代价"** | **借用语义**,见 §3.2 |
| **Confirmation** | 如何确认决策被正确实现(fitness function) | 验证单元应是 phase,而非决策 | **下沉**到 phase 化的实现状态,见 §3.3 |
| **Pros and Cons of the Options** | 每个选项的逐条优缺点 | 重量级,多数决策不需要 | **不采用**(默认) |
| **More Information** | 链接、补充 | = 我们的 §4 事实 + §5 相关 | 已有 |

## 3. 三个评审结论

### 3.1 Decision Drivers —— 不采用,但带来"依据"命名修正

**不采用。** 在"决策为 first class"的轻量格式里,Decision Drivers 和每条决策的理由槽
高度重叠,只有在"多候选 × 多评分维度"的重型决策里才值回成本——那不是本方法论的场景。
独立成槽会增加一个与理由抢地盘的字段,违背精简初衷。

**但它暴露了一个命名问题:原"理由"槽名不副实。** 该槽的真实定义是
"可验证事实 / 官方行为 / 实测结果(+必要时的权衡)",而"理由"偏主观说辞,覆盖不准。

修正:将每条决策的槽 **`理由` → `依据`**,定义为:
*本决策所依赖的可验证事实 / 官方行为 / 实测结果(引用 §4 事实);
若是权衡取舍,写明在哪些维度上权衡。*

- 不用"因素/driver":那是刚否掉的 drivers 语义(评价维度),复用会混淆。
- 不用"事实/facts":太窄,且与 §4 撞名;判断型决策的依据是权衡而非单一事实。
- "依据"与 §4"**事实**"形成干净包含关系:每条决策的「依据」= §4 的一个引用 + 必要时的权衡。
  这样也把 Drivers 唯一有价值的内核(权衡)吸收进了"依据"的定义,无需独立字段。

### 3.2 Consequences:坐实"副作用"的语义

MADR 原文要求两面都写:`* Good, because …` / `* Bad, because …`。

这正是"副作用"优于"代价"的权威依据:MADR 的 Consequences 覆盖
**正面效应 + 负面成本 + 新增约束**,比纯负面的"代价"准确。本方法论的"副作用"槽
采用这个更宽的语义:*这个决策带来的、你必须知道的后续效应——新成本、新约束,
或必须配套做的事。* 允许但不强制同时列正负;至少写出需要警惕的那一面。

### 3.3 Confirmation —— 不作决策级字段,下沉到 phase 化的实现状态

MADR 把 Confirmation(如何确认决策被正确实现)挂在**决策**上。但本方法论真实的
验证单元是 **phase**:方案定了之后,与模型把任务拆成一个个**可独立验证的 phase**
(增量垂直切片 / 里程碑交付,对应 Spec Kit 的 tasks、Kiro 的 tasks)。

因此不引入决策级 Confirmation 字段,而是**把 §5 实现状态从散文改造成 phase 列表**,
每个 phase 自带状态 + 验证:

```markdown
## 5. 实现状态
整体:Implemented

### Phase 1:<独立可验证的目标>
- 状态:Verified
- 验证:<判据 / 测试 / 真实链路>   ← Confirmation 内生于此

### Phase 2:<目标>
- 状态:Implemented
- 验证:<判据>
```

收益:

1. Confirmation 不再是悬空免责句,而是每个 phase "可独立验证"所必需的验收标准。
2. 状态机从整份 RFC **下沉到 phase**:Accepted→Implemented→Verified 按 phase 独立推进,
   整份 RFC 状态 = 各 phase 聚合。精确表达"代码完成 ≠ 已验证"的痛点。
3. 文档结构 = 工作流结构(决策 → 拆 phase → 逐个实现验证)。

注意:phase 只写"如何实现、如何验证",**严禁重述决策的 what/why**——在每个 phase 里
反复复制决策内容是常见的模型失误,必须显式禁止;小 RFC 一个 phase 即可,不硬凑。

## 4. 结论

从 MADR 得到的三条处置:

1. **Decision Drivers —— 不采用**;但据此把决策槽"理由"更名为"**依据**",
   并在其定义中吸收"权衡"这一内核。
2. **Consequences(Good & Bad)语义 —— 借用**,坐实"副作用"槽的定义。
3. **Confirmation —— 下沉**为 phase 化实现状态里每个 phase 的"验证",不单设字段。

不采用:MADR 的一决策一文件组织、decision-makers/consulted/informed 元数据、
默认展开的 Pros and Cons。

## 5. 事实

- MADR 4.x 模板原文(逐字核对):`adr/madr` 仓库 `template/adr-template.md`。
  关键节:status enum、Context and Problem Statement、Decision Drivers、
  Considered Options、Decision Outcome、Consequences(Good/Bad)、Confirmation、
  Pros and Cons of the Options、More Information。
- MADR 项目主页:https://adr.github.io/madr/
- MADR 仓库:https://github.com/adr/madr
- phase 化交付的旁证:GitHub Spec Kit(`tasks.md`)、AWS Kiro(tasks)。
