import type { Locale } from '../lib/i18n';

export interface ResearchPlanCopy {
  kicker: string;
  title: string;
  lede: string;
  status: string;
  judgmentsTitle: string;
  judgments: { title: string; text: string }[];
  stackTitle: string;
  stackNote: string;
  stack: { code: string; name: string; object: string; gate: string }[];
  roadmapTitle: string;
  roadmapNote: string;
  phases: { phase: string; name: string; window: string; focus: string; gate: string }[];
  evalTitle: string;
  evalItems: { title: string; text: string }[];
  nearTitle: string;
  nearNote: string;
  nearItems: { code: string; text: string }[];
  milestones: { code: string; text: string }[];
  entryTitle: string;
  entry: string[];
  disclaimer: string;
}

const en: ResearchPlanCopy = {
  kicker: 'Research plan · Hierarchical Embodied RSI',
  title: 'Hierarchical Embodied Recursive Self-Improvement',
  lede: 'Can an embodied system improve how it improves? This plan answers with a hierarchical, capability-by-capability route — where recursive self-improvement is judged by an independent evaluator, not claimed by the system itself.',
  status: 'Plan v1.0 · literature verified to 2026-12 · this is a plan, not a results claim',
  judgmentsTitle: 'Five working judgements',
  judgments: [
    {
      title: 'Two dimensions, not one ladder',
      text: 'Capability strata C1–C6 describe what is improved; autonomy levels A0–A5 describe how much the system decides. A layer is only unlocked when both axes are met.',
    },
    {
      title: 'Layers are verification chains',
      text: 'C2 needs C1 not for perception but for trustworthy verdicts. Every next layer raises the verification standard: program runs → policy succeeds → capability transfers → mechanism is better → research is more efficient → meta-research is judged independently.',
    },
    {
      title: 'No reproducible recursive gain yet',
      text: 'The strongest 2026 embodied self-improvement systems reach at most a single-generation meta-level change, mostly in simulation. The open problem is the experimental infrastructure that can tell whether generation-2 improvers beat generation-1 — not another stronger single-generation system.',
    },
    {
      title: 'Architecture must not be rewritten at C4–C6',
      text: 'Immutable kernel (safety, independent evaluation, permissions, budget, provenance), three control loops (fast / mid / slow) and an artifact graph. C4–C6 edit declarative pipeline definitions and acceptance gates, not the codebase.',
    },
    {
      title: 'Evaluation is the research object',
      text: 'Fixed task families, fixed budget, independent evaluator, planted-bottleneck benchmarks and a multi-generation slope. The core metric is meta-productivity; compute, data, retries and human hours need same-budget controls.',
    },
  ],
  stackTitle: 'Capability stack',
  stackNote: 'C-layer numbers are not a timeline; C0/C1 and the engineering part of C2 can start in parallel. Only autonomy is strictly ordered.',
  stack: [
    { code: 'C0', name: 'Evaluation & infrastructure', object: 'evaluator, provenance, safety, budget', gate: 'verifier fidelity measured: sim-real confusion matrix, agreement κ ≥ 0.9' },
    { code: 'C1', name: 'Embodied foundation', object: 'perception–state–action loop + verifier family', gate: 'G1: κ ≥ 0.9, sim-real deviation < 15 pp, calibrated uncertainty' },
    { code: 'C2', name: 'Experience self-generation', object: 'how experience is produced and selected', gate: 'G2: unattended data loop; data-value rank correlation ≥ 0.6' },
    { code: 'C3', name: 'Skill & capability evolution', object: 'skill representation and library', gate: 'G3: compositional zero-shot, reuse advantage, no forgetting, library hygiene' },
    { code: 'C4', name: 'Learning-mechanism evolution', object: 'data, curriculum, objective, structure, algorithms', gate: 'G4: diagnosis accuracy; mechanism A/B under same budget; transfer across families' },
    { code: 'C5', name: 'Autonomous inquiry', object: 'questions, hypotheses, experiment design', gate: 'G5: problem discovery and knowledge transfer on planted bottlenecks' },
    { code: 'C6', name: 'Research-mechanism self-evolution', object: 'the improver itself', gate: 'G6: multi-generation meta-productivity slope > 0 under same-budget controls and adversarial audit' },
  ],
  roadmapTitle: 'Phased roadmap',
  roadmapNote: 'M0 = 2026-12. Time windows are indicative; gates decide entry, not dates.',
  phases: [
    { phase: 'P1', name: 'Autonomous experience generation', window: 'M0–M6', focus: 'merge the current data tools into an unattended loop', gate: 'G1, G2' },
    { phase: 'P2', name: 'Autonomous capability acquisition', window: 'M5–M14', focus: 'skill discovery, composition, library governance', gate: 'G3' },
    { phase: 'P3', name: 'Autonomous learning optimization', window: 'M12–M24', focus: 'bottleneck diagnosis, declarative improver, mechanism A/B', gate: 'G4' },
    { phase: 'P4', name: 'Autonomous scientific discovery', window: 'M22–M34', focus: 'question discovery, falsifiable experiments, knowledge base', gate: 'G5' },
    { phase: 'P5', name: 'Recursive research improvement', window: 'M32–M48+', focus: 'generation-over-generation evaluation, meta-evaluation', gate: 'G6' },
  ],
  evalTitle: 'Evaluation protocol',
  evalItems: [
    { title: 'R1–R4 metrics', text: 'From task success and generalisation gap, to data efficiency, to mechanism improvement, to research efficiency — each level has its own metric, not just success rate.' },
    { title: 'Improver-as-function', text: 'Treat the improver as a function: fixed task family, fixed initial state, fixed budget B, and measure capability gain per B across generations. The slope must be significantly positive.' },
    { title: 'Planted-bottleneck benchmark', text: 'Insert a known real bottleneck (data coverage / representation / objective / exploration / verification noise) into constructed task families, then score diagnosis, hypothesis and experiment design against ground truth.' },
    { title: 'Same-budget controls', text: 'Six control conditions (compute, data, retries, human hours, seeds, task-family shift) and adversarial audits, so that "more resources" cannot masquerade as self-improvement.' },
  ],
  nearTitle: 'Next 3–6 months',
  nearNote: 'The near-term goal is not RSI, but the ruler that can judge RSI plus a data engine that keeps supplying experience.',
  nearItems: [
    { code: 'W1', text: 'Artifact schema and lineage: TaskSpec, Scene, Program, Episode, Demonstration, Dataset, Model, EvalResult — content hashes and a replayable ledger.' },
    { code: 'W2', text: 'Verifier family: V1 program execution, V2 physical consistency, V3 policy-level success, V4 real-robot probe; measure judgement agreement and the sim-real confusion matrix.' },
    { code: 'W3', text: 'Data value engineering: marginal utility per cost instead of data volume; coverage, failure targeting, verifiability, render fidelity and proxy-training gain.' },
    { code: 'W4', text: 'Failure library and capability diagnosis: structured taxonomy, minimal reproductions, attribution hypotheses, fix attribution.' },
    { code: 'W5', text: 'RSI-Bench v0.1: R1/R2 computation, seed and budget ledger, planted-bottleneck prototype (2 families × 4 bottlenecks).' },
    { code: 'W6', text: 'Declarative improver: data selection, curriculum, training config and acceptance criteria as versioned configuration, so changing the learning mechanism is a config change plus a controlled experiment.' },
  ],
  milestones: [
    { code: 'M1 · week 8', text: 'Unattended end-to-end loop: 5 tasks → dataset → VLA, with one data item fully replayable from the ledger.' },
    { code: 'M2 · week 16', text: 'Fidelity measurable: sim-real confusion matrix on ≥ 3 tasks, κ ≥ 0.9, pseudo-success probe set built.' },
    { code: 'M3 · week 24', text: 'Benchmark v0.1: R1/R2 computed automatically, 2 families × 4 planted bottlenecks, failure library covering ≥ 80% of failed episodes.' },
  ],
  entryTitle: 'Where I start',
  entry: [
    'Current entry point: C2 — merge the embodied program-synthesis and demonstration-generation work into an unattended experience loop, while C0/C1 (verifier family, provenance, safety) are built in parallel.',
    'The first milestone is deliberately not "self-improvement". It is a ruler that can judge self-improvement, plus a data engine that keeps supplying experience — because without verifier fidelity, recursive gain cannot be told apart from more data and compute.',
  ],
  disclaimer: 'This page summarises a working research plan (v1.0, 2026-12). It is a plan and a literature review, not a published result. Related code and notes will be linked here as they become public.',
};

