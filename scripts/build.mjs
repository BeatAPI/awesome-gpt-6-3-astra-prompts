import fs from 'node:fs';
import path from 'node:path';
import { root, all, repo, cats, gh, link, galleryLink, html, fence, contract, json, read, save, writeData, validateRows } from './catalog.mjs';

export const navNames = [repo, 'awesome-3d-prompts', 'gpt-6-3-astra-api', 'gpt-6-3-astra-mcp', 'n8n-nodes-gpt-6-3-astra'];
const nav = navNames.map((n) => `[${n}](${gh}${n})`).join(' · ');
const textLink = (label, url) => `<a href="${html(url)}">${html(label)}</a>`;

const TRACKS = [
  ['3d-blender', '3D & Blender', '3D 与 Blender'],
  ['3d-webgl', '3D Web Games & WebGL', '3D 网页游戏与 WebGL'],
  ['native-av', 'Native Audio & Video', '原生音视频与多模态'],
  ['coding-agent', 'Coding & C++ Cinema', '编程 Agent 与纯代码电影'],
  ['persistent-mode', 'Persistent Mode', 'Persistent Mode 长程任务'],
];

// Curated Top 18 hero showcases (100% visually verified finished frames across tracks)
const FEATURED_SLUGS = [
  'astra63-sutro-baths-blender',
  'astra63-crystal-palace-blender',
  'astra63-qingming-scroll-blender',
  'astra63-wandering-earth-elevator-blender',
  'astra63-custom-gpu-renderer-forest-pov',
  'astra63-zombie-city-blender-threejs',
  'astra63-dark-fantasy-rpg-single-html',
  'astra63-1h11m-open-3d-world-html',
  'astra63-three-body-dual-vector-foil',
  'astra63-japanese-castle-night-24m',
  'astra63-dimillian-555557',
  'astra63-gabrielchua-840666',
  'astra63-nayuengin-193778',
  'astra63-nayuengin-656823',
  'astra63-rainandust-754778',
  'astra63-nayuengin-166902',
  'astra63-emollick-802165',
  'astra63-blender-mcp-jukebox-sfx',
];

// Keep logo/wordmark-style entries at the tail of their track rather than top rows
const DEMOTE_SLUGS = new Set([
  'astra63-official-persistent-math-kernelgen',
  'astra63-fal-mcp-blender-character-rigging',
]);

const statusFull = (r, zh) =>
  r.prompt_status === 'blueprint'
    ? 'BeatAPI Engineering Blueprint'
    : r.prompt_status === 'verbatim'
      ? zh ? '逐字原文' : 'Verbatim prompt'
      : r.prompt_status === 'source-stated'
        ? zh ? '来源说明 · 未披露完整原词' : 'Source description · no exact prompt'
        : zh ? '作者陈述' : 'Creator-stated instruction';

const rows = all();
validateRows(rows);
const communityRows = json('data/cases.json');
const blueprintRows = json('data/blueprints.json');
writeData(communityRows);

const usd = (n) => '$' + n.toFixed(2);
function prices(zh) {
  const headers = zh
    ? ['输入档位', '口径', '普通输入', '缓存命中', '缓存写入', '输出']
    : ['Input tier', 'Schedule', 'Uncached input', 'Cached input', 'Cache write', 'Output'];
  return [
    '| ' + headers.join(' | ') + ' |',
    '|---|---|---:|---:|---:|---:|',
    ...contract.rates.flatMap((rates, i) =>
      [rates, contract.standard[i]].map(
        (vals, j) => '| ' + [i ? '> 272K' : '≤ 272K', j ? 'OpenAI Standard' : 'BeatAPI', ...vals.map(usd)].join(' | ') + ' |',
      ),
    ),
  ].join('\n');
}

const toolsTable = (zh) =>
  [
    '| ' + (zh ? '设置' : 'Setting') + ' | Claude Code | Codex CLI | Cursor | OpenCode |',
    '|---|---|---|---|---|',
    '| Base URL | ' + Object.values(contract.clients).map((c) => '`' + c.base_url + '`').join(' | ') + ' |',
    '| ' + (zh ? '在哪切换' : 'Where to switch') + ' | ' + Object.values(contract.clients).map((c) => '`' + c.setting + '`').join(' | ') + ' |',
  ].join('\n');

function trackOf(r) {
  const rawCat = r.source_metadata?.category;
  if (rawCat && TRACKS.some(([id]) => id === rawCat)) return rawCat;
  if (r.category === 'blender-3d-cinematic') return '3d-blender';
  if (r.category === 'native-audio-video') return 'native-av';
  if (r.category === 'persistent-mode') return 'persistent-mode';
  return 'coding-agent';
}

