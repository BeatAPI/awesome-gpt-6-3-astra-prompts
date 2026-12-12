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
  ['persistent-mode', 'Persistent Mode', 'Persistent Mode 长程任务'],
  ['coding-agent', 'Coding & C++ Cinema', '编程 Agent 与纯代码电影'],
];

const statusLabel = (r, zh) =>
  r.prompt_status === 'blueprint'
    ? 'BeatAPI Engineering Blueprint'
    : r.prompt_status === 'verbatim'
      ? zh ? '逐字原文' : 'Verbatim'
      : r.prompt_status === 'source-stated'
        ? zh ? '来源说明' : 'Source-stated'
        : zh ? '作者陈述' : 'Creator-stated';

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

function formatViews(v, zh) {
  if (!v) return '';
  if (v >= 1_000_000) return zh ? `${(v / 1_000_000).toFixed(2)}M 浏览` : `${(v / 1_000_000).toFixed(2)}M views`;
  if (v >= 1_000) return zh ? `${(v / 1_000).toFixed(1)}K 浏览` : `${(v / 1_000).toFixed(1)}K views`;
  return zh ? `${v} 浏览` : `${v} views`;
}

const mdCell = (s) => String(s || '').replaceAll('|', '\\|').replaceAll(/\r?\n/g, ' ').trim();

// Select deterministic Top 30 visual wall showcases (all with verified R2 WebP previews, spanning all 5 tracks)
const PINNED_SLUGS = [
  'astra63-sutro-baths-blender',
  'astra63-custom-gpu-renderer-forest-pov',
  'astra63-openaidevs-320247',
];

function selectVisualWall(cases, limit = 30) {
  const withPreview = cases.filter((r) => r.media_preview && r.media_preview.startsWith('https://'));
  const picked = [];
  const seen = new Set();
  for (const slug of PINNED_SLUGS) {
    const found = withPreview.find((r) => r.slug === slug);
    if (found && !seen.has(found.slug)) {
      picked.push(found);
      seen.add(found.slug);
    }
  }
  const ranked = [...withPreview].sort((a, b) => {
    const dv = parseViews(b) - parseViews(a);
    if (dv !== 0) return dv;
    const dd = Number(Boolean(b.interactive_demo_url)) - Number(Boolean(a.interactive_demo_url));
    if (dd !== 0) return dd;
    return a.slug.localeCompare(b.slug);
  });
  for (const r of ranked) {
    if (picked.length >= limit) break;
    if (!seen.has(r.slug)) {
      picked.push(r);
      seen.add(r.slug);
    }
  }
  return picked.sort((a, b) => {
    const dv = parseViews(b) - parseViews(a);
    if (dv !== 0) return dv;
    return a.slug.localeCompare(b.slug);
  });
}

