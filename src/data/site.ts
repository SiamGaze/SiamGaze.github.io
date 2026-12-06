import type { Locale } from '../lib/i18n';

export interface Fact {
  value: string;
  unit?: string;
  label: string;
}

export interface Cta {
  label: string;
  href: string;
}

export interface SiteCopy {
  name: string;
  role: string;
  title: string;
  description: string;
  nav: { label: string; href: string }[];
  switchLabel: string;
  social: { label: string; href: string }[];
  plan: { label: string; title: string; lead: string; cta: string };
  researchCta: string;
  hero: {
    kicker: string;
    title: string;
    lede: string;
    facts: readonly Fact[];
    primary: Cta;
    secondary: Cta;
  };
  sections: {
    work: { no: string; title: string; note?: string };
    papers: { no: string; title: string; note?: string };
    notes: { no: string; title: string; note?: string };
    about: { no: string; title: string };
  };
  about: {
    paragraphs: string[];
    timeline: { year: string; text: string }[];
    workStyle: { title: string; items: { title: string; text: string }[] };
    capabilities: { title: string; groups: { label: string; items: string[] }[] };
  };
  contact: { cta: string };
  labels: {
    allProjects: string;
    allPapers: string;
    papersCount: (n: number) => string;
    downloadCv: string;
    requestCv: string;
    viewProjects: string;
    backHome: string;
    readNotes: string;
    prev: string;
    next: string;
    stack: string;
    external: string;
    notFoundLead: string;
    contactFallback: string;
    footerNote: string;
    allWork: string;
    allNotes: string;
    moreAbout: string;
  };
}