const zh: ResearchPlanCopy = {
  kicker: '研究计划 · 层次化具身 RSI',
  title: '层次化具身递归自我改进',
  lede: '具身系统能否改进它“改进自身”的方式？这份计划给出的是一条分层、逐能力解锁的路线：递归自我改进由独立评测判定，而不是由系统自己宣称。',
  status: '规划 v1.0 · 文献核实至 2026-12 · 这是计划，不是结果声明',
  judgmentsTitle: '五条核心判断',
  judgments: [
    {
      title: '两个维度，不是一条阶梯',
      text: '能力层 C1–C6 描述“被改进的对象”，自主权 A0–A5 描述“系统自己做多少决定”。只有两个维度同时达标，才算真正晋级。',
    },
    {
      title: '层间依赖是验证链',
      text: 'C2 依赖 C1 不是因为需要感知，而是因为需要可信的判定。每上一层，验证标准就升一级：程序跑通 → 策略成功 → 能力可迁移 → 机制更优 → 研究更高效 → 元研究可被独立判定。',
    },
    {
      title: '目前还没有可重复的递归增益',
      text: '2026 年最强的具身自我改进系统，最多达到单代元层改动，且多在仿真中。真正的空白是“能判定第二代改进是否优于第一代”的实验基础设施，而不是再造一个更强的单代系统。',
    },
    {
      title: '架构不能在 C4–C6 被推翻重写',
      text: '不可变内核（安全、独立评测、权限、预算、溯源）+ 三层控制环（快/中/慢）+ 制品图。C4–C6 改的是声明式流水线定义与接受门槛，不是代码库。',
    },
    {
      title: '评测本身就是研究对象',
      text: '固定任务族、固定预算、独立评测、植入式瓶颈基准、多代斜率。核心指标是元生产率；算力、数据、重试、人力都要有同预算对照。',
    },
  ],
  stackTitle: '能力栈',
  stackNote: 'C 层编号不代表时间顺序：C0/C1 与 C2 的工程部分可以并行；真正有严格顺序的只有自主权。',
  stack: [
    { code: 'C0', name: '评测与基础设施', object: '评测器、溯源、安全、预算', gate: '验证器保真度可测：sim-real 混淆矩阵、判定一致率 κ ≥ 0.9' },
    { code: 'C1', name: '具身基础', object: '感知–状态–动作闭环 + 验证器族', gate: 'G1：κ ≥ 0.9，sim-real 偏差 < 15pp，不确定性可校准' },
    { code: 'C2', name: '经验自生成', object: '经验的生产与筛选方式', gate: 'G2：无人值守数据闭环；数据价值秩相关 ≥ 0.6' },
    { code: 'C3', name: '技能与能力进化', object: '技能表示与技能库', gate: 'G3：组合零样本、复用优势、不遗忘、库卫生' },
    { code: 'C4', name: '学习机制进化', object: '数据、课程、目标、结构、算法', gate: 'G4：诊断准确率；同预算机制 A/B；跨任务族迁移' },
    { code: 'C5', name: '自主科学研究', object: '问题、假设、实验设计', gate: 'G5：在植入式瓶颈上发现问题、迁移知识' },
    { code: 'C6', name: '研究机制自我进化', object: '改进器本身', gate: 'G6：同预算对照与对抗审计下，多代元生产率斜率为正' },
  ],
  roadmapTitle: '分阶段路线',
  roadmapNote: 'M0 = 2026-12。时间窗口只是资源规划，是否进入下一阶段由 Gate 决定，不由日期决定。',
  phases: [
    { phase: 'P1', name: '自主经验生成', window: 'M0–M6', focus: '把现有数据工具融合成无人值守闭环', gate: 'G1、G2' },
    { phase: 'P2', name: '自主能力获取', window: 'M5–M14', focus: '技能发现、组合、技能库治理', gate: 'G3' },
    { phase: 'P3', name: '自主学习优化', window: 'M12–M24', focus: '瓶颈诊断、声明式改进器、机制 A/B', gate: 'G4' },
    { phase: 'P4', name: '自主科学发现', window: 'M22–M34', focus: '问题发现、可证伪实验、知识库', gate: 'G5' },
    { phase: 'P5', name: '递归研究改进', window: 'M32–M48+', focus: '代际评测、元评测', gate: 'G6' },
  ],
  evalTitle: '评测协议',
  evalItems: [
    { title: 'R1–R4 四级指标', text: '从任务成功与泛化 gap，到数据效率，到机制改进，到研究效率——每一级有自己的指标，不只是成功率。' },
    { title: '改进算子即函数', text: '把改进器当成函数：固定任务族、固定初始状态、固定预算 B，测每代“能力增量 / B”。跨代斜率必须显著为正。' },
    { title: '植入式瓶颈基准', text: '在构造任务族时植入已知真实瓶颈（数据覆盖 / 表示 / 目标 / 探索 / 验证噪声），用 ground truth 给系统的诊断、假设与实验设计打分。' },
    { title: '同预算对照', text: '算力、数据、重试、人力、种子、任务族迁移六类对照 + 对抗审计，让“更多资源”无法伪装成自我改进。' },
  ],
  nearTitle: '近期 3–6 个月',
  nearNote: '这 6 个月不追求 RSI，而是追求“能判定 RSI 的尺子”，以及能持续供给经验的数据引擎。',
  nearItems: [
    { code: 'W1', text: '制品与溯源：TaskSpec / Scene / Program / Episode / Demonstration / Dataset / Model / EvalResult 八类制品的 schema、内容哈希与可重放账本。' },
    { code: 'W2', text: '验证器族：V1 程序执行、V2 物理一致性、V3 策略级成功、V4 真机探针；测量判定一致率与 sim-real 混淆矩阵。' },
    { code: 'W3', text: '数据价值工程：用“边际效用 / 成本”替代数据量；覆盖率、失败模式针对性、可验证性、渲染保真度、代理训练增益五维打分。' },
    { code: 'W4', text: '失败库与能力诊断：结构化失败分类、最小复现、归因假设、修复回填。' },
    { code: 'W5', text: 'RSI-Bench v0.1：R1/R2 自动计算、种子与预算账本、植入式瓶颈原型（2 个任务族 × 4 类瓶颈）。' },
    { code: 'W6', text: '声明式改进器：把数据选择、课程、训练配置、接受门槛写成可版本化配置，让“改学习机制”= 改配置 + 跑对照。' },
  ],
  milestones: [
    { code: 'M1 · 第 8 周', text: '闭环跑通：5 个任务端到端无人干预产出数据集并训练 VLA，账本能完整重放其中 1 条数据。' },
    { code: 'M2 · 第 16 周', text: '保真度可测：≥ 3 个任务的 sim-real 混淆矩阵，κ ≥ 0.9，伪成功探测集建立。' },
    { code: 'M3 · 第 24 周', text: '基准 v0.1：R1/R2 自动计算，2 族 × 4 类植入瓶颈可用，失败库覆盖 ≥ 80% 失败 Episode。' },
  ],
  entryTitle: '我的切入点',
  entry: [
    '当前切入点是 C2：把具身程序合成与示范生成这两块工作融合成无人值守的经验闭环，同时并行建设 C0/C1（验证器族、溯源、安全）。',
    '第一个里程碑刻意不是“自我改进”，而是“能判定自我改进的尺子”和“能持续供给经验的数据引擎”——因为验证器保真度不够时，递归增益与“更多数据和算力”无法区分。',
  ],
  disclaimer: '本页是研究规划 v1.0（2026-12）的摘要：它是计划与文献综述，不是已发表结果。相关代码与笔记公开后会补充链接。',
};

