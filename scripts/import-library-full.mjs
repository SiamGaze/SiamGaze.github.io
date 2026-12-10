// 把本地论文库 papers/metadata/papers.csv 转成站点论文库数据（仅元数据）。
// 用法：node scripts/import-library-full.mjs --csv /Volumes/hermes_docs/workspace/papers/metadata/papers.csv
// 输出：public/data/library-full.json（页面运行时 fetch；同时作为构建期统计源）
import { readFileSync, writeFileSync } from 'node:fs';

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, cur, i, arr) => {
    if (cur.startsWith('--')) acc.push([cur.slice(2), arr[i + 1]?.startsWith('--') ? '' : arr[i + 1] ?? '']);
    return acc;
  }, []),
);
const csvPath = args.csv;
const outPath = args.out ?? 'public/data/library-full.json';
if (!csvPath) {
  console.error('usage: node scripts/import-library-full.mjs --csv <papers.csv> [--out public/data/library-full.json]');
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

const splitMulti = (v) => (v ?? '').replace(/；/g, ';').split(';').map((s) => s.trim()).filter(Boolean);
const rows = parseCsv(readFileSync(csvPath, 'utf8'));
const header = rows.shift().map((h) => h.trim());
const get = (row, key) => (row[key] ?? '').trim();
let entries = [];

for (const r of rows) {
  const row = Object.fromEntries(header.map((h, i) => [h, r[i] ?? '']));
  const title = get(row, 'title_en');
  if (!title) continue;
  const id = get(row, 'id') || get(row, 'abbrev');
  const arxiv = /^\d{4}\.\d{4,5}$/.test(id) ? id : (get(row, 'url').match(/arxiv\.org\/abs\/([^/?#]+)/)?.[1] ?? '');
  const urlRaw = get(row, 'url');
  const url = urlRaw || (arxiv ? `https://arxiv.org/abs/${arxiv}` : '');
  const year = Number((get(row, 'year').match(/\d{4}/) ?? ['0'])[0]) || 0;
  const venue = get(row, 'venue') || (get(row, 'source').toLowerCase().includes('arxiv') ? 'arXiv' : '');
  const authors = get(row, 'authors');
  const domain = get(row, 'domain');
  const methods = splitMulti(get(row, 'method'));
  const topics = splitMulti(get(row, 'topic'));
  const tags = splitMulti(get(row, 'tags_extra'));
  entries.push({
    id,
    abbrev: get(row, 'abbrev'),
    title: title.replace(/\$([^$]+)\$/g, '$1'),
    titleZh: get(row, 'title_cn').replace(/\$([^$]+)\$/g, '$1'),
    authors,
    year,
    venue,
    domain,
    methods,
    topics,
    tags,
    url,
    arxiv,
    group: domain || 'other',
    added: get(row, 'reading_date') || get(row, 'added_at'),
  });
}
// 同一 id 可能重复入库：保留字段最完整的一条
const byId = new Map();
for (const e of entries) {
  const prev = byId.get(e.id);
  if (!prev) { byId.set(e.id, e); continue; }
  const score = (x) => [x.titleZh, x.authors, x.venue, x.year].filter(Boolean).length;
  if (score(e) > score(prev)) byId.set(e.id, e);
}
const dupCount = entries.length - byId.size;
entries = [...byId.values()];
entries.sort((a, b) => (b.year - a.year) || a.title.localeCompare(b.title));
writeFileSync(outPath, `${JSON.stringify(entries, null, 0)}\n`);
const domains = entries.reduce((acc, e) => ((acc[e.domain] = (acc[e.domain] ?? 0) + 1), acc), {});
console.log(`imported ${entries.length} papers${dupCount ? ` (deduped ${dupCount})` : ''} -> ${outPath}`);
console.log('domains:', Object.entries(domains).sort((a, b) => b[1] - a[1]).slice(0, 8));
