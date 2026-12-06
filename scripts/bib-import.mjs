// 可选脚本：把 src/assets/papers.bib 转成 src/data/papers.json（人工触发，不在 build 里跑）
// 依赖（可选安装）：npm i -D @retorquere/bibtex-parser
// 注意：该库 v14 是 WASM 包，Node 下必须 initSync；且会做句子大小写归一化，输出需人工过目。
import { initSync, parse } from '@retorquere/bibtex-parser';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

initSync({
  module: readFileSync(
    fileURLToPath(import.meta.resolve('@retorquere/bibtex-parser/bibtex_parser_bg.wasm')),
  ),
});

const bib = readFileSync('src/assets/papers.bib', 'utf8');
const lib = parse(bib, { unsupported: 'ignore' });

const papers = lib.entries
  .map((e) => {
    const f = e.fields;
    const authors = (f.author ?? []).map((a) =>
      a.name ? a.name : [a.firstName, a.lastName].filter(Boolean).join(' '),
    );
    const year = Number(f.year ?? String(f.date ?? '').slice(0, 4)) || 0;
    return {
      id: e.key,
      title: f.title ?? '(untitled)',
      authors,
      venue: f.booktitle ?? f.journal ?? f.publisher ?? '未发表',
      year,
      ...(f.url ? { url: f.url } : {}),
      ...(f.pdf ? { pdf: f.pdf } : {}),
      featured: false,
    };
  })
  .sort((a, b) => b.year - a.year);

writeFileSync('src/data/papers.json', `${JSON.stringify(papers, null, 2)}\n`);
console.log(`wrote src/data/papers.json: ${papers.length} entries`);
if (lib.errors?.length) console.warn('bib parse warnings:', lib.errors);
