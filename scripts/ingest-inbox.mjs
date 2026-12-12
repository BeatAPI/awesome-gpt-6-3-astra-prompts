import fs from 'node:fs';
import {createHash} from 'node:crypto';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { root, json, fields, contract, canonicalSource, digest, writeData, validateRows } from './catalog.mjs';

const dry=process.argv.includes('--check');
const args=process.argv.slice(2).filter(a=>a!=='--check');
if (args.length > 1) throw Error('Usage: node scripts/ingest-inbox.mjs [directory]');
const dir=path.resolve(args[0] || '/Users/kkkk/Desktop/KKKK AI Space/00-inbox/gpt-6-3-astra-cases-2026-12-12');
function scan(folder) {
  return fs.readdirSync(folder,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name)).flatMap(e=>{
    if (e.name.startsWith('.') || e.isSymbolicLink()) return [];
    const target=path.join(folder,e.name);
    if (e.isDirectory()) return scan(target);
    return /\.(json|jsonl|ndjson|csv|md|markdown)$/i.test(e.name) ? [target] : [];
  });
}
const cleanKey = k=>k.replace(/([a-z])([A-Z])/g,'$1_$2').toLowerCase().replace(/[\s-]+/g,'_');
const aliases = {slug:['id'],title:['name','标题'],title_zh:['title_cn','中文标题'],category:['category_id','分类'],
  creator_handle:['author_handle','author','creator','handle','作者'],source_url:['post_url','tweet_url','url','permalink','原帖'],
  prompt_text:['prompt','instruction','raw_prompt','original_prompt','提示词'],prompt_status:['prompt_type','prompt_fidelity','fidelity','status','原词类型'],
  media_preview:['preview_url','media_url','thumbnail_url'],duration:['duration_seconds'],clock_budget:['time_budget','clock'],
  source_date:['published_at','post_date','date','created_at'],is_3d_featured:['dual_repo','featured_3d'],model_id:['model'],notes:['note','summary','why_it_works']};
