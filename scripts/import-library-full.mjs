// 把本地论文库 papers/metadata/papers.csv 转成站点可用的 library-full.json
// 用法：node scripts/import-library-full.mjs --csv /path/to/papers.csv [--out src/data/library-full.json]
// 只导入元数据（标题/年份/领域/方法/标签/外链），不导入笔记正文与 PDF。
import { readFileSync, writeFileSync } from 'node:fs';

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, cur, i, arr) => {
    if (cur.startsWith('--')) acc.push([cur.slice(2), arr[i + 1]?.startsWith('--') ? '' : arr[i + 1] ?? '']);
    return acc;
  }, []),
);
const csvPath = args.csv;
const outPath = args.out ?? 'src/data/library-full.json';
if (!csvPath) {
  console.error('usage: node scripts/import-library-full.mjs --csv papers.csv [--out src/data/library-full.json]');
  process.exit(1);
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  const src = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) {
      if (c === '"' && src[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else if (c !== '\r') field += c;
  }
  if (field.length || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.some((v) => v.trim() !== ''));
}

const pick = (row, aliases) => {
  for (const a of aliases) if (row[a] != null && String(row[a]).trim() !== '') return String(row[a]).trim();
  return '';
};
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const groupOf = (text) => {
  const t = text.toLowerCase();
  if (/survey|综述|review/.test(t)) return 'reviews';
  if (/world model|world-model|dynamics|imagination|video prediction/.test(t)) return 'foundation';
  if (/vla|vision-language-action|policy|manipulation policy|robot learning/.test(t)) return 'foundation';
  if (/data|dataset|demonstration|simulation|sim2real|synthetic|rendering|generation/.test(t)) return 'data';
  if (/skill|agent|code-as-policy|tool|planning/.test(t)) return 'skills';
  return 'mechanisms';
};
const layersOf = (text) => [...new Set((text.match(/C[1-6]/g) ?? []))].slice(0, 4);
const autonomyOf = (text) => (text.match(/A[0-5]/g) ?? [])[0] ?? '';

const rows = parseCsv(readFileSync(csvPath, 'utf8'));
const header = rows.shift().map((h) => h.trim());
const entries = [];
for (const r of rows) {
  const row = Object.fromEntries(header.map((h, i) => [h, r[i] ?? '']));
  const title = pick(row, ['title', 'name', 'paper_title', '标题']);
  if (!title) continue;
  const abbrev = pick(row, ['abbrev', 'abbr', 'short', 'code', '缩写']);
  const urlRaw = pick(row, ['url', 'link', 'paper_url', 'arxiv', 'arxiv_id', 'doi', 'pdf_url']);
  const arxivMatch = urlRaw.match(/(\d{4}\.\d{4,5})(v\d+)?/);
  const arxiv = arxivMatch ? arxivMatch[1] : (pick(row, ['arxiv_id', 'arxiv']).replace(/^arXiv:/i, '') || '');
  const yearRaw = pick(row, ['year', 'date', 'published', 'pub_year', '年份']);
  const year = Number((yearRaw.match(/\d{4}/) ?? ['0'])[0]) || 0;
  const domain = pick(row, ['domain', 'domains', 'field', 'area', '领域']);
  const method = pick(row, ['method', 'methods', '方法']);
  const tags = pick(row, ['tags', 'tag', 'keywords', 'labels', '标签']);
  const summary = pick(row, ['summary', 'abstract', 'note', 'one_line', 'tldr', '一句话']);
  const text = [title, abbrev, domain, method, tags, summary].join(' ');
  entries.push({
    id: slug(abbrev || title),
    name: title,
    abbrev,
    arxiv,
    url: arxiv ? `https://arxiv.org/abs/${arxiv}` : /^https?:/.test(urlRaw) ? urlRaw : '',
    year,
    group: groupOf(text),
    layers: layersOf([domain, tags].join(' ')),
    autonomy: autonomyOf([domain, tags].join(' ')),
    goal: summary,
    noteEn: summary,
    domain,
    method,
    tags,
  });
}
entries.sort((a, b) => (b.year - a.year) || a.name.localeCompare(b.name));
writeFileSync(outPath, `${JSON.stringify(entries, null, 2)}\n`);
const counts = entries.reduce((acc, e) => ((acc[e.group] = (acc[e.group] ?? 0) + 1), acc), {});
console.log(`imported ${entries.length} papers -> ${outPath}`);
console.log('groups:', counts);
