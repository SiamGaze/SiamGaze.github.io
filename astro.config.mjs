import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// 占位域名：上线前替换 <username>（见 README / 需求文档 Q-11）。无 base，站点在根路径。
const SITE = 'https://siamgaze.github.io';
// Cloudflare Web Analytics token 占位：上线前替换（见施工方案 §9.7）。
const CF_BEACON = JSON.stringify({ token: 'CF_WEB_ANALYTICS_TOKEN_PLACEHOLDER' });

// 默认语言：英文（根路径）；中文在 /zh，需手动切换。
export default defineConfig({
  site: SITE,
  compressHTML: true,

  integrations: [
    starlight({
      title: { en: 'wgh · Notes', 'zh-CN': 'wgh · 笔记' },
      description:
        'Notes on embodied AI, world models and simulation data / wgh 的工作笔记：具身智能、世界模型与仿真数据。',
      disable404Route: true,
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        zh: { label: '简体中文', lang: 'zh-CN' },
      },
      components: {
        ThemeProvider: './src/components/ForceLightTheme.astro',
        ThemeSelect: './src/components/Empty.astro',
      },
      customCss: ['./src/styles/tokens.css', './src/styles/starlight.css'],
      sidebar: [
        {
          label: 'Getting started',
          translations: { zh: '开始', 'zh-CN': '开始' },
          items: [
            {
              label: 'About these notes',
              translations: { zh: '关于这些笔记', 'zh-CN': '关于这些笔记' },
              slug: 'notes',
            },
          ],
        },
        {
          label: 'Engineering',
          translations: { zh: '工程化', 'zh-CN': '工程化' },
          items: [
            {
              label: 'Turning research into engineering',
              translations: { zh: '研究项目怎么变成工程组织', 'zh-CN': '研究项目怎么变成工程组织' },
              slug: 'notes/research-to-engineering',
            },
            {
              label: 'Documentation is infrastructure',
              translations: { zh: '文档体系是基础设施', 'zh-CN': '文档体系是基础设施' },
              slug: 'notes/docs-as-infrastructure',
            },
          ],
        },
        {
          label: 'Simulation & data',
          translations: { zh: '仿真与数据', 'zh-CN': '仿真与数据' },
          items: [
            {
              label: 'Three layers of sim-to-real gap',
              translations: { zh: '仿真到真机的三层 gap', 'zh-CN': '仿真到真机的三层 gap' },
              slug: 'notes/sim2real-gap',
            },
            {
              label: 'The data-loop yardstick',
              translations: { zh: '数据闭环的唯一标尺', 'zh-CN': '数据闭环的唯一标尺' },
              slug: 'notes/data-loop-priority',
            },
          ],
        },
        {
          label: 'Evaluation & tooling',
          translations: { zh: '评测与工具', 'zh-CN': '评测与工具' },
          items: [
            {
              label: 'Evaluation before model gains',
              translations: { zh: '评测口径要先于模型创新', 'zh-CN': '评测口径要先于模型创新' },
              slug: 'notes/eval-before-model',
            },
            {
              label: 'Rolling out AI tooling',
              translations: { zh: 'AI 提效工具怎么推', 'zh-CN': 'AI 提效工具怎么推' },
              slug: 'notes/ai-tooling-rollout',
            },
          ],
        },
        {
          label: 'Back to main site',
          translations: { zh: '返回主站', 'zh-CN': '返回主站' },
          link: '/',
        },
      ],
      head: [
        {
          tag: 'script',
          attrs: {
            type: 'module',
            defer: true,
            src: 'https://static.cloudflareinsights.com/beacon.min.js',
            'data-cf-beacon': CF_BEACON,
          },
        },
      ],
    }),
  ],

  build: { format: 'directory' },
});