const titles=json('data/titles-en.json');
const englishNotes=json('data/notes-en.json');
function applyEditorialNotes(row) {
  if (Object.hasOwn(englishNotes,row.slug)) row.notes=englishNotes[row.slug];
  return row;
}
const categories={'3d-blender':'blender-3d-cinematic','3d-webgl':'blender-3d-cinematic','native-av':'native-audio-video','coding-agent':'coding-agents'};
function normalize(obj) {
  const raw=Object.fromEntries(Object.entries(obj).map(([k,v])=>[cleanKey(k),v]));
  const row=Object.fromEntries(fields.map(k=>[k, [k,...aliases[k]||[]].map(a=>raw[a]).find(v=>v!==undefined && v!==null) ?? '']));
  const media=raw.media_details || {};
  const meta=typeof row.source_metadata==='string' && row.source_metadata?JSON.parse(row.source_metadata):row.source_metadata;
  row.source_metadata=meta || (raw.id?{category:raw.category,engines:raw.engines||[],secondary_urls:raw.secondary_urls||[],media_details:media,prompt_fidelity:raw.prompt_fidelity||''}:{});
  if (titles[row.slug]) {row.title_zh ||= row.title; row.title=titles[row.slug];}
  if (raw.why_it_works && !raw.notes && /\p{Script=Han}/u.test(raw.why_it_works)) {row.notes_zh ||= raw.why_it_works; row.notes='';}
  row.category=categories[row.category] || row.category;
  row.media_preview ||= media.preview_thumbnail_url || '';
  row.interactive_demo_url ||= media.interactive_demo_url || '';
  row.direct_video_url ||= media.direct_video_url || '';
  const timing=media.duration_or_runtime || '';
  row.duration ||= timing.match(/\b\d+(?:\.\d+)?\s*(?:seconds?|s)\b(?=[^·;]{0,20}(?:video|clip|cut|shot|film|fly-through))/i)?.[0] || '';
  row.clock_budget ||= timing.match(/\b\d+(?:\.\d+)?\s*(?:hours?|h)\b(?=[^·;]{0,25}(?:budget|deadline))/i)?.[0] || '';
  for (const k of ['creator_handle','source_url','media_preview']) {
    const v=row[k];
    if (v && typeof v==='object') row[k]=v.handle || v.url || v.name || '';
  }
  if (!row.source_url && raw.source?.url) row.source_url=raw.source.url;
  if (!row.creator_handle && raw.source?.author) row.creator_handle=raw.source.author.handle || raw.source.author;
  for (const k of fields.filter(k=>!['source_metadata','is_3d_featured'].includes(k))) {
    if (typeof row[k]==='object') throw Error('Non-scalar field '+k);
    row[k]=k==='prompt_text'?String(row[k]):String(row[k]).trim();
  }
  const f=String(row.is_3d_featured).toLowerCase().trim();
  if (!['true','false','1','0','yes','no',''].includes(f)) throw Error('Unknown 3D flag');
  row.is_3d_featured=['true','1','yes'].includes(f);
  row.prompt_status=({'exact':'verbatim','creator_stated':'creator-stated'})[row.prompt_status] || row.prompt_status;
  row.prompt_type=row.prompt_status;
  const hash=createHash('sha256').update(row.prompt_text).digest('hex');
  if (row.prompt_sha256 && row.prompt_sha256!==hash) throw Error('Collector prompt_sha256 mismatch: '+row.slug);
  row.prompt_sha256=hash;
  if (row.prompt_status==='blueprint') {
    const original=originals.find(r=>r.source_url===row.source_url && r.creator_handle===row.creator_handle && r.prompt_text===row.prompt_text && r.category===row.category);
    if (!original) throw Error('Unverified blueprint. Author new first-party records in data/blueprints.json.');
    return original;
  }
  canonicalSource(row.source_url);
  row.model_id ||= contract.model;
  row.slug ||= (row.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60).replace(/-$/,'') || 'case')+'-'+digest(row.source_url);
  return applyEditorialNotes(row);
}
const originals=json('data/blueprints.json');
const key=r=>canonicalSource(r.source_url)+'|'+r.slug;
const existing=json('data/cases.json').map(applyEditorialNotes), bySource=new Map(existing.map(row=>[key(row),row]));
let added=0, duplicates=0;
const files=scan(dir);
if (!files.length) throw Error('No input documents: '+dir);
for (const file of files) {
  if (/^CURATION_REPORT\.md$/i.test(path.basename(file))) continue;
  const raw=JSON.parse(execFileSync('python3',[path.join(root,'scripts/read_inbox.py'),file],{encoding:'utf8',maxBuffer:64*1024*1024}));
  if (!raw.length && !/^(readme|manifest|report|summary)/i.test(path.basename(file))) throw Error('Empty collector file: '+file);
  if (/^(readme|manifest|report|summary|交付|采集说明|核验)/i.test(path.basename(file)) && raw.every(r=>!Object.keys(r).some(k=>['source_url','url','prompt_text','prompt'].includes(cleanKey(k))))) { console.log('Skipped collection notes:',path.basename(file)); continue; }
  for (const [i, item] of raw.entries()) {
    try {
      const row=normalize(item);
      if (row.prompt_status==='blueprint') {duplicates++; continue;}
      const old=bySource.get(key(row));
      if (!old) { bySource.set(key(row),row); added++; continue; }
      if (JSON.stringify(old)!==JSON.stringify(row)) throw Error('Conflicting versions of '+row.source_url);
      duplicates++;
    } catch(e) {throw Error(file+' record '+(i+1)+': '+e.message);}
  }
}
const cases=[...bySource.values()];
if (!added && !duplicates) throw Error('No case records in '+dir);
if(dry) validateRows([...cases,...originals]); else writeData(cases);
console.log(JSON.stringify({added,duplicates,community_total:cases.length,featured_3d:[...cases,...json('data/blueprints.json')].filter(r=>r.is_3d_featured).map(r=>r.slug)},null,2));
