# RFC 方法论本身:动机、决策与边界

| | |
|---|---|
| 状态 | Accepted |
| 最后更新 | 2026-11-24 |
| 相关 | `prior-art.md`(血统/事实)、`background.md`(AI 时代调研/架构洞察)、`madr-analysis.md`(MADR 逐节处置)、`../skill/`(交付物) |

> 本文用本方法论自己的 RFC 格式记录它自己(dogfood)。可用 `../skill/lint.mjs` 校验。

## 1. 背景与动机

早期 RFC 把背景、推导过程、反复复评、最终结论、实现状态混写在一起,单份 400–600 行。三类痛:

- 每次改代码都要通读全文找哪里该更新 → 文档漂移。
- 同一个"不做什么"重复申明 3–5 次 → 体积膨胀、没人读。
- "曾担心 X、后来发现 Y"的过程叙述,对后来的读者和模型没有价值。

核心主张:**文档记录"决策"和"事实",不记录"讨论过程";过程折叠进决策与事实。**
目的:给稳定的作者一套固定结构,让多变的模型零学习即可读写——这是人机沟通协议,不是给人看的历史。

## 2. 决策

### Decision 1: 采用六段固定结构

六段:背景 → 决策 → 边界与非目标 → 事实 → 实现状态 → 未决问题。

**依据**:ADR + RFD + Diátaxis 的务实合流(见 `prior-art.md`)。
**否决备选**:自由格式设计文档——无固定结构则无法校验、必然漂移。
**副作用**:作者须按固定骨架起稿(由 `../skill/template.md` 消解)。

### Decision 2: 决策条目用四槽 header,不用表格

每条决策一个 `### Decision N`,含 决策 / 依据 / 否决备选 / 副作用。

**依据**:Y-Statement 句式天然涵盖这四项;Diátaxis——决策是 explanation,用 header/散文,事实才是 reference 用表格(见 `background.md`)。
**否决备选**:表格组织——不适合承载散文长度的"依据"。
**副作用**:无。

### Decision 3: 槽名用"依据"(非"理由")、"副作用"(非"代价")

**依据**:该槽真实内容是可验证事实/官方行为/实测结果 + 必要时的权衡,"理由"偏主观;"副作用"取 MADR Consequences 的更宽语义(含新约束/配套义务,不止负面成本)。详见 `madr-analysis.md` §3.1–3.2。
**否决备选**:理由、因素/driver、事实/facts(各自的否决理由见 `madr-analysis.md` §3.1)。
**副作用**:无。

### Decision 4: 决策正向陈述;"不做什么"归入否决备选或 §3 边界

**依据**:决策是"做什么"的声明。"不选 X"按 X 性质分类:X 是同目标的另一手段 → "否决备选";X 是另一块职责 → §3 边界或重写成正向决策。vibe coding 下记录否定信息价值上升——防止 agent 反复重提已否决方案(context rot,见 `background.md`)。
**否决备选**:把"不做 X"直接写成一条决策——语义倒置,且无法表达"做什么"。
**副作用**:否定信息易分散 → 靠 §3 作为唯一归处收敛。

### Decision 5: 状态机 Draft→Accepted→Implemented→Verified(+Superseded),下沉到 phase

**依据**:源自 ADR status enum 与 Oxide RFD 状态机;区分 Implemented/Verified 用于治"代码完成 ≠ 已验证"的痛点。
**否决备选**:Oxide 的多状态(prediscussion/ideation/discussion/…)——对本场景过重。
**副作用**:需按 phase 维护状态。

### Decision 6: §5 实现状态 = phase 列表,每 phase 自带验证,phase 不重述决策

**依据**:真实验证单元是 phase(可独立验证的增量垂直切片,旁证 Spec Kit/Kiro);MADR 的 Confirmation 内生为每个 phase 的"验证"(见 `madr-analysis.md` §3.3)。
**否决备选**:MADR 决策级 Confirmation 字段——验证粒度与真实工作流不符。
**副作用**:模型常在 phase 里复制决策结论 → 由规则 + linter 拦截。

### Decision 7: 命名沿用 RFC(文档级)+ Decision(单元,ADR 式),不发明新词

**依据**:命名须零查询、自解释;RFC 现代延伸义即"对内、开放评审的设计提案"(漂移证据见 `background.md`),决策内容本质是 ADR。
**否决备选**:CEDAR(缩写增认知负担)、brief(design brief = 需求 intake,语义冲突)、context(过泛)——详见 `background.md`。
**副作用**:RFC 自带"提案/快照"味 → 靠状态机使其成为持续维护的活文档来消解。

### Decision 8: 交付为全局 Agent Skill;skill/ 只放指令+模板+校验器,design/ 存 why

**依据**:skill 的 description 常驻、正文按需加载 = 最小上下文;方法论"实现"必须有可复制产物 + 自动检查(受 MADR npm = 模板 + markdownlint 启发;四层模型见 `background.md`)。
**否决备选**:submodule 引入(用户习惯全局安装);把设计哲学写进 skill(增上下文、误导模型)。
**副作用**:skill 与 design 分置,需靠"引用而非复制"避免重复。

## 3. 边界与非目标

- 只约束各工程根目录 `rfcs/` 下的 RFC,不约束代码注释、README 或提交说明。
- 不强制旧文档立即重写;新文档按本结构,旧文档下次实质修改时顺带收敛。
- 不引入稳定编号、审批流程或重型工具链;保持纯 Markdown + 一个零依赖 linter。
- 设计哲学与方案讨论留在本 `design/`,不随 skill 交付。

## 4. 事实

本 RFC 的事实依据分置(一个事实只写一处):

- 经典血统与已核对原文 → `prior-art.md`
- vibe-coding 时代调研与架构洞察(四层模型、MADR-npm、RFC 漂移、brief 冲突、命名原则、三大家族) → `background.md`
- MADR 4.x 逐节解读与处置 → `madr-analysis.md`

## 5. 实现状态

整体:Implemented

### Phase 1: schema 与模板定义

- 状态:Verified
- 验证:`../skill/template.md` 过 `lint.mjs` 放行(✓)

### Phase 2: 结构校验器

- 状态:Verified
- 验证:`lint.mjs` 对坏样例报 ERROR、对合规模板放行,已自测

### Phase 3: skill 打包与全局安装

- 状态:Implemented
- 验证:`skill/` 三件齐备;全局 symlink 与各工程接入、本仓库首次提交待用户放行

## 6. 未决问题

- 是否为 RFC 引入稳定编号(如 RFC-0001)?当前用文件名。
- 旧 `mmt-btp-iac/docs/rfc-*.md` 的收敛:按"下次实质修改时顺带"进行。
- 全局安装、本仓库远端与提交:待用户放行。
- 许可证待定。