function parseViews(r) {
  const eng = r.source_metadata?.media_details?.engagement || '';
  const m = /([\d,]+(?:\.\d+)?)\s*([KM])?\+?\s*views/i.exec(eng);
  if (!m) return 0;
  const base = Number(m[1].replaceAll(',', ''));
  const unit = (m[2] || '').toUpperCase();
  return Math.round(base * (unit === 'M' ? 1_000_000 : unit === 'K' ? 1_000 : 1));
}

function galleryGrid(group, zh) {
  const cells = group.map((r) => {
    const title = zh && r.title_zh ? r.title_zh : r.title;
    const dest = './prompts/' + r.slug + '.md';
    const img = r.media_preview || './assets/' + r.category + '.webp';
    const links = [
      html(r.creator_handle),
      textLink(zh ? '提示词' : 'Prompt', dest),
      textLink(zh ? '原帖' : 'Source', r.source_url),
      r.interactive_demo_url ? textLink(zh ? '试玩' : 'Demo', r.interactive_demo_url) : '',
    ]
      .filter(Boolean)
      .join(' · ');
    return (
      '<td width="33%" valign="top">' +
      '<a href="' + dest + '"><img src="' + html(img) + '" alt="' + html(title) + '" width="100%"></a><br>' +
      '<strong>' + textLink(title, dest) + '</strong><br>' +
      '<sub>' + links + '</sub>' +
      '</td>'
    );
  });
  while (cells.length % 3 !== 0) cells.push('<td width="33%" valign="top"></td>');
  const lines = [];
  for (let i = 0; i < cells.length; i += 3) {
    lines.push('<tr>' + cells.slice(i, i + 3).join('') + '</tr>');
  }
  return '<table>\n' + lines.join('\n') + '\n</table>';
}

function blueprintGrid(group, zh) {
  const cells = group.map((r) => {
    const title = zh && r.title_zh ? r.title_zh : r.title;
    const dest = './prompts/' + r.slug + '.md';
    const img = './assets/' + r.category + '.webp';
    return (
      '<td width="33%" valign="top">' +
      '<a href="' + dest + '"><img src="' + html(img) + '" alt="' + html(cats[r.category][+zh]) + '" width="100%"></a><br>' +
      '<strong>' + textLink(title, dest) + '</strong><br>' +
      '<sub>' + html(r.creator_handle) + (r.clock_budget ? ' · ' + html(r.clock_budget) : '') + ' · ' + textLink(zh ? '查看蓝图' : 'Blueprint', dest) + '</sub>' +
      '</td>'
    );
  });
  while (cells.length % 3 !== 0) cells.push('<td width="33%" valign="top"></td>');
  const lines = [];
  for (let i = 0; i < cells.length; i += 3) lines.push('<tr>' + cells.slice(i, i + 3).join('') + '</tr>');
  return '<table>\n' + lines.join('\n') + '\n</table>';
}

function sortTrack(items) {
  return [...items].sort((a, b) => {
    const da = DEMOTE_SLUGS.has(a.slug) ? 1 : 0;
    const db = DEMOTE_SLUGS.has(b.slug) ? 1 : 0;
    if (da !== db) return da - db;
    const dv = parseViews(b) - parseViews(a);
    if (dv !== 0) return dv;
    return a.slug.localeCompare(b.slug);
  });
}

