import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// 占位域名：上线前替换 <username>（见 README / 需求文档 Q-11）。无 base，站点在根路径。
const SITE = 'https://siamgaze.github.io';
// Cloudflare Web Analytics token 占位：上线前替换（见施工方案 §9.7）。
const CF_BEACON = JSON.stringify({ token: 'CF_WEB_ANALYTICS_TOKEN_PLACEHOLDER' });

export default defineConfig({
  site: SITE,
  compressHTML: true,

  integrations: [
    starlight({
      title: { 'zh-CN': 'wgh · 笔记', en: 'wgh · Notes' },
      description: 'wgh 的工作笔记：具身智能、机器人系统与训练基础设施 / Notes on embodied AI and robotics.',
      disable404Route: true,
      defaultLocale: 'root',
      locales: {
        root: { label: '简体中文', lang: 'zh-CN' },
        en: { label: 'English', lang: 'en' },
      },
      components: {
        ThemeProvider: './src/components/ForceLightTheme.astro',
        ThemeSelect: './src/components/Empty.astro',
      },
      customCss: ['./src/styles/tokens.css', './src/styles/starlight.css'],
      sidebar: [
        {
          label: '开始',
          translations: { en: 'Getting started' },
          items: [
            {
              label: '关于这些笔记',
              translations: { en: 'About these notes' },
              slug: 'notes',
            },
          ],
        },
        {
          label: '工程化',
          translations: { en: 'Engineering' },
          items: [
            {
              label: '研究项目怎么变成工程组织',
              translations: { en: 'Turning research into engineering' },
              slug: 'notes/research-to-engineering',
            },
            {
              label: '文档体系是基础设施',
              translations: { en: 'Documentation is infrastructure' },
              slug: 'notes/docs-as-infrastructure',
            },
          ],
        },
        {
          label: '仿真与数据',
          translations: { en: 'Simulation & data' },
          items: [
            {
              label: '仿真到真机的三层 gap',
              translations: { en: 'Three layers of sim-to-real gap' },
              slug: 'notes/sim2real-gap',
            },
            {
              label: '数据闭环的唯一标尺',
              translations: { en: 'The data-loop yardstick' },
              slug: 'notes/data-loop-priority',
            },
          ],
        },
        {
          label: '评测与工具',
          translations: { en: 'Evaluation & tooling' },
          items: [
            {
              label: '评测口径要先于模型创新',
              translations: { en: 'Evaluation before model gains' },
              slug: 'notes/eval-before-model',
            },
            {
              label: 'AI 提效工具怎么推',
              translations: { en: 'Rolling out AI tooling' },
              slug: 'notes/ai-tooling-rollout',
            },
          ],
        },
        {
          label: '返回主站',
          translations: { en: 'Back to main site' },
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
