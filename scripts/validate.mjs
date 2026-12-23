import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { root, repo, cats, all, fields, read, json, link, galleryLink, validateRows, fence, contract, smoke } from './catalog.mjs';

const rows = all();
validateRows(rows);
const cases = json('data/cases.json');
assert(cases.every((r) => r.prompt_status !== 'blueprint'));
assert(json('data/blueprints.json').every((r) => r.prompt_status === 'blueprint'));
// Enforce 100% permanent R2 WebP previews on real community cases (zero placeholder cards)
if (!smoke) {
  for (const r of cases) {
    assert(
      r.media_preview && r.media_preview.startsWith('https://cdn.beatapi.io/prompt-gallery/gpt-6-3-astra/'),
      'Missing permanent R2 WebP preview for community case: ' + r.slug,
    );
  }
}
assert.deepEqual(read('data/prompts.jsonl').trimEnd().split('\n').map((s) => JSON.parse(s)), rows);

const checker = 'import sys,csv,json; f=open(sys.argv[1],newline="",encoding="utf-8"); d=csv.DictReader(f,strict=True); print(json.dumps([d.fieldnames,list(d)]))';
const [columns, parsed] = JSON.parse(execFileSync('python3', ['-c', checker, path.join(root, 'data/prompts.csv')], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }));
assert.deepEqual(columns, fields);
assert.deepEqual(parsed, rows.map((r) => Object.fromEntries(fields.map((k) => [k, typeof r[k] === 'object' ? JSON.stringify(r[k]) : String(r[k])]))));

const meta = json('repo-meta.json');
assert(meta.description && meta.topics.length === 20 && new Set(meta.topics).size === 20 && meta.topics.every((x) => /^[a-z0-9-]{1,50}$/.test(x)));

for (const r of rows) {
  const detail = read('prompts/' + r.slug + '.md');
  const parts = detail.split(fence(r.prompt_text));
  assert.equal(parts.length, 2, 'Missing or repeated original text block: ' + r.slug);
  const editorial = parts.join('');
  assert(!/\p{Script=Han}/u.test(editorial), 'Chinese commentary outside the original text: ' + r.slug);
  assert(r.notes.trim() && editorial.split('\n\n').includes(r.notes), 'Missing English notes in detail: ' + r.slug);
}

const files = ['README.md', 'README.zh-CN.md', ...rows.map((r) => 'prompts/' + r.slug + '.md')];
const ALLOWED_BEATAPI_PATHS = new Set(['/gpt-6-3-astra-api', '/gpt-6-3-astra-prompts']);

for (const file of files) {
  const body = read(file);
  const markup = body.replace(/^(\~{4,})text\n[\s\S]*?^\1$/gm, '');
  assert(!/(?:6[.-]3[- ]sol\b|^\s*keywords\s*:)/im.test(body), 'Forbidden model/keyword block in ' + file);
  if (file.startsWith('README')) {
    assert(!body.includes('\\n'), 'Literal newline escape in ' + file);
    assert(body.includes('<a href="' + galleryLink() + '"><img src="./assets/readme-hero.webp"'), 'Hero link mismatch in ' + file);
    assert(body.includes(link()), 'Missing API CTA link in ' + file);
    assert(body.includes('id="visual-wall"'), 'Missing visual-wall anchor in ' + file);
    // Ensure gallery-first layout: visual-wall appears before any <details> pricing/FAQ block
    const wallIdx = body.indexOf('id="visual-wall"');
    const detailsIdx = body.indexOf('<details>');
    assert(wallIdx > 0 && detailsIdx > wallIdx, 'Gallery must precede optional details blocks in ' + file);
    for (const label of ['verbatim', 'creator-stated', 'source-stated', 'blueprint']) {
      assert(body.includes(label), 'Missing evidence label ' + label + ' in ' + file);
    }
    assert(body.includes(contract.clients.OpenCode.setting) && body.includes(contract.clients.OpenCode.package), 'OpenCode configuration missing in ' + file);
    for (const r of rows) assert(body.includes('./prompts/' + r.slug + '.md'), 'Missing detail link ' + r.slug + ' in ' + file);
  }
  for (const m of markup.matchAll(/(?:href="|src="|\]\()([^")\n]+)["\)]/g)) {
    const href = m[1].replaceAll('&amp;', '&');
    assert(!/^(?:#|TODO|TBD|about:blank)$/i.test(href), 'Placeholder in ' + file);
    if (href.startsWith('#')) {
      assert(markup.includes('id="' + href.slice(1) + '"'), 'Broken anchor ' + href + ' in ' + file);
      continue;
    }
    if (!href.startsWith('https://')) {
      assert(fs.existsSync(path.resolve(root, path.dirname(file), href)), file + ' broken: ' + href);
      continue;
    }
    const u = new URL(href);
    if (u.hostname === 'beatapi.io') {
      assert(ALLOWED_BEATAPI_PATHS.has(u.pathname) || (file === 'README.md' && ['/veo-3.1-api', '/blog/google-flow-api'].includes(u.pathname)), 'Unexpected beatapi.io path ' + u.pathname + ' in ' + file);
      assert.equal(u.searchParams.get('utm_campaign'), repo);
      assert.equal(u.searchParams.get('utm_source'), 'github');
      assert.equal(u.searchParams.get('utm_medium'), file.startsWith('prompts/') ? 'detail' : 'readme');
    }
  }
}

for (const name of ['readme-hero', ...Object.keys(cats)]) {
  const buf = fs.readFileSync(path.join(root, 'assets', name + '.webp'));
  assert.equal(buf.toString('ascii', 8, 12), 'WEBP');
}

console.log(`Validated ${rows.length} rows field by field in CSV and JSONL, ${files.length} documents, 100% R2 WebP previews, gallery-first layout, hero/API UTMs and 20 topics.`);
