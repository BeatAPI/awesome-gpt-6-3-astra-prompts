import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { root,repo,cats,all,fields,read,json,link,validateRows,html,fence,contract } from './catalog.mjs';
const rows=all();
validateRows(rows);
assert(json('data/cases.json').every(r=>r.prompt_status!=='blueprint'));
assert(json('data/blueprints.json').every(r=>r.prompt_status==='blueprint'));
assert.deepEqual(read('data/prompts.jsonl').trimEnd().split('\n').map(s=>JSON.parse(s)),rows);
const checker='import sys,csv,json; f=open(sys.argv[1],newline="",encoding="utf-8"); d=csv.DictReader(f,strict=True); print(json.dumps([d.fieldnames,list(d)]))';
const [columns,parsed]=JSON.parse(execFileSync('python3',['-c',checker,path.join(root,'data/prompts.csv')],{encoding:'utf8',maxBuffer:64*1024*1024}));
assert.deepEqual(columns,fields);
assert.deepEqual(parsed,rows.map(r=>Object.fromEntries(fields.map(k=>[k,typeof r[k]==='object'?JSON.stringify(r[k]):String(r[k])]))));
const meta=json('repo-meta.json');
assert(meta.description && meta.topics.length===20 && new Set(meta.topics).size===20 && meta.topics.every(x=>/^[a-z0-9-]{1,50}$/.test(x)));
for (const r of rows) {
  const detail=read('prompts/'+r.slug+'.md');
  const parts=detail.split(fence(r.prompt_text));
  assert.equal(parts.length,2,'Missing or repeated original text block: '+r.slug);
  const editorial=parts.join('');
  assert(!/\p{Script=Han}/u.test(editorial),'Chinese commentary outside the original text: '+r.slug);
  assert(r.notes.trim() && editorial.split('\n\n').includes(html(r.notes)),'Missing English notes in detail: '+r.slug);
}
const files=['README.md','README.zh-CN.md',...rows.map(r=>'prompts/'+r.slug+'.md')];
for (const file of files) {
  const body=read(file), markup=body.replace(/^(\~{4,})text\n[\s\S]*?^\1$/gm,'');
  assert(!/(?:6[.-]3[- ]sol|^\s*keywords\s*:)/im.test(body));
  if(file.startsWith('README')){
    assert(body.includes('<a href="'+link()+'"><img src="./assets/readme-hero.webp"'));
    const faq=body.split('## FAQ')[1]?.split('\n## ')[0] ?? '';
    for(const label of ['verbatim','creator-stated','source-stated','blueprint']) assert(faq.includes(label),'Missing FAQ label '+label+' in '+file);
    assert(body.includes(contract.clients.OpenCode.setting) && body.includes(contract.clients.OpenCode.package),'OpenCode configuration missing in '+file);
    for(const k of Object.keys(cats)) assert(body.includes('id="'+k+'"'));
    for(const r of rows) assert(body.includes('./prompts/'+r.slug+'.md'));
  }
  for (const m of markup.matchAll(/(?:href="|src="|\]\()([^")\n]+)["\)]/g)) {
    const href=m[1].replaceAll('&amp;','&');
    assert(!/^(?:#|TODO|TBD|about:blank)$/i.test(href),'Placeholder in '+file);
    if (href.startsWith('#')) {assert(markup.includes('id="'+href.slice(1)+'"'));continue;}
    if (!href.startsWith('https://')) {assert(fs.existsSync(path.resolve(root,path.dirname(file),href)),file+' broken: '+href);continue;}
    const u=new URL(href);
    if(u.hostname==='beatapi.io'){
      assert.equal(u.pathname,'/gpt-6-3-astra-api');
      assert.equal(u.searchParams.get('utm_campaign'),repo);
      assert.equal(u.searchParams.get('utm_source'),'github');
      assert.equal(u.searchParams.get('utm_medium'),file.startsWith('prompts/')?'detail':'readme');
    }
  }
}
for (const name of ['readme-hero',...Object.keys(cats)]) {
  const buf=fs.readFileSync(path.join(root,'assets',name+'.webp'));assert.equal(buf.toString('ascii',8,12),'WEBP');
}
console.log('Validated '+rows.length+' rows field by field in CSV and JSONL, '+files.length+' documents, local targets, attribution, hero UTMs and 20 topics.');
