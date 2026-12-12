import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash, randomUUID } from 'node:crypto';
import assert from 'node:assert/strict';

export const root = fileURLToPath(new URL('../', import.meta.url));
export const read = file => fs.readFileSync(path.join(root, file), 'utf8');
export const json = file => JSON.parse(read(file));
export const pretty = value => JSON.stringify(value, null, 2) + '\n';
export function save(file, body) {
  const target = path.join(root, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  const temp = target + '.' + randomUUID() + '.tmp';
  fs.writeFileSync(temp, body);
  fs.renameSync(temp, target);
}
export const repo = 'awesome-gpt-6-3-astra-prompts';
export const gh = 'https://github.com/BeatAPI/';
export const cats = {
  'blender-3d-cinematic': ['Blender & Three.js cinematics', 'Blender 与 Three.js 电影镜头'],
  'persistent-mode': ['Persistent Mode and Clock budgets', 'Persistent Mode 与 Clock 时间预算'],
  'native-audio-video': ['Native audio and video review', '原生音视频回看'],
  'coding-agents': ['Cross-service coding agents and kernels', '跨服务编程 Agent 与计算内核']
};
export const fields = Object.keys(json('data/blueprints.json')[0]);
export const link = (source='github', medium='readme', campaign=repo, pathname='/gpt-6-3-astra-api') =>
  'https://beatapi.io' + pathname + '?' + new URLSearchParams({utm_source:source,utm_medium:medium,utm_campaign:campaign});
export const galleryLink = (source='github', medium='readme', campaign=repo) =>
  link(source, medium, campaign, '/gpt-6-3-astra-prompts');
export const contract = json('data/contract.json');
export const all = () => [...json('data/cases.json'), ...json('data/blueprints.json')];
export const smoke = fs.existsSync(path.join(root,'.isolated-smoke-run')) && process.env.ASTRA_SMOKE === '1';
export const html = v => String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export const fence = text => {
  const marker = '~'.repeat(Math.max(4,...(text.match(/~+/g)||[]).map(x=>x.length+1)));
  return marker+'text\n'+text+'\n'+marker;
};
export function safeUrl(raw) {
  const u = new URL(raw);
  assert(u.protocol === 'https:' && !u.username && !u.password && !/[\s<>"()]/u.test(raw), 'Invalid HTTPS URL');
  if (!smoke || u.hostname !== 'example.invalid') {
    assert(!/(^|\.)(?:example\.(?:com|org|net)|invalid|localhost|test)$/.test(u.hostname), 'Placeholder URL');
  }
  return u;
}
export function canonicalSource(raw) {
  const u = safeUrl(raw);
  if (smoke && u.hostname === 'example.invalid' && /^\/smoke\/[\w-]+$/.test(u.pathname)) return u.origin+u.pathname;
  const x = /^\/([a-z\d_]+)\/status\/(\d+)\/?$/i.exec(u.pathname);
  if (/^(?:www\.)?(?:x|twitter)\.com$/.test(u.hostname) && x) return 'https://x.com/'+x[1]+'/status/'+x[2];
  if (u.hostname==='openai.com' && u.pathname.startsWith('/index/')) return u.origin+u.pathname;
  const rd = /^\/r\/([\w]+)\/comments\/([a-z\d]+)(?:\/[^/]*?(?:\/([a-z\d]+))?)?\/?$/i.exec(u.pathname);
  if (/^(?:(?:www|old|new)\.)?reddit\.com$/.test(u.hostname) && rd) return 'https://www.reddit.com/r/'+rd[1]+'/comments/'+rd[2]+'/'+(rd[3]?'_/'+rd[3]+'/':'');
  throw Error('Expected an original X or Reddit post: '+raw);
}
export function validateRows(rows) {
  const slugs = new Set(), sources = new Set();
  for (const r of rows) {
    assert.deepEqual(Object.keys(r).sort(), [...fields].sort(),'Schema mismatch: '+r.slug);
    for (const key of fields.filter(k=>!['is_3d_featured','source_metadata'].includes(k))) assert.equal(typeof r[key], 'string', key);
    assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(r.slug) && !slugs.has(r.slug),'Invalid or repeated slug '+r.slug);
    assert(Object.hasOwn(cats,r.category) && r.title.trim() && r.prompt_text.trim(),'Missing title, category or prompt');
    assert(/[a-z]/i.test(r.notes) && !/\p{Script=Han}/u.test(r.notes), 'Missing English notes or untranslated commentary: '+r.slug);
    assert.equal(r.model_id,contract.model);
    assert.equal(typeof r.is_3d_featured,'boolean');
    assert.equal(r.prompt_type,r.prompt_status);
    assert.equal(r.prompt_sha256,createHash('sha256').update(r.prompt_text).digest('hex'),'Prompt text differs from its SHA-256');
    assert(r.source_metadata && typeof r.source_metadata==='object' && !Array.isArray(r.source_metadata));
    for(const url of [r.interactive_demo_url,r.direct_video_url,...r.source_metadata.secondary_urls||[]].filter(Boolean)) safeUrl(url);
    if (r.media_preview) safeUrl(r.media_preview);
    assert(!/(?:6[.-]3[- ]sol\b|^\s*keywords\s*:)/im.test([r.title,r.prompt_text,r.notes,r.notes_zh].join('\n')),'Unexpected model or keyword block');
    assert(!r.source_date || /^\d{4}-\d\d-\d\d(?:T[\d:.+-]+Z?)?$/.test(r.source_date),'Bad source date');
    let source;
    if (r.prompt_status === 'blueprint') {
      assert.equal(r.creator_handle,'BeatAPI');
      assert.equal(r.source_url,gh+repo+'/blob/main/prompts/'+r.slug+'.md');
      source=r.source_url;
    } else {
      assert(['verbatim','creator-stated','source-stated'].includes(r.prompt_status) && r.creator_handle.trim(),'Missing evidence status or author');
      source=canonicalSource(r.source_url);
      if (source.startsWith('https://x.com/')) assert.equal(source.split('/')[3].toLowerCase(),r.creator_handle.replace(/^@/,'').toLowerCase(),'X author mismatch');
    }
    const sourcePrompt=source+'|'+r.prompt_sha256;
    assert(!sources.has(sourcePrompt),'Duplicate source and prompt: '+source);
    sources.add(sourcePrompt); slugs.add(r.slug);
  }
}
export const csv = rows => [fields, ...rows.map(r=>fields.map(k=>r[k]))].map(values=>values.map(v=>'"'+(typeof v==='object'?JSON.stringify(v):String(v)).replaceAll('"','""')+'"').join(',')).join('\n')+'\n';
export const jsonl = rows => rows.map(r=>JSON.stringify(r)+'\n').join('');
export function writeData(cases) {
  const rows=[...cases,...json('data/blueprints.json')];
  validateRows(rows);
  save('data/cases.json',pretty(cases));
  save('data/prompts.csv',csv(rows));
  save('data/prompts.jsonl',jsonl(rows));
}
export const digest = s=>createHash('sha256').update(s).digest('hex').slice(0,12);