export const researchPlan: Record<Locale, ResearchPlanCopy> = { en, zh };

export interface ResearchHubCopy {
  kicker: string;
  title: string;
  lede: string;
  cards: { key: 'plan' | 'knowledge'; label: string; title: string; text: string; cta: string }[];
}

export const researchHub: Record<Locale, ResearchHubCopy> = {
  en: {
    kicker: 'Research',
    title: 'Research',
    lede: 'Two threads: a research plan for hierarchical embodied RSI, and the surveys, evaluation frameworks and engineering docs behind it.',
    cards: [
      {
        key: 'plan',
        label: 'Research plan',
        title: 'Hierarchical Embodied RSI',
        text: 'A capability-by-capability route to recursive self-improvement, judged by an independent evaluator rather than self-reported.',
        cta: 'Read the plan',
      },
      {
        key: 'knowledge',
        label: 'Research & knowledge',
        title: 'Six knowledge assets',
        text: 'Reading library, Real-to-Sim survey, value-chain map, evaluation framework, external benchmark alignment, simulation docs.',
        cta: 'Browse knowledge',
      },
    ],
  },
  zh: {
    kicker: '研究',
    title: '研究',
    lede: '两条线：一条是层次化具身 RSI 的研究计划，另一条是支撑它的调研、评测与工程文档。',
    cards: [
      {
        key: 'plan',
        label: '研究计划',
        title: '层次化具身 RSI',
        text: '一条逐能力解锁的路径：递归自我改进由独立评测判定，而不是系统自证。',
        cta: '阅读计划',
      },
      {
        key: 'knowledge',
        label: '研究与知识库',
        title: '六项知识资产',
        text: '论文库、Real-to-Sim 调研、价值链地图、评测框架、外部评测对齐、仿真文档体系。',
        cta: '浏览知识库',
      },
    ],
  },
};