function readme(zh) {
  const community = communityRows.length;
  const originals = blueprintRows.length;
  const galleryUrl = galleryLink();
  const apiUrl = link();

  const bySlug = new Map(communityRows.map((r) => [r.slug, r]));
  const featured = FEATURED_SLUGS.map((s) => bySlug.get(s)).filter(Boolean);
  const featuredSet = new Set(featured.map((r) => r.slug));

  const trackGroups = TRACKS.map(([id, enName, zhName]) => {
    const remaining = sortTrack(communityRows.filter((r) => trackOf(r) === id && !featuredSet.has(r.slug)));
    return { id, enName, zhName, items: remaining };
  }).filter((g) => g.items.length > 0);

  const tocBits = [
    featured.length ? `[${zh ? `精选大片 (${featured.length})` : `Featured (${featured.length})`}](#visual-wall)` : '',
    ...trackGroups.map((g) => `[${zh ? g.zhName : g.enName} (${g.items.length})](#${g.id})`),
    `[${zh ? `工程蓝图 (${originals})` : `Blueprints (${originals})`}](#blueprints)`,
  ].filter(Boolean);

  const trackSections = trackGroups.flatMap((g) => [
    `<a id="${g.id}"></a>\n\n## ${zh ? g.zhName : g.enName} (${g.items.length})`,
    galleryGrid(g.items, zh),
  ]);

  const apiDetails = zh
    ? [
        '<details>',
        '<summary><strong>GPT-6.3 Astra API 价格与客户端接入速查（可选展开）</strong></summary>',
        '',
        `上下文 **1.05M**，最大输出 **128K**，模型 ID \`gpt-6.3-astra\`（推荐 \`/v1/responses\`，兼容 \`/v1/chat/completions\`）。以下为 2026-12-12 美元 / 100 万 tokens 口径（BeatAPI 为 OpenAI 标准对照价 1/4），前往 **[GPT-6.3 Astra API](${apiUrl})** 获取 Key：`,
        '',
        prices(true),
        '',
        toolsTable(true),
        '',
        `OpenCode v2 使用 \`${contract.clients.OpenCode.package}\`，模型选 \`${contract.clients.OpenCode.model}\`。Claude Code 原生使用 Messages，直连前需确认路由或通过本地协议桥转发。`,
        '</details>',
      ].join('\n')
    : [
        '<details>',
        '<summary><strong>GPT-6.3 Astra API Pricing & Client Setup (Optional)</strong></summary>',
        '',
        `Context **1.05M**, max output **128K**, model ID \`gpt-6.3-astra\` (\`/v1/responses\` recommended; \`/v1/chat/completions\` supported). USD per 1M tokens as of 12 December 2026 (BeatAPI is 1/4 of OpenAI Standard). Grab a key on **[GPT-6.3 Astra API](${apiUrl})**:`,
        '',
        prices(false),
        '',
        toolsTable(false),
        '',
        `In OpenCode v2 use \`${contract.clients.OpenCode.package}\` with model \`${contract.clients.OpenCode.model}\`. Claude Code natively speaks Messages and requires a confirmed Messages route or local bridge.`,
        '</details>',
      ].join('\n');

  const faqDetails = [
    '<details>',
    zh
      ? '<summary><strong>常见说明与证据标签（FAQ）</strong></summary>'
      : '<summary><strong>FAQ & Evidence Labels</strong></summary>',
    '',
    zh
      ? '- **证据标签**：`verbatim` 为公开逐字原词，`creator-stated` 为作者披露的制作指令，`source-stated` 为来源说明（未披露完整原词），`blueprint` 为 BeatAPI 原创复现实验。'
      : '- **Evidence labels**: `verbatim` preserves a disclosed prompt, `creator-stated` records creator-described instructions, `source-stated` summarizes a result without an exact prompt, and `blueprint` is a reproducible experiment authored by BeatAPI.',
    zh
      ? '- **Clock 墙钟预算**：Clock 预算由运行端负责检查点与超时终止，API 仍按单次请求的实际 token 计费。'
      : '- **Clock budgets**: The runner enforces wall-clock deadlines and checkpoints; API billing still tracks tokens per request.',
    zh
      ? '- **版权与署名**：所有社区案例均保留原作者与原帖直链；仓库汇编元数据与原创蓝图采用 CC BY 4.0 协议。'
      : '- **Attribution**: Every community entry keeps original creator attribution and a direct source link; compilation metadata and original blueprints are CC BY 4.0.',
    '</details>',
  ].join('\n');

  return [
    `<p align="center"><a href="${galleryUrl}"><img src="./assets/readme-hero.webp" alt="Awesome GPT-6.3 Astra Prompts" width="100%"></a></p>`,
    '# Awesome GPT-6.3 Astra Prompts' + (zh ? ' 中文版' : ''),
    zh
      ? `人工逐帧筛选的 **${community} 条 GPT-6.3 Astra 视觉实测案例与提示词**，覆盖 Blender 3D、WebGL 游戏、原生音视频、纯代码电影与 Persistent Mode，另附 **${originals} 套原创工程复现蓝图**。每条均配永久高清成品图并直链原作者原帖。`
      : `A visually curated gallery of **${community} GPT-6.3 Astra showcases and prompts** across Blender 3D, WebGL games, native audio/video, coding cinema, and Persistent Mode — plus **${originals} reproducible engineering blueprints**. Every entry includes a verified finished-frame preview and links straight to the original creator post.`,
    zh
      ? `[在线交互画廊](${galleryUrl}) · [GPT-6.3 Astra API](${apiUrl}) · [3D 专题主仓](${gh}awesome-3d-prompts) · [English](./README.md)`
      : `[Browse Interactive Gallery](${galleryUrl}) · [GPT-6.3 Astra API](${apiUrl}) · [3D Hub](${gh}awesome-3d-prompts) · [简体中文](./README.zh-CN.md)`,
    tocBits.join(' · '),
    featured.length
      ? `<a id="visual-wall"></a>\n\n## ${zh ? `精选案例画廊 (${featured.length})` : `Featured Showcase (${featured.length})`}\n\n${galleryGrid(featured, zh)}`
      : `<a id="visual-wall"></a>`,
    ...trackSections,
    `<a id="blueprints"></a>\n\n## ${zh ? `原创工程复现蓝图 (${originals})` : `Engineering Blueprints (${originals})`}`,
    blueprintGrid(blueprintRows, zh),
    apiDetails,
    faqDetails,
    zh ? '## 相关仓库' : '## Related',
    nav,
    (zh ? `[在线画廊](${galleryUrl}) · [API 文档](${apiUrl})` : `[Interactive Gallery](${galleryUrl}) · [API Reference](${apiUrl})`) +
      ' · [Contributing](./CONTRIBUTING.md) · [License](./LICENSE.md)',
    !zh && '[Google Flow API alternative (Veo 3.1)](https://beatapi.io/veo-3.1-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-gpt-6-3-astra-prompts) · [Compare workflows](https://beatapi.io/blog/google-flow-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-gpt-6-3-astra-prompts)',
  ]
    .filter(Boolean)
    .join('\n\n') + '\n';
}