const zh: SiteCopy = {
  name: 'wgh',
  role: '具身智能 · 世界模型 · 递归自我改进',
  title: 'wgh · 给具身智能造数据，走向递归自我改进',
  description:
    '从世界基座模型的数据系统起步，把世界模型项目推到工程化，现在做具身仿真数据产线；研究计划是层次化具身 RSI（递归自我改进），由独立评测判定。',
  nav: [
    { label: '项目', href: '/zh/work/' },
    { label: '研究', href: '/zh/research' },
    { label: '论文库', href: '/zh/library/' },
    { label: '笔记', href: '/zh/notes/' },
    { label: '关于', href: '/zh/about/' },
    { label: '联系', href: '/zh/#contact' },
  ],
  switchLabel: 'EN',
  social: [
    { label: 'GitHub', href: 'https://github.com/SiamGaze' },
    { label: '邮箱', href: 'mailto:ghwuatxh@gmail.com' },
  ],
  plan: {
    label: '研究计划',
    title: '层次化具身 RSI',
    lead: '正在推进的研究计划：分层解锁具身系统的自我改进，并由独立评测判定，而不是系统自证。',
    cta: '阅读完整研究计划',
  },
  researchCta: '查看研究',
  hero: {
    kicker: '具身智能 · 世界模型 · 递归自我改进',
    title: '给具身智能造数据，<br>走向<em>递归自我改进</em>',
    lede: '从世界基座模型的数据系统起步，把世界模型项目从研究推到工程化，现在负责具身仿真数据产线。研究计划是层次化具身 RSI：让系统逐步学会改进自己的学习与研究机制，并由独立评测判定。',
    facts: [
      { value: '14', unit: '个月', label: '一条数据主线的跨度' },
      { value: '121', unit: '篇', label: '世界模型论文库（9 类）' },
      { value: '267', unit: '个', label: 'Real-to-Sim 项目调研' },
      { value: '8', unit: '子文档', label: '仿真平台文档体系（30 节准则）' },
    ],
    primary: { label: '看项目', href: '/zh/work' },
    secondary: { label: '邮件联系', href: 'mailto:ghwuatxh@gmail.com' },
  },
  sections: {
    work: { no: '01', title: '代表项目', note: '每个案例都按「问题 — 做法 — 结果」写。' },
    papers: { no: '02', title: '研究与知识库', note: '调研、评测体系与工程文档，都是可复用的资产。' },
    notes: { no: '03', title: '笔记' },
    about: { no: '04', title: '关于' },
  },
  about: {
    paragraphs: [
      '主线只有一条：让具身系统拿到足够真实的数据，并逐步学会改进自己。',
      '从大模型的数据系统起步，把世界模型项目从研究推到工程化，再转到具身智能做仿真数据产线。',
      '技术上能下沉到仿真引擎、数据管线和评测体系；协作上把任务拆分、周报与打分制这套机制搭起来。',
    ],
    timeline: [
      { year: '2025 Q4', text: '数据系统：数据构建、加载与治理' },
      { year: '2026 H1', text: '世界模型工程化：评测体系 + 打分制' },
      { year: '2026 Q3', text: '具身智能：仿真平台与数据产线 0→1' },
      { year: '2026 Q4', text: '动作条件世界模型 + 工业场景落地' },
    ],
    workStyle: {
      title: '工作方式',
      items: [
        { title: '招人与判断', text: '连续两届技术面试 20+ 场，含社招与转正答辩。' },
        { title: '机制', text: '任务管理表 + 周报 + 打分制，从一个项目迁移到新的业务线。' },
        { title: '提效', text: '15 期 AI 提效分享，跑通模型网关与 AI coding 工具链。' },
      ],
    },
    capabilities: {
      title: '能力版图',
      groups: [
        {
          label: '主线',
          items: [
            '仿真平台与引擎（Isaac Sim / RoboTwin）',
            '世界模型（动作条件世界模型 / 后训练）',
            '数据管线与合成（数据金字塔 / 数据生成引擎）',
            '数据产线交付（立项 / 需求 / 数据湖）',
          ],
        },
        {
          label: '支撑',
          items: [
            '研究调研与评测（论文库 / 外部评测对齐）',
            '团队与项目治理（任务拆分 / 打分制）',
            'AI 工具链与提效（模型网关 / Agent 工作流）',
          ],
        },
      ],
    },
  },
  contact: { cta: '数据闭环、仿真平台或世界模型的问题，直接发邮件。' },
  labels: {
    allProjects: '项目案例',
    allPapers: '研究与知识库',
    papersCount: (n) => `共 ${n} 项：调研、评测与工程文档。`,
    downloadCv: '下载 CV',
    requestCv: '邮件索取 CV',
    viewProjects: '看项目',
    backHome: '返回首页',
    readNotes: '读笔记',
    prev: '上一篇',
    next: '下一篇',
    stack: '技术栈',
    external: '外部内容',
    notFoundLead: '可能是链接过期，或者地址拼错了。',
    contactFallback: '找不到的话，发邮件给我：',
    footerNote: '用 Astro 构建 · 内容以 Markdown 维护',
    allWork: '所有项目',
    allNotes: '所有笔记',
    moreAbout: '更多关于',
  },
};

