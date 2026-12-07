# 个人主页（Astro 7 + Starlight）

站点源码。设计、需求与施工说明在仓库外层的两份文档里：

- `../个人主页需求文档-v1.3.md` —— 需求（F/N 编号、验收口径）
- `../个人主页施工方案-v2.4.md` —— 施工（技术栈、任务卡、验收清单）

## 快速开始

```bash
npm install
npm run dev        # http://localhost:4321
npm run check      # astro check（类型闸门）
npm run build      # 产物在 dist/
npm run preview    # 预览 dist/
```

## 目录

```
src/
├── components/       # Nav / Hero / SectionHead / WorkRow / PaperRow / NoteCard / Breadcrumb / Footer
├── components/views/ # Home / WorkList / Papers / Research / About / Links / Library / LibraryAll
├── content/
│   ├── work/zh/      # 中文项目案例 → /work/*
│   ├── work/en/      # 英文项目案例 → /work/*
│   └── docs/         # 笔记：英文 root（/notes/*），中文在 docs/zh/notes/（/zh/notes/*）
├── data/             # site.ts / research.ts / papers.json / library.json / links.json
├── layouts/Base.astro
├── lib/i18n.ts       # 双语路径映射（stripLocale/withLocale/switchHref）
├── lib/types.ts
├── pages/            # 英文路由（默认）：work / research / library / library/all / notes / about / links
├── pages/zh/         # 中文镜像路由（/zh/…）
├── styles/           # tokens.css + site.css
└── content.config.ts # docs + work + papers + links 集合

public/
├── og.png
└── data/library-full.json  # 本地论文库导入产物（1,329 篇元数据，运行时 fetch）
```

## 内容维护

| 要做什么 | 改哪里 |
|---|---|
| 改姓名/邮箱/导航/首页文案 | `src/data/site.ts`（`en` / `zh` 两套） |
| 新增项目案例 | 英文 `src/content/work/en/<slug>.md` + 中文 `src/content/work/zh/<slug>.md`（同名 slug 成对） |
| 新增笔记 | 英文 `src/content/docs/notes/<slug>.md` + 中文 `src/content/docs/zh/notes/<slug>.md`，并在 `astro.config.mjs` 的 sidebar 登记（含 `translations.en`） |
| 新增研究/知识库条目 | 改 `src/data/papers.json`（title/titleEn/venue/venueEn/year） |
| 新增外部内容 | 改 `src/data/links.json` |
| 重新生成 OG 图 | `npm run og`（需要本机 Chrome） |

## 占位状态（2026-12-06 更新）

已替换：GitHub 用户名 `SiamGaze`、站点地址 `https://siamgaze.github.io`、邮箱 `ghwuatxh@gmail.com`、显示姓名 **wgh**。

线上地址：**https://siamgaze.github.io/**（已部署，部署链路验证通过）。

**仍需替换**（不阻塞构建）：

```bash
grep -rn "CF_WEB_ANALYTICS_TOKEN_PLACEHOLDER" \
  --include='*.astro' --include='*.md' --include='*.ts' --include='*.json' \
  --include='*.mjs' --include='*.yml' --include='*.txt' src/ public/ scripts/ .github/ astro.config.mjs
```

| 项 | 位置 |
|---|---|
| ~~显示姓名~~ | 已替换为 **wgh**；OG 图已重新生成 |
| Cloudflare Web Analytics token | `astro.config.mjs`、`src/layouts/Base.astro` |
| 真实项目/论文/笔记/外链内容 | `src/content/`、`src/data/` |
| CV | 放入 `public/cv.pdf` 即自动启用下载按钮 |
| OG 图 | 文案定稿后 `npm run og` |

## 部署

推 `main` → GitHub Actions（类型检查 → 构建 → 上传 → 部署）。
仓库名必须是 `<username>/<username>.github.io`，Pages Source 选 GitHub Actions。

## 双语（i18n）

- **英文为默认语言**（根路径）：`/`、`/work/`、`/papers/`、`/about/`、`/links/`、`/notes/`
- 中文在 `/zh/` 前缀下：`/zh/`、`/zh/work/` … `/zh/notes/`，**需点击右上角「中文」才会进入**
- 主站右上角切换（切换后停留在同一页面）；笔记区用 Starlight 自带语言选择器（默认英文）
- 路径映射在 `src/lib/i18n.ts`；每页输出 `hreflang`（en / zh-CN / x-default=en）
- 添加内容时**中英成对**：`work/zh` + `work/en`、`docs/notes` + `docs/en/notes`

## 验证结果（2026-12-06）

| 检查 | 结果 |
|---|---|
| `npm run check` | 0 error |
| `npm run build` | 成功，0 warning，43 页（含论文库 4 页与旧链接重定向页） |
| 首页可见正文 | 900 字（≤900 限制） |
| 浏览器审计（24 路由 × 3 宽度 = 72 条） | 0 异常：无横向滚动、每页唯一 `h1`、lang 正确、外链 rel 正确 |
| 首页强调色元素 | 3 处（kicker / H1 强调词 / 邮箱） |
| 双语搜索 E2E | 英文搜 "world model"、中文搜「世界模型」均命中 |
| Lighthouse（首页） | Desktop 100/100/96/100，Mobile 100/100/96/100（性能/可访问性/最佳实践/SEO） |

截图与原始报告见 `audit/`。完整执行过程见外层 `../施工执行记录-v1.md`。

## 环境说明

本仓库源码可在任意本地磁盘直接 `npm install`。当前交付环境是 SMB 网络卷，依赖安装与构建在 `/tmp` 镜像目录完成，因此本目录**不含 `node_modules` 与 `.astro`**（`package-lock.json` 已提交，供 CI `npm ci` 使用）。

## 已知偏差

见 `../施工执行记录-v1.md` 第 5 节（D-1~D-7），摘要：

- 全局样式 3 个：`tokens.css` + `site.css` + `starlight.css`（最后一个仅作用于 /notes）
- 404 用 `src/pages/404.astro` + `disable404Route: true`（主站视觉一致，构建零警告）
- 首页论文展示 3 篇、venue 用简称（为满足 900 字限制）