const dir = path.join(root, 'prompts');
fs.mkdirSync(dir, { recursive: true });
const live = new Set(rows.map((r) => r.slug + '.md'));
for (const file of fs.readdirSync(dir)) {
  if (!live.has(file) && file.endsWith('.md') && read('prompts/' + file).startsWith('<!-- Generated case -->')) {
    fs.unlinkSync(path.join(dir, file));
  }
}

for (const r of rows) {
  const source = r.prompt_status === 'blueprint' ? 'BeatAPI original • [collection](../README.md)' : textLink(r.creator_handle, r.source_url);
  const trackMeta = TRACKS.find(([id]) => id === trackOf(r));
  const trackName = trackMeta ? trackMeta[1] : cats[r.category][0];
  const engagement = r.source_metadata?.media_details?.engagement || '';
  const isExcerpt = r.prompt_status !== 'blueprint' && r.prompt_status !== 'verbatim';
  const excerptNotice = isExcerpt
    ? '> Note: The creator did not separately publish a verbatim prompt. Below is the preserved first-party post summary or excerpt (UTF-8 SHA-256 verified); open the original source link above for full thread context.'
    : '';
  save(
    'prompts/' + r.slug + '.md',
    [
      '<!-- Generated case -->',
      '# ' + r.title,
      statusFull(r, false) + ' · ' + r.creator_handle + ' · ' + trackName,
      source,
      r.source_date ? 'Source date: ' + r.source_date : '',
      engagement ? 'Observed engagement: ' + engagement : '',
      r.clock_budget ? 'Clock budget: ' + r.clock_budget : '',
      r.duration ? 'Media duration: ' + r.duration : '',
      r.media_preview ? `<a href="${html(r.media_preview)}"><img src="${html(r.media_preview)}" alt="${html(r.title)} preview" width="640"></a>` : '',
      r.interactive_demo_url ? textLink('Open the interactive demo / project page', r.interactive_demo_url) : '',
      r.direct_video_url ? textLink('Watch the source-hosted MP4 video', r.direct_video_url) : '',
      ...(r.source_metadata.secondary_urls || []).map((u) => textLink('Supporting source', u)),
      r.prompt_status === 'blueprint'
        ? '## Instructions'
        : r.prompt_status === 'verbatim'
          ? '## Disclosed prompt'
          : '## ' + statusFull(r, false),
      excerptNotice,
      fence(r.prompt_text),
      'SHA-256 · `' + r.prompt_sha256 + '`',
      r.notes,
      r.slug === 'clock-quadrature' ? '[Run the Python reference](../examples/quadrature.py) with `python3 examples/quadrature.py` to print eight CSV measurements.' : '',
      `[Back to the gallery](../README.md) · [Interactive Gallery](${galleryLink('github', 'detail')}) · [Model API](${link('github', 'detail')})`,
    ]
      .filter(Boolean)
      .join('\n\n') + '\n',
  );
}

save('README.md', readme(false));
save('README.zh-CN.md', readme(true));
console.log(`Built ${rows.length} details (${communityRows.length} community + ${blueprintRows.length} blueprints) and both READMEs`);
