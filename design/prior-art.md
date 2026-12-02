# 血统与事实依据(why)

本方法论不是自创,是成熟实践的务实合流。按需阅读;日常写 RFC 不必加载此文件。

## 血统

- **ADR / MADR**(Nygard 2011 / Zimmermann)——决策记录结构。每条决策用 Y-Statement 式
  (决策 + 依据 + 否决备选 + 副作用);MADR 是 ADR 的完整形式化。
- **Oxide RFD(源自 IETF RFC 3)**——状态机驱动文档生命周期。
- **Diátaxis**(Procida)——分离 explanation(为什么)与 reference(是什么);
  "把过程折叠进事实"即把 explanation 收敛为 reference。
- **RFC** 本身——取现代延伸义("对内、开放评审的设计提案"),配状态机成为持续维护的活文档;
  文档级称 RFC,决策单元称 Decision(ADR 式)。

## 已核对原文的事实(非 AI 摘要)

- **Oxide RFD 1** 引 IETF RFC 3:*"Notes are encouraged to be timely rather than polished."*
  RFD 随状态在 branch 迭代、PR 讨论、发布后沉淀。
- **Y-Statement** 原文:*"captures decision context, addressed requirement(s), decision
  outcome, and consequences (good and bad) in a single, structured sentence."*
- **MADR 4.x** `template/adr-template.md`:Consequences 同时写 Good/Bad(坐实"副作用"语义);
  Confirmation 说明如何确认决策落地(本方法论下沉为每个 phase 的"验证")。
- **ADR 四段** Context/Decision/Status/Consequences:多来源一致记载(归纳,非逐字)。
- phase 化交付旁证:GitHub Spec Kit(`tasks.md`)、AWS Kiro(tasks)。

## 关键取舍(why 的凝结)

- **不采用 Decision Drivers**:在"决策为 first class"的轻量格式里与"依据"重叠;其唯一内核
  (权衡)已吸收进"依据"的定义。
- **用"依据"而非"理由"**:该槽真实内容是事实/官方行为/实测结果 + 必要时的权衡,"理由"偏主观。
- **用"副作用"而非"代价"**:取 MADR Consequences 的更宽语义(含新约束、配套义务,不止负面成本)。
- **Confirmation 下沉为 phase 的"验证"**:真实验证单元是 phase,而非单条决策。
- **命名用 RFC,不发明新词**:曾考虑 brief/context/CEDAR,均因给模型增加认知负担或语义
  误导(如 design brief = 需求 intake)而否决。

## 参考

- Nygard, *Documenting Architecture Decisions* (2011) — https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions
- Fowler, *Architecture Decision Record* — https://martinfowler.com/bliki/ArchitectureDecisionRecord.html
- MADR — https://adr.github.io/madr/ · https://github.com/adr/madr
- Zimmermann, *Y-Statements* — https://socadk.github.io/design-practice-repository/artifact-templates/DPR-ArchitecturalDecisionRecordYForm.html
- Zimmermann, *ADR = Any Decision Record? Architecture, Design and Beyond* — https://ozimmer.ch/practices/2021/04/23/AnyDecisionRecords.html
- Oxide, *RFD 1* — https://rfd.shared.oxide.computer/rfd/0001
- Daniele Procida, *Diátaxis* — https://diataxis.fr/
- *Design Docs at Google* — https://www.industrialempathy.com/posts/design-docs-at-google/
