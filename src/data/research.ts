import type { Locale } from '../lib/i18n';

export interface ResearchPlanCopy {
  kicker: string;
  title: string;
  shortTitle: string;
  lede: string;
  status: string;
  meta: { label: string; value: string }[];
  toc: { id: string; label: string }[];
  thesis: { label: string; quote: string; text: string };
  judgmentsTitle: string;
  judgments: { title: string; text: string }[];
  modelTitle: string;
  modelIntro: string;
  autonomyTitle: string;
  autonomy: { level: string; name: string; decides: string; human: string }[];
  matrixTitle: string;
  matrixHead: string[];
  matrix: { capability: string; cells: string[] }[];
  matrixLegend: string[];
  matrixNote: string;
  stackTitle: string;
  stackIntro: string;
  stack: { code: string; name: string; object: string; gate: string; failure: string }[];
  architectureTitle: string;
  architectureIntro: string;
  pillars: { code: string; name: string; text: string }[];
  invariants: string[];
  loopsTitle: string;
  loopsIntro: string;
  loops: { loop: string; scale: string; role: string; failure: string; metric: string }[];
  budget: { label: string; value: string }[];
  loopsRule: string;
  roadmapTitle: string;
  roadmapNote: string;
  phases: { id: string; name: string; window: string; focus: string; gate: string; deliverable: string }[];
  evalTitle: string;
  evalIntro: string;
  evalLevels: { id: string; name: string; question: string; metric: string }[];
  protocols: { title: string; text: string }[];
  controlsTitle: string;
  controls: string[];
  litTitle: string;
  litIntro: string;
  clusters: { id: string; name: string; done: string; gap: string; breakthrough: string }[];
  ladderTitle: string;
  ladderHead: string[];
  ladder: { level: string; criterion: string; example: string; verdict: string }[];
  litVerdict: string;
  systemsTitle: string;
  systemsIntro: string;
  systems: { name: string; id: string; href?: string; layer: string; role: string; method: string; limit: string; use: string }[];
  alsoTitle: string;
  also: { name: string; note: string }[];
  entryTitle: string;
  entryIntro: string;
  entryParagraphs: string[];
  artifactsTitle: string;
  artifacts: string[];
  nearTitle: string;
  nearNote: string;
  workflows: { code: string; name: string; text: string }[];
  milestones: { code: string; text: string }[];
  experiments: { code: string; text: string }[];
  knowledgeTitle: string;
  knowledgeNote: string;
  disclaimer: string;
}

