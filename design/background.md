# 背景调研与架构洞察(why,按需读)

本文沉淀设计过程中的调研与洞察。日常写 RFC 不必加载;它是 `methodology.rfc.md`
各决策"依据"的详细出处。

## 1. 四层模型:如何定义 schema + 稳定交给模型

一套文档方法论要能被模型稳定复用,需要四层,缺一层就"实现不够":

| 层 | 作用 | 回答 |
|---|---|---|
| L0 规范 prose | schema 的 why + 规则 | 定义(给人/模型理解) |
| L1 模板骨架 | 可复制的空骨架,模型照填 | 稳定交付:消除跨模型结构漂移 |
| L2 linter / fitness function | 确定性校验结构合规 | 严格定义 + 跨模型兜底 |
| L3 context 指针 | 一行指向 schema+模板+lint | 稳定交付:与模型无关的入口 |

两个关键再表述:
- **"如何定义 schema"**:最严格的定义就是 **linter 规则**——prose 给人读,linter 是可执行、被强制的定义。写 linter 会反过来逼你把 prose 的模糊处精确化。
- **"如何稳定交给模型"**:不是每次把整份 schema 塞进 prompt,而是 **指针 + 模板 + linter 兜底** 三元组,与具体模型无关。

本方法论的落点:L0=本 `design/`;L1=`skill/template.md`;L2=`skill/lint.mjs`;L3=`skill/SKILL.md`(description 常驻)。

## 2. "方法论何时算实现":MADR npm 的启发

MADR(adr.github.io/madr)并非只给一个 markdown 模板,而是配了 **npm 工具链**:
初始化目录、按编号从模板生成 ADR、以及用 **markdownlint** 校验 ADR。模板仍是声明式
markdown,npm 负责"低摩擦产出实例 + 自动检查合规"。

洞察:**一套方法论不是写完 prose 就实现了,而要有「可复制产物」+「自动检查」。**
连 ADR 这种业界标准都不敢只靠 prose。**在 vibe coding 时代这更重要**:你会轮换不同模型,
每个模型漂移方式不同,唯一与模型无关的稳定保证就是一个确定性 linter——模型的"自觉"不是契约。

这正是本方法论必须有 `template.md`(L1)+ `lint.mjs`(L2)的根本理由。

## 3. 为何选 skill 形态(最小上下文)

- skill 的 `description` 是**唯一常驻上下文**的部分;模板/规则/校验器只在模型真正写/审 RFC 时按需加载。
- skill 可把 **指令 + 模板 + linter** 打包成一个自包含、可自校验的能力。
- 全局安装(而非 submodule)贴合"一处维护、各工程共用";设计哲学留 repo、不进 skill,避免给模型增上下文、误导类型。

## 4. 命名之旅与原则

**原则**:给模型读的名字,本身就应是定义——**零查询成本**;重心是"**沟通**",决策是载荷。

- **CEDAR 否决**:缩写要求模型"先理解 CEDAR 再工作",增认知负担。
- **brief 否决**:工程界 **design brief = 开工前的需求 intake,明确"不等同于决策记录"**;
  模型会按此误判文档类型。连通映射:brief/one-pager="这是想法";RFC="请评审";
  design doc/spec="怎么建";**ADR="定了什么、为什么"**;memo=叙事决策文档。
  (注:`technical brief` 反而贴合我们,但 `docs/briefs/` 丢掉限定词仍有误导。)
- **RFC 漂移**(已核对 IETF 口径):连 IETF 都承认 "Request for Comments" 是历史称谓,
  今天多数 RFC 是已定稿标准;公司工程界的 RFC = 对内、开放评审的设计提案。故复用 RFC 取其**现代延伸义**是诚实的。
- **结论**:文档级 = `RFC`(延伸义 + 状态机 → 活文档),决策单元 = `Decision`(ADR 式)。不发明新词 = 认知负担最低。

## 5. vibe-coding 时代调研:三大家族

近年"文档 schema"涌现,但分属三类、解决不同问题:

| 家族 | 代表 | 回答 | 时间方向 | 与本方法论关系 |
|---|---|---|---|---|
| 决策记录 | ADR / MADR / RFD | 为什么这样定 | 回看 | **就是本方法论** |
| spec-driven 构建 | GitHub Spec Kit(constitution/spec/plan/tasks)、AWS Kiro(requirements/design/tasks) | 接下来建什么、怎么拆任务 | 前瞻 | 互补,不同文档 |
| agent 上下文 | AGENTS.md、Cline Memory Bank、llms.txt | 给 AI 喂什么上下文 | 常驻 | 互补 |

**结论**:没有单一 schema 完整覆盖本方法论;最接近的完整形式化是 **MADR**(可借 Decision
Drivers/Confirmation 等槽,处置见 `madr-analysis.md`)。spec-kit/Kiro/Memory-Bank 解决的是
"前瞻构建"与"agent 上下文",是**可另行引入的互补件,不替代** RFC。

**ADR-as-AI-context(context rot)**:业界已观察到——AI 会反复推翻它"不知道为什么"的
既有决策(典型:反复把 Redis 队列"优化"回数据库,因无人记录当初为何迁移)。因此记录"为什么"
与"否决了什么"在 AI 时代价值翻倍,直接支撑 Decision 4。

## 6. 参考(AI 时代)

- GitHub Spec Kit — https://github.com/github/spec-kit
- AWS Kiro(Specs) — https://kiro.dev/docs/specs/
- AGENTS.md — https://agents.md/
- llms.txt(Jeremy Howard) — https://llmstxt.org/
- Cline Memory Bank — https://docs.cline.bot/prompting/cline-memory-bank
- "Decision Records So AI Context Doesn't Rot" — https://dev.to/muhammadalimughal/decision-records-so-ai-context-doesnt-rot-23bf