const en: SiteCopy = {
  name: 'wgh',
  role: 'Embodied AI · World Models · Recursive Self-Improvement',
  title: 'wgh · From data to embodied recursive self-improvement',
  description:
    'From data systems for foundation models, through a world-model project in engineering, to a simulation data pipeline for embodied AI. Research plan: Hierarchical Embodied RSI, judged by an independent evaluator.',
  nav: [
    { label: 'Work', href: '/work/' },
    { label: 'Research', href: '/research' },
    { label: 'Library', href: '/library/' },
    { label: 'Notes', href: '/notes/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/#contact' },
  ],
  switchLabel: '中文',
  social: [
    { label: 'GitHub', href: 'https://github.com/SiamGaze' },
    { label: 'Email', href: 'mailto:ghwuatxh@gmail.com' },
  ],
  plan: {
    label: 'Research plan',
    title: 'Hierarchical Embodied RSI',
    lead: 'A working research plan: unlock embodied self-improvement capability by capability, judged by an independent evaluator rather than self-reported.',
    cta: 'Read the full research plan',
  },
  researchCta: 'Explore research',
  hero: {
    kicker: 'Embodied AI · World Models · Recursive Self-Improvement',
    title: 'Building data for embodied AI,<br>toward recursive <em>self-improvement</em>',
    lede: 'Started with data systems for foundation models, took a world-model project from research to engineering, and now build a simulation data pipeline for embodied AI. Research plan: Hierarchical Embodied RSI — systems that progressively learn to improve their own learning and research mechanisms, judged by an independent evaluator.',
    facts: [
      { value: '14', unit: 'months', label: 'On one data thread' },
      { value: '121', unit: 'papers', label: 'World-model reading library (9 tracks)' },
      { value: '267', unit: 'projects', label: 'Real-to-Sim survey' },
      { value: '8', unit: 'docs', label: 'Simulation docs (30 architecture rules)' },
    ],
    primary: { label: 'See work', href: '/work' },
    secondary: { label: 'Email me', href: 'mailto:ghwuatxh@gmail.com' },
  },
  sections: {
    work: {
      no: '01',
      title: 'Selected work',
      note: 'Every case follows problem — approach — result.',
    },
    papers: {
      no: '02',
      title: 'Research & knowledge',
      note: 'Surveys, evaluation frameworks and engineering docs built to be reused.',
    },
    notes: { no: '03', title: 'Notes' },
    about: { no: '04', title: 'About' },
  },
  about: {
    paragraphs: [
      'One thread: getting embodied systems realistic enough data — and helping them learn to improve themselves.',
      'From data engineering for foundation models, to making a world-model project shippable, to a simulation data pipeline for embodied AI.',
      'I go deep on simulation engines, data pipelines and evaluation, and build the task/review/scoring mechanisms that keep projects moving.',
    ],
    timeline: [
      { year: '2025 Q4', text: 'Data systems: building, loading, governance' },
      { year: '2026 H1', text: 'World-model project: evaluation + scoring' },
      { year: '2026 Q3', text: 'Embodied AI: sim platform & data pipeline 0→1' },
      { year: '2026 Q4', text: 'Action-conditioned world model + industrial rollout' },
    ],
    workStyle: {
      title: 'How I work',
      items: [
        { title: 'Hiring & judgement', text: '20+ technical interviews across two graduate cohorts, plus social hires and probation reviews.' },
        { title: 'Mechanisms', text: 'Task board + weekly reports + scoring, migrated from one project to a new business line.' },
        { title: 'Productivity', text: '15 AI-productivity sessions; rolled out a model gateway and an AI coding toolchain.' },
      ],
    },
    capabilities: {
      title: 'Capability map',
      groups: [
        {
          label: 'Main line',
          items: [
            'Simulation platforms & engines (Isaac Sim / RoboTwin)',
            'World models (action-conditioned / post-training)',
            'Data pipelines & synthesis (data pyramid / generation engine)',
            'Pipeline delivery (kickoff / requirements / data lake)',
          ],
        },
        {
          label: 'Support',
          items: [
            'Research & evaluation (reading library / external benchmarks)',
            'Team & project governance (task breakdown / scoring)',
            'AI toolchain & productivity (model gateway / agent workflows)',
          ],
        },
      ],
    },
  },
  contact: { cta: 'Questions on data loops, simulation platforms or world models? Email me.' },
  labels: {
    allProjects: 'Case studies',
    allPapers: 'Research & knowledge',
    papersCount: (n) => `${n} items: surveys, evaluation and engineering docs.`,
    downloadCv: 'Download CV',
    requestCv: 'Request CV by email',
    viewProjects: 'See work',
    backHome: 'Back home',
    readNotes: 'Read notes',
    prev: 'Previous',
    next: 'Next',
    stack: 'Stack',
    external: 'External writing',
    notFoundLead: 'The link may be outdated, or the address is mistyped.',
    contactFallback: 'Still stuck? Email me at ',
    footerNote: 'Built with Astro · content in Markdown',
    allWork: 'All work',
    allNotes: 'All notes',
    moreAbout: 'More about',
  },
};

export const copy: Record<Locale, SiteCopy> = { zh, en };
