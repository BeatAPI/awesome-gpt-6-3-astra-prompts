import fs from 'node:fs';
import path from 'node:path';
import { root,all,repo,cats,gh,link,html,fence,contract,json,read,save,writeData,validateRows } from './catalog.mjs';

export const navNames=[repo,'awesome-3d-prompts','gpt-6-3-astra-api','gpt-6-3-astra-mcp','n8n-nodes-gpt-6-3-astra'];
const nav=navNames.map(n=>'['+n+']('+gh+n+')').join(' · ');
const textLink=(label,url)=>'<a href="'+html(url)+'">'+html(label)+'</a>';
const status=(r,zh)=>r.prompt_status==='blueprint'?'BeatAPI Engineering Blueprint':r.prompt_status==='verbatim'?(zh?'逐字原文':'Verbatim prompt'):r.prompt_status==='source-stated'?(zh?'来源说明 · 未披露完整原词':'Source description · no exact prompt'):(zh?'作者陈述':'Creator-stated instruction');
const rows=all();
validateRows(rows);
writeData(json('data/cases.json'));
const usd=n=>'$'+n.toFixed(2);
function prices(zh) {
  const headers=zh?['输入档位','口径','普通输入','缓存命中','缓存写入','输出']:['Input tier','Schedule','Uncached input','Cached input','Cache write','Output'];
  return ['| '+headers.join(' | ')+' |','|---|---|---:|---:|---:|---:|',...contract.rates.flatMap((rates,i)=>
    [rates,contract.standard[i]].map((vals,j)=>'| '+[i?'> 272K':'≤ 272K',j?'OpenAI Standard':'BeatAPI',...vals.map(usd)].join(' | ')+' |'))].join('\n');
}
const toolsTable=zh=>[
  '| '+(zh?'设置':'Setting')+' | Claude Code | Codex CLI | Cursor | OpenCode |',
  '|---|---|---|---|---|',
  '| Base URL | '+Object.values(contract.clients).map(c=>'`'+c.base_url+'`').join(' | ')+' |',
  '| '+(zh?'在哪切换':'Where to switch')+' | '+Object.values(contract.clients).map(c=>'`'+c.setting+'`').join(' | ')+' |'
].join('\n');
function grid(group,zh) {
  const cells=group.map(r=>{
    const title=zh&&r.title_zh?r.title_zh:r.title, dest='./prompts/'+r.slug+'.md';
    const img=r.media_preview||'./assets/'+r.category+'.webp';
    return '<td width="33%" valign="top"><a href="'+dest+'"><img src="'+html(img)+'" alt="'+html(r.media_preview?title:cats[r.category][+zh])+'" width="100%"></a><br><strong>'+textLink(title,dest)+'</strong><br><sub>'+html(status(r,zh))+' · '+html(r.creator_handle)+(r.clock_budget?' · '+html(r.clock_budget):'')+'</sub>'+ (r.prompt_status==='blueprint'?'':'<br><sub>'+textLink(zh?'原始出处':'Original source',r.source_url)+(r.interactive_demo_url?' · '+textLink(zh?'作品或实测页':'Project / evidence',r.interactive_demo_url):'')+'</sub>')+'</td>';
  });
  const lines=[];
  for(let i=0;i<cells.length;i+=3) lines.push('<tr>'+cells.slice(i,i+3).join('')+'</tr>');
  return '<table>\n'+lines.join('\n')+'\n</table>';
}
function readme(zh) {
  const community=json('data/cases.json').length, originals=rows.length-community;
  return [
    '<p align="center"><a href="'+link()+'"><img src="./assets/readme-hero.webp" alt="GPT-6.3 Astra Prompt Atlas" width="100%"></a></p>',
    zh?'<p align="center"><a href="https://youtu.be/VirHRkHwaPc"><strong>▶ 观看 60s 发布演示（EN）</strong></a> · <a href="https://youtu.be/aYf80AfVKVg">日本語</a> · <a href="https://youtu.be/iZKAASBNQUE">한국어</a> · <a href="https://youtu.be/C0U1_O926nM">Русский</a> · <a href="https://youtu.be/M5Qcw3aaJrs">Shorts</a> · <a href="'+link()+'">BeatAPI 实时接口（75% Off）→</a></p>':'<p align="center"><a href="https://youtu.be/VirHRkHwaPc"><strong>▶ Watch 60s Launch Demo (EN)</strong></a> · <a href="https://youtu.be/aYf80AfVKVg">日本語</a> · <a href="https://youtu.be/iZKAASBNQUE">한국어</a> · <a href="https://youtu.be/C0U1_O926nM">Русский</a> · <a href="https://youtu.be/M5Qcw3aaJrs">Shorts</a> · <a href="'+link()+'">Live BeatAPI Pricing (75% Off) →</a></p>',
    '# Awesome GPT-6.3 Astra Prompts'+(zh?' 中文版':''),
    nav,zh?'[English](./README.md)':'[简体中文](./README.zh-CN.md)',
    zh?'用五张抽帧检查 Blender 长镜头的穿模，用三次击掌测音画偏移，或让三个服务读写同一批兼容性夹具。选一张卡片，复制任务说明，按里面的验收条件记录结果。':'Check a Blender dolly shot in five frames, measure the delay between a flash and a clap, or trace an optional field through three services. Open a card for the inputs, instructions and evidence to save.',
    zh?'当前收录 **'+originals+' 套 BeatAPI 原创工程模板**和 **'+community+' 条社区与官方来源记录**。带分类插图的卡片用于标识工作流，实测输出由执行者另存。':'Includes **'+originals+' BeatAPI engineering blueprints** and **'+community+' attributed community and official records**. Category illustrations identify workflows. A measured run needs its own saved output.',
    Object.entries(cats).map(([id,labels])=>'['+labels[+zh]+'](#'+id+')').join(' · '),
    zh?'## 价格与上下文':'## Price and context',
    zh?'2026-12-12，美元 / 100 万 tokens。两档 BeatAPI 报价均与 GPT-6.2 Astra 同价，为表中 OpenAI 标准对照价的 1/4，低 75%。BeatAPI 数值取自当天公开价格接口，官方对照值来自本次定价快照。':'USD per million tokens on 12 December 2026. Both BeatAPI tiers match GPT-6.2 Astra and cost one quarter of the OpenAI Standard comparison (75% less). BeatAPI rates come from the public price feed. The standard rates are the supplied comparison snapshot.',
    prices(zh),
    zh?'上下文 1.05M，最大输出 128K。工具循环推荐 `/v1/responses`；聊天客户端可用 `/v1/chat/completions`。模型 ID 为 `gpt-6.3-astra`。':'Context window 1.05M, maximum output 128K. Use `gpt-6.3-astra` with `/v1/responses` for tool loops or `/v1/chat/completions` for compatible chat clients.',
    zh?'## 切换客户端':'## Switch clients', toolsTable(zh),
    zh?'Codex CLI 选自定义 provider 与 `wire_api = "responses"`。Cursor 选择已添加的模型，OpenCode v2 使用 `'+contract.clients.OpenCode.package+'`，模型选择 `'+contract.clients.OpenCode.model+'`。Claude Code 原生使用 Messages；本快照确认的 Astra 接口是 Responses 与 Chat Completions，直连 Claude Code 前需核实 Messages 路由，或使用本地适配器。':'Select your custom provider and `wire_api = "responses"` in Codex CLI. Add and select the model in Cursor. In OpenCode v2, use `'+contract.clients.OpenCode.package+'` and select `'+contract.clients.OpenCode.model+'`. Claude Code speaks Messages and needs a confirmed Astra Messages route or a local protocol adapter.',
    ...Object.entries(cats).flatMap(([id,l])=>['<a id="'+id+'"></a>\n\n## '+l[+zh],...['case','blueprint'].flatMap(kind=>{
      const matches=rows.filter(r=>r.category===id && (r.prompt_status==='blueprint')===(kind==='blueprint'));
      if (!matches.length) return [];
      return ['### '+(kind==='blueprint'?'BeatAPI Engineering Blueprints':(zh?'社区与官方来源':'Community and official sources')),grid(matches,zh)];
    })]),
    '## FAQ',
    zh?'**Clock 会让 API 自动运行 24 小时吗？**\n\nClock 是执行器给出的墙钟预算。运行端负责记录截止时间、保存检查点，并在成功、预算耗尽或无法继续时停止。':'**What enforces a 24-hour budget?**\n\nThe runner owns the deadline, persists checkpoints and stops on success, budget exhaustion or a blocked dependency. Store wall time separately from token usage.',
    zh?'**怎样区分原文与复现任务？**\n\n`verbatim` 保留公开逐字提示词，`creator-stated` 保留作者披露的制作指令，`source-stated` 表示「来源说明 · 未披露完整原词」，`blueprint` 是 BeatAPI 编写的复现实验。原帖和署名随社区记录保存。':'**How do I read the evidence label?**\n\n`verbatim` preserves a disclosed prompt. `creator-stated` records an instruction the creator described. A `source-stated` record describes a result without disclosing the exact prompt. A `blueprint` is an experiment authored by BeatAPI. Community entries carry attribution and a source permalink.',
    zh?'**音视频怎样验收？**\n\n先确认客户端支持对应容器与原生输入。记录编码、帧率、采样率及文件哈希，回看最大偏差，按时间戳比较人工标注。':'**How do I evaluate media results?**\n\nConfirm the selected client accepts the native input container. Record the codec, frame and sample rates and a file hash. Replay the largest mismatch against a timestamped human annotation.',
    zh?'## 相关仓库':'## Related repositories',nav,
    (zh?'[模型参数与接入](':'[Model reference and API access](')+link()+') · [Contributing](./CONTRIBUTING.md) · [License](./LICENSE.md)'
  ].join('\n\n')+'\n';
}
const dir=path.join(root,'prompts');
fs.mkdirSync(dir,{recursive:true});
const live=new Set(rows.map(r=>r.slug+'.md'));
for (const file of fs.readdirSync(dir)) {
  if (!live.has(file) && file.endsWith('.md') && read('prompts/'+file).startsWith('<!-- Generated case -->')) fs.unlinkSync(path.join(dir,file));
}
for (const r of rows) {
  const source=r.prompt_status==='blueprint'?'BeatAPI original • [collection](../README.md)':textLink(r.creator_handle,r.source_url);
  save('prompts/'+r.slug+'.md',[
    '<!-- Generated case -->','# '+html(r.title),status(r,false)+' · '+html(r.creator_handle)+' · '+cats[r.category][0],source,
    r.source_date?'Source date: '+html(r.source_date):'',r.clock_budget?'Clock budget: '+html(r.clock_budget):'',r.duration?'Media duration: '+html(r.duration):'',
    r.media_preview?'<a href="'+html(r.media_preview)+'"><img src="'+html(r.media_preview)+'" alt="Source-hosted static preview" width="640"></a>':'',
    r.interactive_demo_url?textLink('Open the project or evaluation page',r.interactive_demo_url):'',
    r.direct_video_url?textLink('Watch the source-hosted video',r.direct_video_url):'',
    ...(r.source_metadata.secondary_urls||[]).map(u=>textLink('Supporting source',u)),
    r.prompt_status==='blueprint'?'## Instructions':r.prompt_status==='verbatim'?'## Disclosed prompt':'## '+status(r,false),fence(r.prompt_text),'SHA-256 · `'+r.prompt_sha256+'`',html(r.notes),r.slug==='clock-quadrature'?'[Run the Python reference](../examples/quadrature.py) with `python3 examples/quadrature.py` to print eight CSV measurements.':'',
    '[Back to the gallery](../README.md) · [Model reference]('+link('github','detail')+')'
  ].filter(Boolean).join('\n\n')+'\n');
}
save('README.md',readme(false)); save('README.zh-CN.md',readme(true));
console.log('Built '+rows.length+' details and both READMEs');