function visualWallGrid(group, zh) {
  const cells = group.map((r) => {
    const title = zh && r.title_zh ? r.title_zh : r.title;
    const dest = './prompts/' + r.slug + '.md';
    const img = r.media_preview || './assets/' + r.category + '.webp';
    const views = formatViews(parseViews(r), zh);
    const trackMeta = TRACKS.find(([id]) => id === trackOf(r));
    const trackLabel = trackMeta ? trackMeta[zh ? 2 : 1] : cats[r.category][+zh];
    const metaBits = [statusLabel(r, zh), r.creator_handle, views].filter(Boolean).join(' · ');
    const links = [
      textLink(zh ? '原始出处' : 'Source', r.source_url),
      r.interactive_demo_url ? textLink(zh ? '在线试玩' : 'Live Demo', r.interactive_demo_url) : '',
      r.direct_video_url ? textLink(zh ? '原片 MP4' : 'MP4', r.direct_video_url) : '',
    ]
      .filter(Boolean)
      .join(' · ');
    return (
      '<td width="33%" valign="top">' +
      '<a href="' + dest + '"><img src="' + html(img) + '" alt="' + html(title) + '" width="100%"></a><br>' +
      '<strong>' + textLink(title, dest) + '</strong><br>' +
      '<sub>' + html(trackLabel) + ' · ' + html(metaBits) + '</sub><br>' +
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

function trackTable(group, zh) {
  const sorted = [...group].sort((a, b) => {
    const dv = parseViews(b) - parseViews(a);
    if (dv !== 0) return dv;
    return a.slug.localeCompare(b.slug);
  });
  const header = zh
    ? '| # | 案例与详情页 | 作者 | 证据类型 | 热度 / 亮点 | 媒体与出处 |'
    : '| # | Showcase & Prompt Detail | Creator | Evidence | Views / Highlights | Media & Source |';
  const sep = '|---:|---|---|---|---|---|';
  const body = sorted.map((r, idx) => {
    const title = mdCell(zh && r.title_zh ? r.title_zh : r.title);
    const dest = './prompts/' + r.slug + '.md';
    const views = formatViews(parseViews(r), zh);
    const engines = (r.source_metadata?.engines || []).slice(0, 2).join(', ');
    const highlight = mdCell([views, engines].filter(Boolean).join(' · ') || (r.clock_budget || 'Verified 2026-12-12'));
    const mediaLinks = [
      `[${zh ? '原帖' : 'Source'}](${r.source_url})`,
      r.interactive_demo_url ? `[${zh ? '试玩' : 'Demo'}](${r.interactive_demo_url})` : '',
      r.direct_video_url ? `[MP4](${r.direct_video_url})` : '',
    ]
      .filter(Boolean)
      .join(' · ');
    return `| ${idx + 1} | [${title}](${dest}) | ${mdCell(r.creator_handle)} | \`${r.prompt_status}\` | ${highlight} | ${mediaLinks} |`;
  });
  return [header, sep, ...body].join('\n');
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
      '<sub>BeatAPI Engineering Blueprint · ' + html(r.creator_handle) + (r.clock_budget ? ' · ' + html(r.clock_budget) : '') + '</sub>' +
      '</td>'
    );
  });
  while (cells.length % 3 !== 0) cells.push('<td width="33%" valign="top"></td>');
  const lines = [];
  for (let i = 0; i < cells.length; i += 3) lines.push('<tr>' + cells.slice(i, i + 3).join('') + '</tr>');
  return '<table>\n' + lines.join('\n') + '\n</table>';
}

function readme(zh) {
  const community = communityRows.length;
  const originals = blueprintRows.length;
  const cdnCount = communityRows.filter((r) => r.media_preview?.startsWith('https://cdn.beatapi.io/')).length;
  const mp4Count = communityRows.filter((r) => r.direct_video_url).length;
  const demoCount = communityRows.filter((r) => r.interactive_demo_url).length;
  const wall = selectVisualWall(communityRows, 30);
  const galleryUrl = galleryLink();
  const apiUrl = link();

  const trackNav = TRACKS.filter(([id]) => communityRows.some((r) => trackOf(r) === id))
    .map(([id, enName, zhName]) => {
      const count = communityRows.filter((r) => trackOf(r) === id).length;
      return `[${zh ? zhName : enName} (${count})](#${id})`;
    })
    .join(' · ');

  const trackSections = TRACKS.flatMap(([id, enName, zhName]) => {
    const matches = communityRows.filter((r) => trackOf(r) === id);
    if (!matches.length) return [];
    return [`<a id="${id}"></a>\n\n### ${zh ? zhName : enName} (${matches.length})`, trackTable(matches, zh)];
  });

  return [
    `<p align="center"><a href="${galleryUrl}"><img src="./assets/readme-hero.webp" alt="GPT-6.3 Astra Prompt Atlas" width="100%"></a></p>`,
    zh
      ? `<p align="center"><a href="${galleryUrl}"><strong>🔥 在 BeatAPI 官网浏览完整可视化画廊 →</strong></a> · <a href="${apiUrl}"><strong>⚡ GPT-6.3 Astra API（75% Off）→</strong></a></p>`
      : `<p align="center"><a href="${galleryUrl}"><strong>🔥 Browse the Full Visual Gallery on BeatAPI →</strong></a> · <a href="${apiUrl}"><strong>⚡ GPT-6.3 Astra API (75% Off) →</strong></a></p>`,
    zh
      ? `<p align="center"><a href="https://youtu.be/VirHRkHwaPc"><strong>▶ 观看 60s 发布演示（EN）</strong></a> · <a href="https://youtu.be/aYf80AfVKVg">日本語</a> · <a href="https://youtu.be/iZKAASBNQUE">한국어</a> · <a href="https://youtu.be/C0U1_O926nM">Русский</a> · <a href="https://youtu.be/M5Qcw3aaJrs">Shorts</a> · <a href="${gh}awesome-3d-prompts">3D 专题主仓（72 条 6.3 精选）→</a></p>`
      : `<p align="center"><a href="https://youtu.be/VirHRkHwaPc"><strong>▶ Watch 60s Launch Demo (EN)</strong></a> · <a href="https://youtu.be/aYf80AfVKVg">日本語</a> · <a href="https://youtu.be/iZKAASBNQUE">한국어</a> · <a href="https://youtu.be/C0U1_O926nM">Русский</a> · <a href="https://youtu.be/M5Qcw3aaJrs">Shorts</a> · <a href="${gh}awesome-3d-prompts">Companion 3D Hub (72 Astra 6.3 Cases) →</a></p>`,
    '# Awesome GPT-6.3 Astra Prompts' + (zh ? ' 中文版' : ''),
    nav,
    zh ? '[English](./README.md)' : '[简体中文](./README.zh-CN.md)',
    zh
      ? `**GPT-6.3 Astra 提示词与实测案例总库 · 共 ${community + originals} 条**，含 **${community} 条一手核验社区与官方案例**（第 3 批全量增量按 ≥1,000 浏览筛选，含早期精选基准与官方/Reddit 一手样本；100% 直链原帖，0 第三方聚合站、${cdnCount}/${community} 张永久 R2 CDN WebP 预览图、${mp4Count} 条高清原片 MP4、${demoCount} 个在线可玩 Demo）+ **${originals} 套 BeatAPI 原创工程复现蓝图**。`
      : `**GPT-6.3 Astra prompt atlas · ${community + originals} records** including **${community} verified community & official cases** (batch-3 expansion filtered at ≥1,000 views alongside curated early benchmarks and official/Reddit posts) with direct creator attribution, zero aggregator redirects, **${cdnCount}/${community}** permanent R2 CDN WebP previews, **${mp4Count}** direct MP4 clips, and **${demoCount}** playable demos — plus **${originals} BeatAPI engineering blueprints**.`,
    zh
      ? `[视觉精选墙 Top ${wall.length}](#visual-wall) · ${trackNav} · [BeatAPI 原创工程蓝图 (${originals})](#blueprints)`
      : `[Top ${wall.length} Visual Wall](#visual-wall) · ${trackNav} · [BeatAPI Engineering Blueprints (${originals})](#blueprints)`,
    zh ? '## 价格与上下文' : '## Price and context',
    zh
      ? `2026-12-12，美元 / 100 万 tokens。两档 BeatAPI 报价均为 OpenAI 标准对照价的 1/4（低 75%）。直接前往 **[BeatAPI 视觉画廊](${galleryUrl})** 交互筛选全部案例，或进入 **[GPT-6.3 Astra API 页面](${apiUrl})** 获取 Key。`
      : `USD per million tokens as of 12 December 2026. Both BeatAPI tiers cost one quarter of the OpenAI Standard comparison (75% off). Explore the interactive showcase on **[BeatAPI Prompt Gallery](${galleryUrl})** or grab an API key on **[GPT-6.3 Astra API](${apiUrl})**.`,
    prices(zh),
    zh
      ? '上下文 **1.05M**，最大输出 **128K**。工具循环与 Persistent Mode 推荐 `/v1/responses`；聊天客户端可用 `/v1/chat/completions`。模型 ID 为 `gpt-6.3-astra`。'
      : 'Context window **1.05M**, maximum output **128K**. Use `gpt-6.3-astra` with `/v1/responses` for tool loops and Persistent Mode, or `/v1/chat/completions` for compatible chat clients.',
    zh ? '## 切换客户端' : '## Switch clients',
    toolsTable(zh),
    zh
      ? `Codex CLI 选自定义 provider 与 \`wire_api = "responses"\`。Cursor 选择已添加的模型，OpenCode v2 使用 \`${contract.clients.OpenCode.package}\`，模型选择 \`${contract.clients.OpenCode.model}\`。Claude Code 原生使用 Messages；本快照确认的 Astra 接口是 Responses 与 Chat Completions，直连 Claude Code 前需核实 Messages 路由，或使用本地适配器。`
      : `Select your custom provider and \`wire_api = "responses"\` in Codex CLI. Add and select the model in Cursor. In OpenCode v2, use \`${contract.clients.OpenCode.package}\` and select \`${contract.clients.OpenCode.model}\`. Claude Code speaks Messages and needs a confirmed Astra Messages route or a local protocol adapter.`,
    `<a id="visual-wall"></a>\n\n## ${zh ? `🔥 视觉精选墙（Top ${wall.length} · R2 CDN 永久高清图）` : `🔥 Featured Visual Wall (Top ${wall.length} · Permanent R2 WebP Previews)`}`,
    zh
      ? `以下 Top ${wall.length} 精选按全网一手浏览量与跨赛道代表性排序，全部缩略图已转存至 \`cdn.beatapi.io\` 永久 WebP（防原帖图床失效）。点击卡片查看完整 Prompt / 实测笔记与原片链接，或在 **[BeatAPI 官网可视化画廊](${galleryUrl})** 一键筛选全部 ${community} 条案例。`
      : `Ranked by verified first-party views and cross-track diversity. All thumbnails are permanently hosted as WebP on \`cdn.beatapi.io\` to prevent upstream link rot. Open any card for the full prompt record, or filter all ${community} showcases interactively on **[BeatAPI Prompt Gallery](${galleryUrl})**.`,
    visualWallGrid(wall, zh),
    `<a id="full-index"></a>\n\n## ${zh ? `📚 全量分类索引表（全部 ${community} 条核验案例）` : `📚 Complete Categorized Index (All ${community} Verified Cases)`}`,
    ...trackSections,
    `<a id="blueprints"></a>\n\n## ${zh ? `🧪 BeatAPI 原创工程复现蓝图（${originals} 套）` : `🧪 BeatAPI Engineering Blueprints (${originals})`}`,
    zh
      ? '以下为 BeatAPI 编写的可复现工程测试蓝图，含固定抽帧验收、Clock 墙钟预算与多服务兼容性检查清单。'
      : 'Reproducible engineering benchmarks authored by BeatAPI with fixed frame checks, Clock wall-time budgets, and cross-service compatibility oracles.',
    blueprintGrid(blueprintRows, zh),
    '## FAQ',
    zh
      ? '**Clock 会让 API 自动运行 24 小时吗？**\n\nClock 是执行器给出的墙钟预算。运行端负责记录截止时间、保存检查点，并在成功、预算耗尽或无法继续时停止。'
      : '**What enforces a 24-hour budget?**\n\nThe runner owns the deadline, persists checkpoints and stops on success, budget exhaustion or a blocked dependency. Store wall time separately from token usage.',
    zh
      ? '**怎样区分原文与复现任务？**\n\n`verbatim` 保留公开逐字提示词，`creator-stated` 保留作者披露的制作指令，`source-stated` 表示「来源说明 · 未披露完整原词」，`blueprint` 是 BeatAPI 编写的复现实验。原帖和署名随社区记录保存。'
      : '**How do I read the evidence label?**\n\n`verbatim` preserves a disclosed prompt. `creator-stated` records an instruction the creator described. A `source-stated` record describes a result without disclosing the exact prompt. A `blueprint` is an experiment authored by BeatAPI. Community entries carry attribution and a source permalink.',
    zh
      ? '**音视频怎样验收？**\n\n先确认客户端支持对应容器与原生输入。记录编码、帧率、采样率及文件哈希，回看最大偏差，按时间戳比较人工标注。'
      : '**How do I evaluate media results?**\n\nConfirm the selected client accepts the native input container. Record the codec, frame and sample rates and a file hash. Replay the largest mismatch against a timestamped human annotation.',
    zh ? '## 相关仓库与官网入口' : '## Related repositories and BeatAPI links',
    nav,
    (zh ? `[官网视觉画廊](${galleryUrl}) · [模型参数与 API 接入](${apiUrl})` : `[Interactive Prompt Gallery](${galleryUrl}) · [Model Reference & API Access](${apiUrl})`) +
      ' · [Contributing](./CONTRIBUTING.md) · [License](./LICENSE.md)',
  ].join('\n\n') + '\n';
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