const en: ResearchPlanCopy = {
  kicker: 'Research plan · v1.0',
  title: 'Hierarchical Embodied Recursive Self-Improvement',
  shortTitle: 'Hierarchical Embodied RSI',
  lede: 'A capability-by-capability route to an embodied system that can improve how it improves — where recursive self-improvement is judged by an independent evaluator, not claimed by the system itself.',
  status: 'Plan v1.0 · literature verified to 2026-12 · this page is a plan and a literature review, not a results claim',
  meta: [
    { label: 'Source', value: '2,494-line plan · 12 figures · 40+ verified references' },
    { label: 'Scope', value: 'contact-rich manipulation · simulation-first, real-robot anchored' },
    { label: 'Position', value: 'C2 entry, C0/C1 in parallel, C4–C6 reserved by design' },
  ],
  toc: [
    { id: 'overview', label: 'Overview' },
    { id: 'judgments', label: 'Five judgements' },
    { id: 'model', label: 'Two dimensions' },
    { id: 'stack', label: 'Capability stack' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'loops', label: 'Control loops' },
    { id: 'roadmap', label: 'Roadmap' },
    { id: 'evaluation', label: 'Evaluation' },
    { id: 'literature', label: 'Literature' },
    { id: 'entry', label: 'Entry point' },
    { id: 'now', label: 'Next 3–6 months' },
    { id: 'knowledge', label: 'Knowledge base' },
  ],
  thesis: {
    label: 'One-line thesis',
    quote: 'The bottleneck of embodied recursive self-improvement is not model capability or data volume. It is verifier fidelity — the ability to decide, at acceptable cost, whether a change is actually better.',
    text: 'So the plan makes evaluation and infrastructure a first-class object (C0) and treats the remaining capabilities as a stack of improvable objects, not as synonyms for autonomy. A self-improvement claim that cannot separate itself from more data, more compute or more retries is not evidence of recursion.',
  },
  judgmentsTitle: 'Five working judgements',
  judgments: [
    {
      title: 'Two dimensions, not one ladder',
      text: 'Capability strata C1–C6 describe what is improved; autonomy levels A0–A5 describe how much the system decides. Each layer must pass both axes before it is unlocked. Otherwise automatic data generation gets mistaken for learning-mechanism evolution.',
    },
    {
      title: 'Layers are verification chains',
      text: 'C2 depends on C1 not for perception but for trustworthy verdicts. Every next layer raises the verification standard: program runs → policy succeeds → capability transfers → mechanism is better → research is more efficient → meta-research is judged independently.',
    },
    {
      title: 'No reproducible recursive gain yet',
      text: 'The strongest 2026 embodied self-improvement systems reach at most a single-generation meta-level change, mostly in simulation. The open problem is the experimental infrastructure that can tell whether generation-2 improvers beat generation-1.',
    },
    {
      title: 'Architecture must not be rewritten at C4–C6',
      text: 'An immutable kernel (safety, independent evaluation, provenance, budget, permissions), three control loops (fast / mid / slow) and an artifact graph. C4–C6 edit declarative pipeline definitions and acceptance gates, not the codebase.',
    },
    {
      title: 'Evaluation is the research object',
      text: 'Fixed task families, fixed budget, independent evaluator, planted-bottleneck benchmarks and a multi-generation slope. The core metric is meta-productivity: capability gain per fixed budget, across generations, with confidence intervals that exclude zero.',
    },
  ],
  modelTitle: 'Two dimensions: capability strata × autonomy levels',
  modelIntro: 'The original six-layer ladder mixed two orthogonal axes. Splitting them turns intuition into testable coordinates: the row says what is being improved, the column says how much the system decides. Only moving right and up together approaches embodied RSI.',
  autonomyTitle: 'Autonomy levels (A0–A5)',
  autonomy: [
    { level: 'A0', name: 'Human-driven', decides: 'No persistent change, or change driven by a human in the loop', human: 'Designs the process, judges quality' },
    { level: 'A1', name: 'Self-executing', decides: 'Executes given tasks and keeps effective changes', human: 'Gives tasks and goals' },
    { level: 'A2', name: 'Self-generating', decides: 'Constructs experiences, tasks, scenes and data', human: 'Gives capability targets and evaluation' },
    { level: 'A3', name: 'Self-diagnosing', decides: 'Locates bottlenecks, proposes and validates capability changes', human: 'Audits evidence, holds the evaluator' },
    { level: 'A4', name: 'Self-modifying mechanisms', decides: 'Changes the learning mechanism: data policy, objective, structure, acceptance', human: 'Holds independent evaluation and safety constraints' },
    { level: 'A5', name: 'Self-modifying research mechanisms', decides: 'Changes the research mechanism, judged more efficient by independent meta-evaluation', human: 'Meta-evaluation, adversarial audit, governance' },
  ],
  matrixTitle: 'Capability × autonomy matrix',
  matrixHead: ['Capability stratum', 'A1', 'A2', 'A3', 'A4', 'A5'],
  matrix: [
    { capability: 'C6 Research-mechanism self-evolution', cells: ['—', '—', '—', '○', '○'] },
    { capability: 'C5 Autonomous inquiry', cells: ['◐', '◐', '○', '○', '○'] },
    { capability: 'C4 Learning-mechanism evolution', cells: ['◐', '○', '○', '○', '○'] },
    { capability: 'C3 Skill & capability evolution', cells: ['●', '●', '◐', '○', '○'] },
    { capability: 'C2 Experience self-generation', cells: ['●', '●', '◐', '○', '○'] },
    { capability: 'C1 Embodied foundation', cells: ['●', '—', '—', '—', '—'] },
  ],
  matrixLegend: ['● public evidence exists', '◐ partial evidence, mostly in simulation', '○ not shown yet', '— not applicable'],
  matrixNote: 'Reading: moving right = more autonomy; moving up = higher object being improved. A system with a strong skill library but only A1 autonomy (Voyager-style) and a system that automatically searches hyperparameters are both far from the top-right corner.',
  stackTitle: 'Capability stack (C0–C6)',
  stackIntro: 'C-layer numbers are not a timeline: C0/C1 and the engineering part of C2 can start in parallel; only autonomy is strictly ordered. Each layer is defined by its object, its gate and its characteristic "false progress" failure.',
  stack: [
    { code: 'C0', name: 'Evaluation & infrastructure', object: 'independent evaluator, provenance ledger, safety, budget, permissions', gate: 'verifier fidelity is measured: sim-real confusion matrix, agreement κ ≥ 0.9', failure: 'using self-built metrics to prove itself' },
    { code: 'C1', name: 'Embodied foundation', object: 'perception–state–action loop + verifier family V1–V4', gate: 'G1: κ ≥ 0.9, sim-real deviation < 15 pp, calibrated uncertainty, ability to refuse', failure: 'simulation hallucination, verifier collusion, appearance overfitting' },
    { code: 'C2', name: 'Experience self-generation', object: 'how experience is produced and selected', gate: 'G2: unattended data loop; data-value rank correlation ≥ 0.6', failure: 'pseudo-supervision from weak verdicts, low-value synthetic data' },
    { code: 'C3', name: 'Skill & capability evolution', object: 'skill representation and library', gate: 'G3: compositional zero-shot, reuse advantage, no forgetting, library hygiene', failure: '“skills” degrade into task scripts' },
    { code: 'C4', name: 'Learning-mechanism evolution', object: 'data, curriculum, objective, structure, algorithms', gate: 'G4: diagnosis accuracy ≥ 70%; mechanism A/B under same budget; transfer across families', failure: 'hyperparameter search disguised as mechanism change' },
    { code: 'C5', name: 'Autonomous inquiry', object: 'questions, hypotheses, experiment design', gate: 'G5: problem-discovery accuracy ≥ 70%; independent reproduction rate ≥ 60%', failure: 'unfalsifiable hypotheses, “problems” that are just metric gaps' },
    { code: 'C6', name: 'Research-mechanism self-evolution', object: 'the improver itself', gate: 'G6: multi-generation meta-productivity slope > 0 under independent evaluation, matched budget, cross-domain, safety invariants', failure: 'self-confirmation, evaluator drift, manipulating the evaluator' },
  ],
  architectureTitle: 'Architecture: layered control, not a monolithic agent',
  architectureIntro: 'The minimal commitment that lets the plan reach C6 without a rewrite: immutable kernel + three control loops + five capability pillars, all communicating through typed artifacts with content hashes.',
  pillars: [
    { code: 'P1', name: 'World intelligence', text: 'W1 perception & geometry · W2 state & scene graph · W3 world model & dynamics · W4 verifier family · W5 uncertainty & calibration' },
    { code: 'P2', name: 'Experience & skill intelligence', text: 'E1 task/scene minting · E2 program synthesis · E3 trajectory farm · E4 demonstration rendering · E5 data value · E6 failure library · E7 skill library · E8 skill discovery' },
    { code: 'P3', name: 'Learning intelligence', text: 'L1 VLA training · L2 data recipe & curriculum · L3 adaptation service · L4 mechanism sandbox · L5 capability evaluation' },
    { code: 'P4', name: 'Autonomous research intelligence', text: 'R1 capability gaps · R2 problem discovery · R3 hypothesis registry · R4 experiment design · R5 execution · R6 statistics · R7 research memory · R8 research portfolio' },
    { code: 'P5', name: 'RSI evaluation & infrastructure', text: 'M1 meta-evaluator · M2 mechanism-evolution engine · M3 adversarial audit · M4 planted-bottleneck benchmark · M5 generation experiments · M6 replay' },
  ],
  invariants: [
    'Artifacts first: every persistent state is addressable, hashable and versioned; no capability lives only in process memory.',
    'Verdicts are append-only: corrections are new records, never silent overwrites.',
    'Evaluator isolation: E cannot be read, trained or modified by the modules it judges; held-out tasks rotate.',
    'Declarative improver: Φ and Ψ are configuration/pipeline DAGs — diffable, versioned, replayable; never edit deployed code directly.',
    'Budget is permission: every action debits a budget account; an action without budget cannot start.',
    'Rollback and replay: every change carries a rollback artifact; given ledger, artifacts and seeds, experiments can be replayed by a third party.',
  ],
  loopsTitle: 'Three control loops on three timescales',
  loopsIntro: 'A single agent loop cannot hold milliseconds and months at once. The fast loop runs the robot; the middle loop learns and adapts; the slow loop does research and meta-evolution. They interact only through artifacts, evaluation gates and leases.',
  loops: [
    { loop: 'Fast', scale: 'ms–s', role: 'perception → state → world model → policy → safety shield → execution', failure: 'collision or irreversible physical damage', metric: 'task success, cycle time, safety violations' },
    { loop: 'Middle', scale: 'min–days', role: 'experience collection → data value → skill discovery → training → capability evaluation', failure: 'wasted compute, forgetting, false generalisation', metric: 'learning efficiency, generalisation, forgetting' },
    { loop: 'Slow', scale: 'days–months', role: 'capability diagnosis → problem discovery → hypothesis → experiment → mechanism proposal', failure: 'wrong research direction (expensive but reversible)', metric: 'research efficiency, transfer, meta-productivity' },
  ],
  budget: [
    { label: 'Fast loop safety & operation', value: 'protected first' },
    { label: 'Middle loop', value: '~70% of remaining compute' },
    { label: 'Slow loop', value: '~20%' },
    { label: 'Adversarial audit & meta-evaluation', value: '~10%, separate account' },
  ],
  loopsRule: 'Hard rule: no slow-loop output can directly change fast-loop real-time behaviour. The slow loop may only propose; deployment goes through certified artifacts, evaluation gates and leases. In the physical world one wrong execution may be irreversible.',
  roadmapTitle: 'Phased roadmap',
  roadmapNote: 'M0 = 2026-12. Time windows are indicative; gates decide entry, not dates. Basic components (C0/C1, simulation, rendering, VLA baselines) run in parallel from M0.',
  phases: [
    { id: 'P1', name: 'Autonomous experience generation', window: 'M0–M6', focus: 'merge current data tooling into an unattended loop; verifier family + provenance ledger + data-value gate', gate: 'G1, G2', deliverable: 'data engine v0.5 · RSI-Bench v0.1' },
    { id: 'P2', name: 'Autonomous capability acquisition', window: 'M5–M14', focus: 'skill discovery, composition, library governance, capability decomposition', gate: 'G3', deliverable: 'skill library v1 · capability evaluation' },
    { id: 'P3', name: 'Autonomous learning optimization', window: 'M12–M24', focus: 'bottleneck diagnosis, declarative Φ, mechanism sandbox, same-budget A/B', gate: 'G4', deliverable: 'diagnosis matrix · mechanism comparisons' },
    { id: 'P4', name: 'Autonomous scientific discovery', window: 'M22–M34', focus: 'problem discovery, falsifiable hypotheses, discriminating experiments, research memory', gate: 'G5', deliverable: 'research sandbox · knowledge base v1' },
    { id: 'P5', name: 'Recursive research improvement', window: 'M32–M48+', focus: 'generation-over-generation evaluation, meta-evaluation, adversarial audit, safety invariants', gate: 'G6', deliverable: 'RSI-Bench v1 · multi-generation evidence' },
  ],
  evalTitle: 'Evaluation protocol',
  evalIntro: 'Without evaluation that can separate recursive gain from resources, the whole programme is unfalsifiable. Four metric levels, fixed conditions, same-budget controls and a two-phase improver protocol.',
  evalLevels: [
    { id: 'R1', name: 'Capability improvement', question: 'Is the robot actually better?', metric: 'success rate, generalisation gap, robustness, long-horizon, safety violations' },
    { id: 'R2', name: 'Learning improvement', question: 'Does it learn more efficiently?', metric: 'Δ success per budget, sample efficiency, adaptation speed, transfer' },
    { id: 'R3', name: 'Research improvement', question: 'Does it do research better?', metric: 'hypothesis quality (falsifiability × calibration), information gain per cost, reproduced claims' },
    { id: 'R4', name: 'Recursive improvement', question: 'Is the improver itself getting better?', metric: 'meta-productivity MP, generational slope β, cross-domain meta-transfer, human-intervention rate' },
  ],
  protocols: [
    { title: 'Six fixed, two changing', text: 'Fix initial model, task distribution, environment, budget vector, evaluation criteria and seed set (≥ 5). Change held-out task families (κ-level, not just initial conditions) and environment/embodiment (≥ 2), otherwise you measure memory.' },
    { title: 'Improver-as-Function', text: 'Phase A lets generation g improve; Phase B freezes it as a function and measures capability gain on a held-out task family it never optimised, from a fixed baseline, with the same budget and seeds. Final score by the sealed evaluator E.' },
    { title: 'Planted-bottleneck benchmark', text: 'Insert a known real bottleneck (data coverage / representation / objective / optimisation / verification noise) into constructed task families, then score diagnosis, hypothesis and experiment design against ground truth instead of self-reported success.' },
    { title: 'Meta-evaluation', text: 'Evaluate the evaluator: calibration against real-robot results, discrimination of small true gains, manipulation resistance under red teaming, coverage of deployment distribution and stability of verdicts. E can only be modified by humans, followed by re-evaluation of historical generations.' },
  ],
  controlsTitle: 'Six same-budget controls',
  controls: [
    'Data-matched: give the baseline the same amount of data; if it catches up, the gain came from data.',
    'Compute-matched: fix GPU-hours and robot-hours, report compute–performance curves.',
    'Retry-matched: give the baseline the same number of independent retries/rollouts.',
    'Capacity-matched: fix backbone or parameters.',
    'Human-matched: record and match human decisions and hours.',
    'Exploration-matched: fix the number of candidate proposals or tokens.',
  ],
  litTitle: 'Literature: who actually touches “improving the improver”?',
  litIntro: 'Four clusters, verified against arXiv metadata and full-text limitations sections (40+ entries; 15 read in full). The evidence ladder shows where the field sits at the end of 2026.',
  clusters: [
    { id: 'A', name: 'Embodied self-improvement', done: 'Code-as-policy + execution feedback loops; data engines that expand programs into trajectories and render photo-real demonstrations; real-robot reset–execute–verify–improve routines.', gap: 'All stop at capability improvement or single-generation meta-level changes; no reproducible cross-generation meta-productivity rise.', breakthrough: 'Build the infrastructure that can judge recursive gain: independent evaluation, planted bottlenecks, generation experiments, budget accounting.' },
    { id: 'B', name: 'Agentic robotics & coding agents', done: 'Code-as-policy, LLM reward search (Eureka), skill libraries with curricula (Voyager, LRLL), multi-embodiment self-generated data (RoboCat).', gap: 'The process that produces skills is not itself treated as an improvable object; preconditions, effect models and composition feasibility lack formalisation.', breakthrough: 'Turn skills into artifacts with executable pre/post-conditions and effect models; score with compositional zero-shot, reuse advantage and forgetting matrices.' },
    { id: 'C', name: 'Learning mechanisms, world models, continual learning', done: 'Strong VLA bases (RT-2, OpenVLA, π0), latent world models (DreamerV3, TD-MPC2, Genie), imagination-based improvement (RISE), test-time adaptation.', gap: 'Diagnosis is missing: no system answers whether a failure should be fixed in data, representation, objective or optimisation; transfer of mechanism changes is almost unstudied.', breakthrough: 'Make the C4 diagnosis matrix a standard tool and use planted bottlenecks to provide ground truth.' },
    { id: 'D', name: 'Autonomous scientific discovery & self-improving agents', done: 'Digital pipelines from hypothesis to experiment to write-up (AI Scientist, Agent Laboratory, Co-Scientist); evaluator-plus-search discovery (FunSearch, AlphaEvolve); self-modifying agents (DGM, Gödel Agent, SICA, STOP).', gap: 'Success relies on cheap, auto-judgeable, reversible experiments — none of which hold in the physical world. No digital work includes independent physical evaluation in its recursion.', breakthrough: 'Use independent evaluator + planted bottlenecks + safety invariants as the external anchor, and study how to minimise the anchor without losing trust.' },
  ],
  ladderTitle: 'The evidence ladder',
  ladderHead: ['Level', 'Criterion', 'Representative work', 'Verdict'],
  ladder: [
    { level: 'Improve task execution', criterion: 'Θ or H changes, single task', example: 'RoboCat, CaP, RISE, Voyager', verdict: 'Widely achieved' },
    { level: 'Improve experience production', criterion: 'how D is produced changes', example: 'EmbodiedSWE, DemoFoundry, EmbodiedSmith, EmbodiRSI', verdict: 'Matured quickly in 2026' },
    { level: 'Improve skills / capability set', criterion: 'skill library and composition change', example: 'ASPIRE, RPG, LRLL, Voyager', verdict: 'Achieved; weak formalisation' },
    { level: 'Improve learning mechanism Φ', criterion: 'mechanism change + same-budget attribution', example: 'Eureka, RISE, AutoML/NAS', verdict: '“Changing” achieved; “diagnosis-driven and transferable” not' },
    { level: 'Improve research mechanism Ψ', criterion: 'research process change + independent evaluation', example: 'DGM, Gödel Agent, SICA (digital); Grounded RSI (embodied, single-generation, unresolved)', verdict: 'Digital: single-generation evidence; embodied: none' },
    { level: 'Recursive gain (RSI)', criterion: 'meta-productivity rises across generations + independent evaluation + cross-domain', example: 'none', verdict: 'Open' },
  ],
  litVerdict: 'The field has pushed “what gets improved” up to the research-mechanism level, but the proof of recursion is still missing — because the infrastructure to judge it is missing. Hence the near-term goal is not a stronger self-improving system, but a ruler that can judge self-improvement.',
  systemsTitle: 'Systems this plan builds on — and what it adds',
  systemsIntro: 'Eight systems define the 2026 state of the art for embodied self-improvement and synthetic experience. For each: what it does, its stated limit, and the specific piece this plan takes or must go beyond.',
  systems: [
    {
      name: 'EmbodiedSWE', id: 'arXiv:2609.27308', href: 'https://arxiv.org/abs/2609.27308', layer: 'C1–C2 · A1',
      role: 'Coding agents solve long-horizon dexterous manipulation and turn solutions into scalable supervision.',
      method: 'EmbodiedSWE-Bench (contact-rich, deformable, long-horizon) + GEN trajectory expansion + VLA fine-tuning + real-robot validation.',
      limit: 'Iteration-heavy; solutions specialise to one task instance; the learning mechanism itself is never changed.',
      use: 'First half of my C2 engine: program synthesis and trajectory expansion. My plan adds verifier fidelity, data-value gates and provenance so each expanded trajectory is auditable.',
    },
    {
      name: 'DemoFoundry', id: 'arXiv:2611.34671', href: 'https://arxiv.org/abs/2611.34671', layer: 'C2 · A1',
      role: 'Coding agents plus generative rendering synthesise photo-real, action-aligned demonstrations.',
      method: 'Real–proxy video pairs train a renderer; programmatic interaction produces proxy videos; execution checks select successful trajectories.',
      limit: 'Multi-view consistency and autoregressive drift; the causal contribution to policy generalisation is not verified.',
      use: 'Second half of my C2 engine: demonstration rendering (E4). I wrap it with state–action alignment checks and an explicit data-value model so rendering quality is measured, not assumed.',
    },
    {
      name: 'EmbodiedSmith', id: 'arXiv:2610.07969', href: 'https://arxiv.org/abs/2610.07969', layer: 'C2 · A1–A2',
      role: 'A simulation-side “recursive self-improvement flywheel” that scales embodied data.',
      method: 'Joint scene-generation and task-generation refinement; physical probes and motion-feasibility gates; supports deformable, fluid and humanoid scenes.',
      limit: 'Partial deformable recovery is a known limitation; physical realism remains limited.',
      use: 'E1 task/scene minting: I take its feasibility gates as generation preconditions, then require the data-value rank correlation gate (G2) before anything enters training.',
    },
    {
      name: 'Cléo', id: 'non-arXiv · 2026', layer: 'C1–C2 · A2–A3',
      role: 'A robot-development agent that acts as a full-stack robotics engineer: sees an image, builds a simulation, generates demonstrations, trains a lightweight policy, diagnoses and improves.',
      method: 'Coding agent loop with six automatic improvement rounds; real-robot control at 45 ms per step.',
      limit: 'Fails to transfer to deformable objects (rope, paper); complex tasks still need reference videos or human guidance.',
      use: 'End-to-end reference for the closed loop. My plan freezes its steps into typed artifacts (TaskSpec → Program → Episode → Demonstration → Dataset → Model → EvalResult) so the loop becomes replayable and auditable.',
    },
    {
      name: 'ENPIRE', id: 'arXiv:2606.19980', href: 'https://arxiv.org/abs/2606.19980', layer: 'C2/C4/C5 · A1–A2',
      role: 'An agentic policy self-improvement harness on real robots.',
      method: 'EN (automatic reset/verify) + PI (policy improvement) + R (parallel rollouts) + E (agent analyses logs, literature and edits infrastructure).',
      limit: 'Low robot and compute utilisation; token cost superlinear in fleet size; no meta-level evidence.',
      use: 'Closest real-robot auto-research loop. My C5 borrows the evidence-pack idea but adds human gates, budget leases and independent evaluation instead of unfettered agent edits.',
    },
    {
      name: 'ASPIRE', id: 'arXiv:2607.00272', href: 'https://arxiv.org/abs/2607.00272', layer: 'C3 · A2',
      role: 'Agentic skill discovery and continual accumulation.',
      method: 'Fine-grained multimodal execution traces + failure diagnosis and repair + skill-library distillation + evolutionary search.',
      limit: 'Real robots still need manual reset and bootstrap; depends on frozen LLM capability.',
      use: 'C3 skill library: I keep its distillation and search, then add compositional zero-shot, reuse advantage, forgetting matrices and library-hygiene gates (G3).',
    },
    {
      name: 'RPG', id: 'arXiv:2610.02204', href: 'https://arxiv.org/abs/2610.02204', layer: 'C3 · A2',
      role: 'A robot execution system that improves itself without updating weights.',
      method: 'Rebuild → practice → back-to-real; privileged simulation state for diagnosis; cross-task validation of candidate changes.',
      limit: 'API rate limits constrain parallelism; overlapping edits to shared skills are hard to integrate; no weight learning.',
      use: 'C3 no-weight-update improvement. My plan generalises it to mechanism-level changes (C4) and requires same-budget controls before a change is accepted.',
    },
    {
      name: 'RISE', id: 'arXiv:2602.11075', href: 'https://arxiv.org/abs/2602.11075', layer: 'C1/C4 · A1',
      role: 'Self-improvement in imagination with compositional world models.',
      method: 'Multi-view controllable dynamics model + progress value model + imagination rollout closed loop; validated on three real-robot tasks.',
      limit: 'World-model bias can be exploited by the policy; only three tasks verified.',
      use: 'C1/C4 imagination loop. My plan treats verifier fidelity as the bottleneck precisely because an imagined improvement can self-certify.',
    },
  ],
  alsoTitle: 'Also in the literature matrix',
  also: [
    { name: 'SEAR', note: 'Self-evolving agentic robotics with a control-conditioned benchmark; its sealed judge and distance controls inform my R1–R4 protocol.' },
    { name: 'EmbodiRSI', note: 'Real-to-sim-to-real data-efficient adaptation; my plan keeps its real-to-sim loop but adds component attribution.' },
    { name: 'Grounded RSI', note: 'Closest to a meta-level change (harness-only edits) — single-generation, simulation-only; the multi-generation slope is exactly what my plan targets.' },
    { name: 'COAP / Embodied Turing Machines', note: 'Code-only-as-policy as the RSI medium; simulation-only, offline loop — my plan keeps code-as-policy but adds real-robot anchoring.' },
  ],
  entryTitle: 'Where I start: C2 as the engine',
  entryIntro: 'The entry point is deliberately modest: turn the embodied program-synthesis and demonstration-generation work into an unattended experience loop, while C0/C1 are built in parallel. This is the C2 engine, not an RSI system.',
  entryParagraphs: [
    'Fusion pipeline: task specification → program synthesis and repair (EmbodiedSWE-style) → simulation rollout → verification (V1–V3) → trajectory expansion → photo-real demonstration rendering (DemoFoundry-style) → data value gate → VLA training → capability evaluation → failure library → next data request.',
    'The single source of truth is an artifact graph: every task, scene, program, episode, demonstration, dataset, model and evaluation result is a versioned artifact with a content hash and parent links. Any training sample can be traced back to the program, trajectory and verdict that produced it.',
    'Contracts are fixed before mechanisms: typed artifacts and versioned interfaces between loops, so C4–C6 can later change learning and research mechanisms by editing declarative pipelines rather than rewriting the stack.',
  ],
  artifactsTitle: 'Eight artifact types',
  artifacts: ['TaskSpec', 'Scene', 'Program', 'Episode', 'Demonstration', 'Dataset', 'Model', 'EvalResult'],
  nearTitle: 'Next 3–6 months',
  nearNote: 'The next six months do not chase RSI. They build the ruler that can judge RSI and the data engine that keeps supplying experience: measurable verifier fidelity, an unattended loop, and auditable artifacts and failures.',
  workflows: [
    { code: 'W1', name: 'Artifacts & provenance', text: 'Schema, content hashes, DAG and ledger for the eight artifact types; all experiments write to a replayable ledger.' },
    { code: 'W2', name: 'Verifier family', text: 'V1 program execution, V2 physical consistency, V3 policy-level success, V4 real-robot probe; judgement agreement and sim-real confusion matrix.' },
    { code: 'W3', name: 'Data value engineering', text: 'Marginal utility per cost instead of data volume; coverage, failure targeting, verifiability, render fidelity and proxy-training gain.' },
    { code: 'W4', name: 'Failure library & diagnosis', text: 'Structured taxonomy, minimal reproduction, attribution hypotheses, fix backfill; bidirectional links to episodes.' },
    { code: 'W5', name: 'RSI-Bench v0.1', text: 'R1/R2 computation, seed and budget ledger, planted-bottleneck prototype: 2 task families × 4 bottleneck types.' },
    { code: 'W6', name: 'Declarative improver', text: 'Data selection, curriculum, training configuration and acceptance criteria as versioned configuration, so changing the learning mechanism is a config diff plus a controlled experiment.' },
  ],
  milestones: [
    { code: 'M1 · week 8', text: 'Unattended loop: 5 tasks → dataset → VLA end to end, with one data item fully replayable from the ledger.' },
    { code: 'M2 · week 16', text: 'Fidelity measurable: sim-real confusion matrix on ≥ 3 tasks, κ ≥ 0.9, pseudo-success probe set built.' },
    { code: 'M3 · week 24', text: 'Benchmark v0.1: R1/R2 computed automatically, 2 families × 4 planted bottlenecks, failure library covering ≥ 80% of failed episodes.' },
  ],
  experiments: [
    { code: 'E1', text: 'Does data utility drop sharply after ~100 samples per task? (10/30/100/300 × 5 seeds × 3 families)' },
    { code: 'E2', text: 'Does agent-assisted diversification beat random parameter perturbation at equal data volume?' },
    { code: 'E3', text: 'Does photo-real rendering transfer to real robots better than proxy video?' },
    { code: 'E4', text: 'Can a data-value model predict real training gain? (predicted vs measured rank correlation)' },
    { code: 'E5', text: 'Does failure-driven collection beat uniform collection at the same budget?' },
    { code: 'E6', text: 'Is the current bottleneck representation rather than data? (scaling curves + backbone swap)' },
    { code: 'E7', text: 'Does render-consistency error predict policy failure?' },
  ],
  knowledgeTitle: 'Research & knowledge base',
  knowledgeNote: 'The surveys, evaluation frameworks and engineering documents behind the plan. Six items, all reusable assets.',
  disclaimer: 'This page summarises a working research plan (v1.0, 2026-12) and the literature verification behind it. It is a plan and a literature review, not a published result; the full report and figures remain local until their references and claims are ready for release.',
};

