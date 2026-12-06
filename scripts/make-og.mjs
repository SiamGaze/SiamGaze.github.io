// 生成 public/og.png（1200×630），用本机 Chrome headless 渲染 HTML，无额外依赖
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync, copyFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const html = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><style>
  html,body{margin:0;padding:0;width:1200px;height:630px;overflow:hidden}
  body{background:#faf9f5;color:#15171a;font-family:"PingFang SC","Noto Sans SC",system-ui,sans-serif;
       box-sizing:border-box;padding:72px 80px;display:flex;flex-direction:column;justify-content:space-between}
  .kicker{font-family:Menlo,monospace;font-size:22px;letter-spacing:.2em;color:#0f6b5c}
  h1{font-family:"Songti SC",Georgia,serif;font-size:76px;line-height:1.16;letter-spacing:-.02em;margin:28px 0 0}
  .lede{font-size:26px;color:#4c5158;max-width:820px;margin-top:24px;line-height:1.6}
  .foot{display:flex;justify-content:space-between;align-items:flex-end;font-size:20px;color:#6b7178}
  .line{height:1px;background:#e3e0d8;margin:32px 0}
  .em{color:#0f6b5c}
</style></head>
<body>
  <div>
    <div class="kicker">具身智能 · 世界模型 · 递归自我改进</div>
    <h1>给具身智能造数据，<br>走向递归<span class="em">自我改进</span></h1>
    <p class="lede">从数据系统到世界模型，再到仿真数据产线与递归自我改进研究。</p>
  </div>
  <div class="line"></div>
  <div class="foot"><span>wgh · 个人主页</span><span>121 篇论文库 / 267 项调研 / 8 子文档</span></div>
</body></html>`;

const dir = mkdtempSync(join(tmpdir(), 'og-'));
const page = join(dir, 'og.html');
writeFileSync(page, html);
execFileSync(CHROME, [
  '--headless=new',
  '--no-sandbox',
  '--disable-gpu',
  '--disable-dev-shm-usage',
  '--hide-scrollbars',
  '--window-size=1200,630',
  '--virtual-time-budget=2000',
  `--user-data-dir=${join(dir, 'profile')}`,
  `--screenshot=${join(dir, 'og.png')}`,
  `file://${page}`,
], { stdio: 'ignore' });
copyFileSync(join(dir, 'og.png'), 'public/og.png');
rmSync(dir, { recursive: true, force: true });
console.log('wrote public/og.png (1200x630)');