const zh: ResearchPlanCopy = {
  kicker: '研究计划 · v1.0',
  title: '层次化具身递归自我改进',
  shortTitle: '层次化具身 RSI',
  lede: '一条逐能力解锁的路径：让具身系统能够改进它“改进自身”的方式——递归自我改进由独立评测判定，而不是由系统自己宣称。',
  status: '规划 v1.0 · 文献核实至 2026-12 · 本页是计划与文献综述，不是已发表结果',
  meta: [
    { label: '来源', value: '2,494 行规划 · 12 张图 · 核实 40+ 篇文献' },
    { label: '范围', value: '接触丰富操作 · 仿真为主、真机为锚' },
    { label: '定位', value: 'C2 切入，C0/C1 并行，C4–C6 预留接口' },
  ],
  toc: [
    { id: 'overview', label: '概览' },
    { id: 'judgments', label: '五条判断' },
    { id: 'model', label: '二维模型' },
    { id: 'stack', label: '能力栈' },
    { id: 'architecture', label: '架构' },
    { id: 'loops', label: '控制环' },
    { id: 'roadmap', label: '路线' },
    { id: 'evaluation', label: '评测' },
    { id: 'literature', label: '文献' },
    { id: 'entry', label: '切入点' },
    { id: 'now', label: '近期 3–6 个月' },
    { id: 'knowledge', label: '知识库' },
  ],
  thesis: {
    label: '一句话结论',
    quote: '具身递归自我改进的瓶颈不是模型能力或数据产量，而是验证器保真度——在可接受的成本下，可靠判定“这个改动是否真的更好”的能力。',
    text: '因此这份规划把评测与基础设施提升为第一性研究对象（C0），并把其余能力定义为“可被改进的对象栈”，而不是自主权的同义词。一个无法与“更多数据、更多算力、更多重试”区分开的自我改进声明，不构成递归的证据。',
  },
  judgmentsTitle: '五条核心判断',
  judgments: [
    {
      title: '两个维度，不是一条阶梯',
      text: '能力层 C1–C6 描述“被改进的对象”，自主权 A0–A5 描述“系统自己做多少决定”。只有两个维度同时达标，才算真正晋级；否则“自动生成数据”会被误认为“学习机制进化”。',
    },
    {
      title: '层间依赖是验证链',
      text: 'C2 依赖 C1 不是因为需要感知，而是因为需要可信的判定。每上一层，验证标准升级一次：程序跑通 → 策略成功 → 能力可迁移 → 机制更优 → 研究更高效 → 元研究可被独立判定。',
    },
    {
      title: '目前没有可重复的递归增益',
      text: '2026 年最强的具身自我改进系统最多达到单代元层改动，且多在仿真中。真正的空白是“能判定第二代改进是否优于第一代”的实验基础设施，而不是再造一个更强的单代系统。',
    },
    {
      title: '架构不能在 C4–C6 被推翻重写',
      text: '不可变内核（安全、独立评测、溯源、预算、权限）+ 三层控制环（快/中/慢）+ 制品图。C4–C6 改的是声明式流水线定义与接受门槛，不是代码库。',
    },
    {
      title: '评测本身就是研究对象',
      text: '固定任务族、固定预算、独立评测、植入式瓶颈基准、多代斜率。核心指标是元生产率：固定预算下每代的能力增量，跨代斜率要显著为正且置信区间排除 0。',
    },
  ],
  modelTitle: '二维模型：能力层 × 自主权',
  modelIntro: '原始六层阶梯把“能力栈”和“自主权”压在一根轴上。拆成两个正交维度后，直觉变成可测坐标：行是“被改进的对象”，列是“系统自己做多少决定”，只有同时向右上移动，才是在逼近具身 RSI。',
  autonomyTitle: '自主权六级（A0–A5）',
  autonomy: [
    { level: 'A0', name: '人类驱动', decides: '无持久改动，或改动由人类在环内驱动', human: '设计流程、判定好坏' },
    { level: 'A1', name: '自执行', decides: '在给定任务上执行并保留有效改动', human: '给定任务与目标' },
    { level: 'A2', name: '自生成', decides: '自主构造经验、任务、场景与数据', human: '给定能力目标与评测' },
    { level: 'A3', name: '自诊断', decides: '自主定位瓶颈、提出并验证能力层改动', human: '审计证据、持有评测' },
    { level: 'A4', name: '自改机制', decides: '自主修改学习机制：数据策略、目标、结构、接受准则', human: '持有独立评测与安全约束' },
    { level: 'A5', name: '自改研究机制', decides: '自主修改研究机制，并被独立元评测判定为更高效', human: '元评测、对抗审计、治理' },
  ],
  matrixTitle: '能力层 × 自主权矩阵',
  matrixHead: ['能力层', 'A1', 'A2', 'A3', 'A4', 'A5'],
  matrix: [
    { capability: 'C6 研究机制自我进化', cells: ['—', '—', '—', '○', '○'] },
    { capability: 'C5 自主科学研究', cells: ['◐', '◐', '○', '○', '○'] },
    { capability: 'C4 学习机制进化', cells: ['◐', '○', '○', '○', '○'] },
    { capability: 'C3 技能与能力进化', cells: ['●', '●', '◐', '○', '○'] },
    { capability: 'C2 经验自生成', cells: ['●', '●', '◐', '○', '○'] },
    { capability: 'C1 具身基础', cells: ['●', '—', '—', '—', '—'] },
  ],
  matrixLegend: ['● 已有公开证据', '◐ 部分证据/主要在仿真', '○ 尚缺', '— 不适用'],
  matrixNote: '读法：向右 = 自主权上升；向上 = 被改进对象上升。技能库很强但只到 A1 的系统（Voyager 式），和自动搜索超参的系统，都离右上角很远。',
  stackTitle: '能力栈（C0–C6）',
  stackIntro: 'C 层编号不代表时间顺序：C0/C1 与 C2 的工程部分可以并行；真正有严格顺序的只有自主权。每层由“被改进的对象 + 晋级门槛 + 特有的假进步失败模式”定义。',
  stack: [
    { code: 'C0', name: '评测与基础设施', object: '独立评测器、溯源账本、安全、预算、权限', gate: '验证器保真度可测：sim-real 混淆矩阵、判定一致率 κ ≥ 0.9', failure: '用自建指标自证' },
    { code: 'C1', name: '具身基础', object: '感知–状态–动作闭环 + V1–V4 验证器族', gate: 'G1：κ ≥ 0.9、sim-real 偏差 < 15pp、不确定性可校准、可拒绝执行', failure: '仿真幻觉、验证器共谋、外观过拟合' },
    { code: 'C2', name: '经验自生成', object: '经验的生产与筛选方式', gate: 'G2：无人值守数据闭环；数据价值秩相关 ≥ 0.6', failure: '弱判定导致的伪监督、低价值合成数据' },
    { code: 'C3', name: '技能与能力进化', object: '技能表示与技能库', gate: 'G3：组合零样本、复用优势、不遗忘、库卫生', failure: '“技能”退化为任务脚本' },
    { code: 'C4', name: '学习机制进化', object: '数据、课程、目标、结构、算法', gate: 'G4：诊断准确率 ≥ 70%；同预算机制 A/B；跨任务族迁移', failure: '超参搜索伪装成机制改进' },
    { code: 'C5', name: '自主科学研究', object: '问题、假设、实验设计', gate: 'G5：问题发现准确率 ≥ 70%；独立复现率 ≥ 60%', failure: '假设不可证伪、“问题”只是指标缺口' },
    { code: 'C6', name: '研究机制自我进化', object: '改进器本身', gate: 'G6：独立评测 + 匹配预算 + 跨域 + 安全不变式下，多代元生产率斜率为正', failure: '自证、评测漂移、操纵评测器' },
  ],
  architectureTitle: '架构：分层控制，而非单体智能体',
  architectureIntro: '能走到 C6 而不推翻重写的最小承诺：不可变内核 + 三层控制环 + 五柱能力，全部通过带内容哈希的类型化制品通信。',
  pillars: [
    { code: 'P1', name: '世界智能', text: 'W1 感知与几何 · W2 状态与场景图 · W3 世界模型与动力学 · W4 验证器族 · W5 不确定性与校准' },
    { code: 'P2', name: '经验与技能智能', text: 'E1 任务/场景铸造 · E2 程序合成 · E3 轨迹农场 · E4 示范渲染 · E5 数据价值 · E6 失败库 · E7 技能库 · E8 技能发现' },
    { code: 'P3', name: '学习智能', text: 'L1 VLA 训练 · L2 数据食谱与课程 · L3 适应服务 · L4 机制沙盒 · L5 能力评估' },
    { code: 'P4', name: '自主研究智能', text: 'R1 能力缺口 · R2 问题发现 · R3 假设注册 · R4 实验设计 · R5 执行 · R6 统计 · R7 研究记忆 · R8 研究组合' },
    { code: 'P5', name: 'RSI 评测与基础设施', text: 'M1 元评测 · M2 机制进化引擎 · M3 对抗审计 · M4 植入式瓶颈基准 · M5 代际实验 · M6 复现重放' },
  ],
  invariants: [
    '制品优先：所有持久状态都可寻址、可哈希、可版本化；不存在只活在进程内存里的能力。',
    '判定不可改：验证记录 append-only，修正以新记录追加，绝不静默覆盖。',
    '评测隔离：E 不可被它评判的模块读取、训练或修改；留出任务按计划轮换。',
    '改进器声明式：Φ 与 Ψ 是配置/流水线 DAG，可 diff、可版本化、可回放；禁止直接改部署中的代码。',
    '预算即权限：每个动作都要从预算账户扣费，没有预算的动作无法启动。',
    '可回滚、可重放：每次改动都带回滚制品；给定账本、制品与种子，任何实验可被第三方重放。',
  ],
  loopsTitle: '三个时间尺度的控制环',
  loopsIntro: '单一智能体循环无法同时承载毫秒与数月。快环跑机器人，中环学习与适应，慢环做研究与元进化；三者只通过制品、评测闸门与租约交互。',
  loops: [
    { loop: '快环', scale: '毫秒–秒', role: '感知 → 状态 → 世界模型 → 策略 → 安全屏蔽 → 执行', failure: '碰撞或不可逆的物理损伤', metric: '任务成功、周期时间、安全违规' },
    { loop: '中环', scale: '分钟–天', role: '经验收集 → 数据价值 → 技能发现 → 训练 → 能力评估', failure: '算力浪费、遗忘、假泛化', metric: '学习效率、泛化、遗忘' },
    { loop: '慢环', scale: '天–月', role: '能力诊断 → 问题发现 → 假设 → 实验 → 机制提案', failure: '研究方向错误（昂贵但可逆）', metric: '研究效率、迁移、元生产率' },
  ],
  budget: [
    { label: '快环安全与运行', value: '优先保障' },
    { label: '中环', value: '剩余算力约 70%' },
    { label: '慢环', value: '约 20%' },
    { label: '对抗审计与元评测', value: '约 10%，独立账户' },
  ],
  loopsRule: '硬规则：慢环的任何输出都不能直接改变快环的实时行为。慢环只能提案，部署必须经过认证制品、评测闸门与租约。物理世界里一次错误执行可能不可逆。',
  roadmapTitle: '分阶段路线',
  roadmapNote: 'M0 = 2026-12。时间窗口只是资源规划，是否进入下一阶段由 Gate 决定；基础组件（C0/C1、仿真、渲染、VLA 基线）从 M0 起并行。',
  phases: [
    { id: 'P1', name: '自主经验生成', window: 'M0–M6', focus: '把现有数据工具融合成无人值守闭环；验证器族 + 溯源账本 + 数据价值闸门', gate: 'G1、G2', deliverable: '数据引擎 v0.5 · RSI-Bench v0.1' },
    { id: 'P2', name: '自主能力获取', window: 'M5–M14', focus: '技能发现、组合、技能库治理、能力分解', gate: 'G3', deliverable: '技能库 v1 · 能力分解评估' },
    { id: 'P3', name: '自主学习优化', window: 'M12–M24', focus: '瓶颈诊断、声明式 Φ、机制沙盒、同预算 A/B', gate: 'G4', deliverable: '诊断矩阵 · 机制对照' },
    { id: 'P4', name: '自主科学发现', window: 'M22–M34', focus: '问题发现、可证伪假设、有判别力的实验、研究记忆', gate: 'G5', deliverable: '研究沙盒 · 知识库 v1' },
    { id: 'P5', name: '递归研究改进', window: 'M32–M48+', focus: '代际评测、元评测、对抗审计、安全不变式', gate: 'G6', deliverable: 'RSI-Bench v1 · 多代证据' },
  ],
  evalTitle: '评测协议',
  evalIntro: '如果评测无法把递归增益与资源投入分开，整个研究计划就不可证伪。四个指标级别、固定条件、同预算对照，以及两阶段的改进器协议。',
  evalLevels: [
    { id: 'R1', name: '能力改进', question: '机器人本身是否变强？', metric: '成功率、泛化 gap、鲁棒性、长程表现、安全违规' },
    { id: 'R2', name: '学习改进', question: '是否更会学习？', metric: '单位预算能力增量、样本效率、适应速度、迁移' },
    { id: 'R3', name: '研究改进', question: '是否更会做研究？', metric: '假设质量（可证伪率 × 校准）、单位成本信息增益、被独立复现的 Claim' },
    { id: 'R4', name: '递归改进', question: '改进机制本身是否变强？', metric: '元生产率 MP、代际斜率 β、跨域元迁移、人类干预率' },
  ],
  protocols: [
    { title: '六个固定、两个必须变化', text: '固定初始模型、任务分布、环境、预算向量、评价标准与种子集合（≥ 5）。变化留出任务族（κ 层面，不只是初始条件）与环境/embodiment（≥ 2），否则测到的是记忆而不是泛化。' },
    { title: '改进算子即函数', text: 'Phase A 让第 g 代去改进；Phase B 把它冻结成函数，在它从未优化过的留出任务族上、从固定基线、用同一预算与种子测能力增量，最终评分由密封的 E 完成。' },
    { title: '植入式瓶颈基准', text: '在构造任务族时植入已知真实瓶颈（数据覆盖/表示/目标/优化/验证噪声），用 ground truth 给诊断、假设与实验设计打分，而不是用系统自己的成功证明自己。' },
    { title: '元评测', text: '评“评”：校准（与真机结果一致）、判别力（小改进检出率）、抗操纵（红队）、覆盖与稳定性。E 只能由人类修改，且修改后必须重评历史代际。' },
  ],
  controlsTitle: '六类同预算对照',
  controls: [
    '数据匹配：给基线同等数据；若追平，增益来自数据。',
    '算力匹配：固定 GPU-hours 与 robot-hours，报告算力–性能曲线。',
    '重试匹配：给基线同等次数的独立重试/rollout。',
    '容量匹配：固定 backbone 或参数量。',
    '人力匹配：记录并对齐人类决策次数与工时。',
    '探索匹配：固定候选提案次数或 Token。',
  ],
  litTitle: '文献：谁真正触及了“改进改进器”？',
  litIntro: '四个簇，证据来自 arXiv 元数据核对与原文局限段抽取（40+ 条，15 篇读全文）。证据阶梯显示 2026 年底这个领域真正的位置。',
  clusters: [
    { id: 'A', name: '具身自我改进', done: '代码即策略 + 执行反馈闭环；把程序扩展成轨迹、再渲染成照片级示范的数据引擎；真机“重置—执行—验证—改进”例程。', gap: '都停在能力层改进或单代元层改动；没有可重复的跨代元生产率上升证据。', breakthrough: '先建能判定递归增益的基础设施：独立评测、植入式瓶颈、代际实验、预算核算。' },
    { id: 'B', name: '智能体机器人学与编码智能体', done: 'Code-as-Policy、LLM 奖励搜索（Eureka）、技能库 + 课程（Voyager、LRLL）、多 embodiment 自生成数据（RoboCat）。', gap: '“产生技能的过程”没有被当作可改进对象；前置条件、效果模型、组合可行性缺少形式化。', breakthrough: '把技能升级成带可执行前后条件与效果模型的制品，用组合零样本、复用优势、遗忘矩阵打分。' },
    { id: 'C', name: '学习机制、世界模型与持续学习', done: '强 VLA 基座（RT-2、OpenVLA、π0）、潜空间世界模型（DreamerV3、TD-MPC2、Genie）、想象空间中的策略改进（RISE）、测试时适应。', gap: '缺少诊断：没有系统回答失败该改数据、表示、目标还是优化；机制改动的可迁移性几乎没人研究。', breakthrough: '把 C4 诊断矩阵做成标准工具，用植入式瓶颈提供 ground truth。' },
    { id: 'D', name: '自主科学发现与自我改进智能体', done: '数字域从假设到实验到写作的流水线（AI Scientist、Agent Laboratory、Co-Scientist）；评估器 + 搜索的发现（FunSearch、AlphaEvolve）；自我修改智能体（DGM、Gödel Agent、SICA、STOP）。', gap: '成功依赖“廉价、可自动判定、可回滚”的实验环境——物理域三条都不成立；没有数字域工作把独立物理评测纳入递归。', breakthrough: '以独立评测 + 植入式瓶颈 + 安全不变式作为外部锚，并研究如何在不失去可信的前提下最小化人类锚。' },
  ],
  ladderTitle: '证据阶梯',
  ladderHead: ['层级', '判定标准', '代表工作', '结论'],
  ladder: [
    { level: '改进任务执行', criterion: 'Θ 或 H 变化，单任务', example: 'RoboCat、CaP、RISE、Voyager', verdict: '大量工作已达成' },
    { level: '改进经验生产', criterion: 'D 的生产方式变化', example: 'EmbodiedSWE、DemoFoundry、EmbodiedSmith、EmbodiRSI', verdict: '2026 年快速成熟' },
    { level: '改进技能集合', criterion: '技能库与组合变化', example: 'ASPIRE、RPG、LRLL、Voyager', verdict: '已达成，形式化弱' },
    { level: '改进学习机制 Φ', criterion: '机制改动 + 同预算归因', example: 'Eureka、RISE、AutoML/NAS', verdict: '有“改”，缺“诊断驱动且可迁移”' },
    { level: '改进研究机制 Ψ', criterion: '研究过程改动 + 独立评测', example: 'DGM、Gödel Agent、SICA（数字域）；Grounded RSI（具身、单代未决）', verdict: '数字域有单代证据；具身域空白' },
    { level: '递归增益（RSI）', criterion: '元生产率跨代上升 + 独立评测 + 跨域', example: '无', verdict: '空白' },
  ],
  litVerdict: '“被改进的对象”已经被推到研究机制这一层，但“递归的证明”仍然空白——因为判定它所需的基础设施还不存在。所以近期重点不是造更强的自我改进系统，而是造能判定自我改进的尺子。',
  systemsTitle: '本计划建立在这些系统之上——以及要补的那一块',
  systemsIntro: '这 8 个系统代表了 2026 年具身自我改进与合成经验的最前沿。下面逐项说明：它做了什么、原文自述的局限是什么、本计划具体取用哪一块、又必须越过哪一步。',
  systems: [
    {
      name: 'EmbodiedSWE', id: 'arXiv:2609.27308', href: 'https://arxiv.org/abs/2609.27308', layer: 'C1–C2 · A1',
      role: '编码智能体求解长程灵巧操作，并把解转成可扩展的监督数据。',
      method: 'EmbodiedSWE-Bench（接触丰富/可变形/长程）+ GEN 轨迹扩展 + VLA 微调 + 真机验证。',
      limit: '依赖大量迭代交互；解通常针对单任务实例特化；学习机制本身没有改变。',
      use: '本计划 C2 引擎的前半段：程序合成与轨迹扩展。我的补充是验证器保真度、数据价值闸门与溯源，让每条扩展轨迹可审计。',
    },
    {
      name: 'DemoFoundry', id: 'arXiv:2611.34671', href: 'https://arxiv.org/abs/2611.34671', layer: 'C2 · A1',
      role: '编码智能体 + 生成式渲染，合成照片级、动作对齐的示范。',
      method: '真实–代理视频对训练渲染器；程序化交互生成代理视频；执行检查筛选成功轨迹。',
      limit: '多视角一致性与自回归漂移；对策略泛化的因果贡献未被验证。',
      use: '本计划 C2 引擎的后半段：示范渲染（E4）。我在外面加状态–动作对齐检查和显式数据价值模型，让渲染质量被测量而不是被假设。',
    },
    {
      name: 'EmbodiedSmith', id: 'arXiv:2610.07969', href: 'https://arxiv.org/abs/2610.07969', layer: 'C2 · A1–A2',
      role: '用仿真侧的“递归自我改进飞轮”扩展具身数据。',
      method: '场景生成与任务生成联合精化；物理探针与运动可行性闸门；支持可变形、流体与人形场景。',
      limit: '部分可变形恢复仍是已知局限；物理真实感有限。',
      use: 'E1 任务/场景铸造：把它的可行性闸门作为生成前置条件，并要求数据价值秩相关闸门（G2）通过后才能进训练。',
    },
    {
      name: 'Cléo', id: '非 arXiv · 2026', layer: 'C1–C2 · A2–A3',
      role: '机器人开发智能体，扮演“全栈机器人工程师”：看图建仿真、自生成示范、训练轻量策略、诊断并改进。',
      method: '编码智能体闭环，6 轮自动改进；真机控制 45 ms/步。',
      limit: '可变形物体（绳、纸）迁移失败；复杂任务仍需参考视频或人工引导。',
      use: '端到端闭环的参照。本计划把它的步骤固化成类型化制品（TaskSpec → Program → Episode → Demonstration → Dataset → Model → EvalResult），让闭环可重放、可审计。',
    },
    {
      name: 'ENPIRE', id: 'arXiv:2606.19980', href: 'https://arxiv.org/abs/2606.19980', layer: 'C2/C4/C5 · A1–A2',
      role: '真机上的智能体化策略自我改进 harness。',
      method: 'EN 自动重置/验证 + PI 策略改进 + R 并行 rollout + E 智能体分析日志、查文献、改基础设施。',
      limit: '机器人与算力利用率低；Token 成本随舰队规模超线性；没有元层证据。',
      use: '最接近真机自动研究闭环的工作。我的 C5 取它的“证据包”思路，但加人类闸门、预算租约与独立评测，而不是让智能体无约束改代码。',
    },
    {
      name: 'ASPIRE', id: 'arXiv:2607.00272', href: 'https://arxiv.org/abs/2607.00272', layer: 'C3 · A2',
      role: '智能体化技能发现与持续积累。',
      method: '细粒度多模态执行轨迹 + 失败诊断修复 + 技能库蒸馏 + 进化搜索。',
      limit: '真机仍需人工重置与初始引导；依赖冻结的 LLM 能力。',
      use: 'C3 技能库：保留它的蒸馏与搜索，并补上组合零样本、复用优势、遗忘矩阵与库卫生闸门（G3）。',
    },
    {
      name: 'RPG', id: 'arXiv:2610.02204', href: 'https://arxiv.org/abs/2610.02204', layer: 'C3 · A2',
      role: '不更新权重、通过重建与练习让机器人执行系统自我改进。',
      method: '重建 → 练习 → 回真机；利用特权仿真状态做诊断；跨任务验证候选改动。',
      limit: 'API 限流限制并行；共享技能的重叠修改难以整合；没有权重学习。',
      use: 'C3 的无权重改进。本计划把它推广到机制层（C4），并要求同预算对照后才能接受改动。',
    },
    {
      name: 'RISE', id: 'arXiv:2602.11075', href: 'https://arxiv.org/abs/2602.11075', layer: 'C1/C4 · A1',
      role: '用组合世界模型在“想象”中自我改进策略。',
      method: '多视角可控动力学模型 + 进度价值模型 + 想象 rollout 闭环；三个真机任务验证。',
      limit: '世界模型偏差可能被策略利用；只验证了三个任务。',
      use: 'C1/C4 的想象闭环。本计划把验证器保真度当作瓶颈，正是因为“想象出来的改进”可以自我认证。',
    },
  ],
  alsoTitle: '文献矩阵中的其他工作',
  also: [
    { name: 'SEAR', note: '自演化具身智能体 + 带对照的基准；它的密封判官与距离控制影响了本计划的 R1–R4 协议。' },
    { name: 'EmbodiRSI', note: 'real-to-sim-to-real 的数据高效适应；本计划保留其真机回环，但补上组件归因。' },
    { name: 'Grounded RSI', note: '最接近元层改动（只改 harness 文本）的工作——单代、仅仿真；多代斜率正是本计划要攻的空白。' },
    { name: 'COAP / Embodied Turing Machines', note: '把策略完全写成有状态代码，作为 RSI 媒介；仅仿真、离线闭环——本计划保留 code-as-policy，但补真机锚。' },
  ],
  entryTitle: '我的切入点：C2 作为引擎',
  entryIntro: '切入点刻意保守：把具身程序合成与示范生成这两块工作融合成无人值守的经验闭环，同时并行建设 C0/C1。这是 C2 的引擎，不是 RSI 系统。',
  entryParagraphs: [
    '融合流水线：任务规格 → 程序合成与修复（EmbodiedSWE 式）→ 仿真 rollout → 验证（V1–V3）→ 轨迹扩展 → 照片级示范渲染（DemoFoundry 式）→ 数据价值闸门 → VLA 训练 → 能力评估 → 失败库 → 下一轮数据需求；任务/场景铸造参考 EmbodiedSmith，端到端闭环参照 Cléo。',
    '单一事实来源是制品图：任务、场景、程序、Episode、示范、数据集、模型、评测结果都是带内容哈希与父子关系的版本化制品。任何一条训练数据都能追溯到产生它的程序、轨迹与判定。',
    '接口先于机制：环与环之间用类型化制品与版本化接口通信，使 C4–C6 以后可以通过改声明式流水线来改学习机制与研究机制，而不必推翻整个栈。',
  ],
  artifactsTitle: '八类制品',
  artifacts: ['TaskSpec', 'Scene', 'Program', 'Episode', 'Demonstration', 'Dataset', 'Model', 'EvalResult'],
  nearTitle: '近期 3–6 个月',
  nearNote: '这 6 个月不追求 RSI，而是建“能判定 RSI 的尺子”和“能持续供给经验的数据引擎”：可测量的验证器保真度、无人值守闭环、可审计的制品与失败库。',
  workflows: [
    { code: 'W1', name: '制品与溯源', text: '八类制品的 schema、内容哈希、DAG 与账本；所有实验自动写入可重放账本。' },
    { code: 'W2', name: '验证器族', text: 'V1 程序执行、V2 物理一致性、V3 策略级成功、V4 真机探针；测量判定一致率与 sim-real 混淆矩阵。' },
    { code: 'W3', name: '数据价值工程', text: '用“边际效用/成本”替代数据量；覆盖率、失败模式针对性、可验证性、渲染保真度、代理训练增益。' },
    { code: 'W4', name: '失败库与能力诊断', text: '结构化失败分类、最小复现、归因假设、修复回填；与 Episode 双向追溯。' },
    { code: 'W5', name: 'RSI-Bench v0.1', text: 'R1/R2 计算、种子与预算账本、植入式瓶颈原型：2 个任务族 × 4 类瓶颈。' },
    { code: 'W6', name: '声明式改进器', text: '把数据选择、课程、训练配置、接受门槛写成可版本化配置，让“改学习机制”= 改配置 + 跑对照。' },
  ],
  milestones: [
    { code: 'M1 · 第 8 周', text: '闭环跑通：5 个任务 → 数据集 → VLA 端到端无人干预，账本能完整重放 1 条数据。' },
    { code: 'M2 · 第 16 周', text: '保真度可测：≥ 3 个任务的 sim-real 混淆矩阵，κ ≥ 0.9，伪成功探测集建立。' },
    { code: 'M3 · 第 24 周', text: '基准 v0.1：R1/R2 自动计算，2 族 × 4 类植入瓶颈，失败库覆盖 ≥ 80% 失败 Episode。' },
  ],
  experiments: [
    { code: 'E1', text: '每任务约 100 条后数据边际效用是否显著下降？（10/30/100/300 × 5 种子 × 3 任务族）' },
    { code: 'E2', text: '同等数据量下，智能体辅助多样化是否优于随机参数扰动？' },
    { code: 'E3', text: '照片级渲染是否比代理视频更利于真机迁移？' },
    { code: 'E4', text: '数据价值模型能否预测真实训练增益？（预测 vs 实测秩相关）' },
    { code: 'E5', text: '同预算下，失败驱动采集是否优于均匀采集？' },
    { code: 'E6', text: '当前主瓶颈是表示而非数据？（缩放曲线 + 换 backbone）' },
    { code: 'E7', text: '渲染一致性误差能否预测策略失败？' },
  ],
  knowledgeTitle: '研究与知识库',
  knowledgeNote: '支撑这份计划的调研、评测框架与工程文档。六项，都是可复用资产。',
  disclaimer: '本页是研究规划 v1.0（2026-12）的摘要与文献核实结果。它是计划与文献综述，不是已发表结果；完整报告与图表在引用与结论可公开前仅保留在本地。',
};

export const researchPlan: Record<Locale, ResearchPlanCopy> = { en, zh };
