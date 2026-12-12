<p align="center"><a href="https://beatapi.io/gpt-6-3-astra-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-gpt-6-3-astra-prompts"><img src="./assets/readme-hero.webp" alt="GPT-6.3 Astra Prompt Atlas" width="100%"></a></p>

<p align="center"><a href="https://youtu.be/VirHRkHwaPc"><strong>▶ 观看 60s 发布演示（EN）</strong></a> · <a href="https://youtu.be/aYf80AfVKVg">日本語</a> · <a href="https://youtu.be/iZKAASBNQUE">한국어</a> · <a href="https://youtu.be/C0U1_O926nM">Русский</a> · <a href="https://youtu.be/M5Qcw3aaJrs">Shorts</a> · <a href="https://beatapi.io/gpt-6-3-astra-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-gpt-6-3-astra-prompts">BeatAPI 实时接口（75% Off）→</a></p>

# Awesome GPT-6.3 Astra Prompts 中文版

[awesome-gpt-6-3-astra-prompts](https://github.com/BeatAPI/awesome-gpt-6-3-astra-prompts) · [awesome-3d-prompts](https://github.com/BeatAPI/awesome-3d-prompts) · [gpt-6-3-astra-api](https://github.com/BeatAPI/gpt-6-3-astra-api) · [gpt-6-3-astra-mcp](https://github.com/BeatAPI/gpt-6-3-astra-mcp) · [n8n-nodes-gpt-6-3-astra](https://github.com/BeatAPI/n8n-nodes-gpt-6-3-astra)

[English](./README.md)

用五张抽帧检查 Blender 长镜头的穿模，用三次击掌测音画偏移，或让三个服务读写同一批兼容性夹具。选一张卡片，复制任务说明，按里面的验收条件记录结果。

当前收录 **9 套 BeatAPI 原创工程模板**和 **30 条社区与官方来源记录**。带分类插图的卡片用于标识工作流，实测输出由执行者另存。

[Blender 与 Three.js 电影镜头](#blender-3d-cinematic) · [Persistent Mode 与 Clock 时间预算](#persistent-mode) · [原生音视频回看](#native-audio-video) · [跨服务编程 Agent 与计算内核](#coding-agents)

## 价格与上下文

2026-12-12，美元 / 100 万 tokens。两档 BeatAPI 报价均与 GPT-6.2 Astra 同价，为表中 OpenAI 标准对照价的 1/4，低 75%。BeatAPI 数值取自当天公开价格接口，官方对照值来自本次定价快照。

| 输入档位 | 口径 | 普通输入 | 缓存命中 | 缓存写入 | 输出 |
|---|---|---:|---:|---:|---:|
| ≤ 272K | BeatAPI | $2.00 | $0.10 | $2.50 | $10.00 |
| ≤ 272K | OpenAI Standard | $8.00 | $0.40 | $10.00 | $40.00 |
| > 272K | BeatAPI | $4.00 | $0.20 | $5.00 | $15.00 |
| > 272K | OpenAI Standard | $16.00 | $0.80 | $20.00 | $60.00 |

上下文 1.05M，最大输出 128K。工具循环推荐 `/v1/responses`；聊天客户端可用 `/v1/chat/completions`。模型 ID 为 `gpt-6.3-astra`。

## 切换客户端

| 设置 | Claude Code | Codex CLI | Cursor | OpenCode |
|---|---|---|---|---|
| Base URL | `https://api.beatapi.io` | `https://api.beatapi.io/v1` | `https://api.beatapi.io/v1` | `https://api.beatapi.io/v1` |
| 在哪切换 | `ANTHROPIC_BASE_URL` | `model_providers.beatapi.base_url` | `Override OpenAI Base URL` | `providers.beatapi.settings.baseURL` |

Codex CLI 选自定义 provider 与 `wire_api = "responses"`。Cursor 选择已添加的模型，OpenCode v2 使用 `@opencode/ai/providers/openai-compatible/responses`，模型选择 `beatapi/gpt-6.3-astra`。Claude Code 原生使用 Messages；本快照确认的 Astra 接口是 Responses 与 Chat Completions，直连 Claude Code 前需核实 Messages 路由，或使用本地适配器。

<a id="blender-3d-cinematic"></a>

## Blender 与 Three.js 电影镜头

### 社区与官方来源

<table>
<tr><td width="33%" valign="top"><a href="./prompts/astra63-sutro-baths-blender.md"><img src="https://pbs.twimg.com/amplify_video_thumb/2131475520286326784/img/JNVMCLcgV3DeC7ul?format=jpg&amp;name=medium" alt="旧金山历史建筑 Sutro Baths 60秒 4K Blender 电影级重建 + 子 Agent 消 CG 感自审" width="100%"></a><br><strong><a href="./prompts/astra63-sutro-baths-blender.md">旧金山历史建筑 Sutro Baths 60秒 4K Blender 电影级重建 + 子 Agent 消 CG 感自审</a></strong><br><sub>逐字原文 · @sharifshameem</sub><br><sub><a href="https://x.com/sharifshameem/status/2131470229683548483">原始出处</a></sub></td><td width="33%" valign="top"><a href="./prompts/astra63-crystal-palace-blender.md"><img src="https://pbs.twimg.com/amplify_video_thumb/2131286426536792064/img/DxmP4aAt6yYkazbw?format=jpg&amp;name=medium" alt="伦敦 1936 毁灭水晶宫（Crystal Palace）4K Cycles 电影级重建 + 真人视频动作参考" width="100%"></a><br><strong><a href="./prompts/astra63-crystal-palace-blender.md">伦敦 1936 毁灭水晶宫（Crystal Palace）4K Cycles 电影级重建 + 真人视频动作参考</a></strong><br><sub>作者陈述 · @Dimillian</sub><br><sub><a href="https://x.com/Dimillian/status/2131468152685121921">原始出处</a></sub></td><td width="33%" valign="top"><a href="./prompts/astra63-qingming-scroll-blender.md"><img src="https://pbs.twimg.com/ext_tw_video_thumb/2131543046588354560/pu/img/fuV8DPSfsxIH6ozQ?format=jpg&amp;name=medium" alt="《清明上河图》3D Blender 北宋实景世界（含早点铺擀面皮微细节 + 子 Agent 消 CG 感）" width="100%"></a><br><strong><a href="./prompts/astra63-qingming-scroll-blender.md">《清明上河图》3D Blender 北宋实景世界（含早点铺擀面皮微细节 + 子 Agent 消 CG 感）</a></strong><br><sub>逐字原文 · @Khazix0918</sub><br><sub><a href="https://x.com/Khazix0918/status/2131535183144996911">原始出处</a></sub></td></tr>
<tr><td width="33%" valign="top"><a href="./prompts/astra63-wandering-earth-elevator-blender.md"><img src="https://pbs.twimg.com/ext_tw_video_thumb/2131543117048479744/pu/img/EglOWXNbZ7jWe-xT?format=jpg&amp;name=medium" alt="《流浪地球 2》太空电梯 60 秒 4K Blender 连续镜头（自动配阿鲲原声）" width="100%"></a><br><strong><a href="./prompts/astra63-wandering-earth-elevator-blender.md">《流浪地球 2》太空电梯 60 秒 4K Blender 连续镜头（自动配阿鲲原声）</a></strong><br><sub>逐字原文 · @Khazix0918</sub><br><sub><a href="https://x.com/Khazix0918/status/2131536108823662964">原始出处</a></sub></td><td width="33%" valign="top"><a href="./prompts/astra63-paris-metro-1to1-webgl.md"><img src="https://pbs.twimg.com/amplify_video_thumb/2131296453607690240/img/5d1q9G9L0mdOLcHX?format=jpg&amp;name=medium" alt="巴黎地铁 1:1 全 16 线实时数据 3D 浏览器模拟器（可当司机开地铁 + 音视频参考还原音效）" width="100%"></a><br><strong><a href="./prompts/astra63-paris-metro-1to1-webgl.md">巴黎地铁 1:1 全 16 线实时数据 3D 浏览器模拟器（可当司机开地铁 + 音视频参考还原音效）</a></strong><br><sub>逐字原文 · @Dimillian</sub><br><sub><a href="https://x.com/Dimillian/status/2131480908460957867">原始出处</a> · <a href="https://metro-paris-simulator.openai.chatgpt.site/">作品或实测页</a></sub></td><td width="33%" valign="top"><a href="./prompts/astra63-linea-gt-24h-racing-game.md"><img src="https://pbs.twimg.com/amplify_video_thumb/2131467595647754240/img/yaUj5mSwoS3tPvSs?format=jpg&amp;name=medium" alt="Linea GT：单条 Prompt + 24 小时 Persistent Mode 做出完整 3D 赛车游戏（8 车 8 赛道 32 生涯赛）" width="100%"></a><br><strong><a href="./prompts/astra63-linea-gt-24h-racing-game.md">Linea GT：单条 Prompt + 24 小时 Persistent Mode 做出完整 3D 赛车游戏（8 车 8 赛道 32 生涯赛）</a></strong><br><sub>作者陈述 · @skirano</sub><br><sub><a href="https://x.com/skirano/status/2131468244158726622">原始出处</a></sub></td></tr>
<tr><td width="33%" valign="top"><a href="./prompts/astra63-aftershock-oneshot-destruction.md"><img src="https://pbs.twimg.com/media/HZSJT9UWwAAbiih?format=jpg&amp;name=large" alt="Aftershock：单次提示（One-Shot）生成 3D 城市物理破坏多人浏览器游戏" width="100%"></a><br><strong><a href="./prompts/astra63-aftershock-oneshot-destruction.md">Aftershock：单次提示（One-Shot）生成 3D 城市物理破坏多人浏览器游戏</a></strong><br><sub>来源说明 · 未披露完整原词 · @mattshumer_</sub><br><sub><a href="https://x.com/mattshumer_/status/2131474253505573013">原始出处</a> · <a href="https://www.spawn.co/@mattshumer/aftershock">作品或实测页</a></sub></td><td width="33%" valign="top"><a href="./prompts/astra63-slopwater-underwater-3d-game.md"><img src="./assets/blender-3d-cinematic.webp" alt="Blender 与 Three.js 电影镜头" width="100%"></a><br><strong><a href="./prompts/astra63-slopwater-underwater-3d-game.md">Slopwater：Subnautica + Outer Wilds 风格 3D 深海探索浏览器游戏</a></strong><br><sub>来源说明 · 未披露完整原词 · @theo</sub><br><sub><a href="https://x.com/theo/status/2131472985521607127">原始出处</a> · <a href="https://games.tslop.org">作品或实测页</a></sub></td><td width="33%" valign="top"><a href="./prompts/astra63-gta-35-blender-models-threejs.md"><img src="./assets/blender-3d-cinematic.webp" alt="Blender 与 Three.js 电影镜头" width="100%"></a><br><strong><a href="./prompts/astra63-gta-35-blender-models-threejs.md">GTA 风格 3D 开放世界浏览器游戏（Python 驱动 Blender 从零建 35 个 3D 模型 + Three.js）</a></strong><br><sub>作者陈述 · @kimmonismus</sub><br><sub><a href="https://x.com/kimmonismus/status/2131522912675156443">原始出处</a></sub></td></tr>
<tr><td width="33%" valign="top"><a href="./prompts/astra63-foundry-shift-6v6-shooter.md"><img src="https://pbs.twimg.com/amplify_video_thumb/2131466002604933120/img/6P1ZXNxF5bkNcnhF?format=jpg&amp;name=medium" alt="FOUNDRY SHIFT：6v6 机器人 3D 射击游戏（含全代码合成空间音效与预告片配乐）" width="100%"></a><br><strong><a href="./prompts/astra63-foundry-shift-6v6-shooter.md">FOUNDRY SHIFT：6v6 机器人 3D 射击游戏（含全代码合成空间音效与预告片配乐）</a></strong><br><sub>作者陈述 · @VraserX</sub><br><sub><a href="https://x.com/VraserX/status/2131466276329455851">原始出处</a> · <a href="https://foundry-shift.vraserx.chatgpt.site/">作品或实测页</a></sub></td><td width="33%" valign="top"><a href="./prompts/astra63-rubiks-cube-shatter-blender.md"><img src="https://pbs.twimg.com/amplify_video_thumb/2131509557167861760/img/9VEUIqd0r5ff5ByG?format=jpg&amp;name=medium" alt="Blender 魔方还原与物理粉碎特效（38 分钟 $5.79 vs Claude Fable 5.2 1h51m $65.52）" width="100%"></a><br><strong><a href="./prompts/astra63-rubiks-cube-shatter-blender.md">Blender 魔方还原与物理粉碎特效（38 分钟 $5.79 vs Claude Fable 5.2 1h51m $65.52）</a></strong><br><sub>作者陈述 · @MrTacticalX</sub><br><sub><a href="https://x.com/MrTacticalX/status/2131509628622053841">原始出处</a></sub></td><td width="33%" valign="top"><a href="./prompts/astra63-robotic-hand-blender-bench.md"><img src="https://pbs.twimg.com/amplify_video_thumb/2131501039333330944/img/xyQpmv_ODwYQuIXA?format=jpg&amp;name=medium" alt="Blender Cycles 机械手建模拟合与动画基准（GPT-6.3 vs 6.2 · RTX 4070 本地渲染）" width="100%"></a><br><strong><a href="./prompts/astra63-robotic-hand-blender-bench.md">Blender Cycles 机械手建模拟合与动画基准（GPT-6.3 vs 6.2 · RTX 4070 本地渲染）</a></strong><br><sub>作者陈述 · @AmirMushich</sub><br><sub><a href="https://x.com/AmirMushich/status/2131503993704816766">原始出处</a></sub></td></tr>
<tr><td width="33%" valign="top"><a href="./prompts/astra63-fal-mcp-blender-character-rigging.md"><img src="https://pbs.twimg.com/amplify_video_thumb/2131559149771042816/img/ToXLYKCZdPHzUexP?format=jpg&amp;name=medium" alt="Codex + fal MCP 角色制作全自动管线（概念图 → Blender 3D 建模 → 骨骼绑定 → 动画）" width="100%"></a><br><strong><a href="./prompts/astra63-fal-mcp-blender-character-rigging.md">Codex + fal MCP 角色制作全自动管线（概念图 → Blender 3D 建模 → 骨骼绑定 → 动画）</a></strong><br><sub>来源说明 · 未披露完整原词 · @fal</sub><br><sub><a href="https://x.com/fal/status/2131547952401309803">原始出处</a> · <a href="https://astraboy-sky-circuit.vercel.app/">作品或实测页</a></sub></td><td width="33%" valign="top"><a href="./prompts/astra63-ohmyunicorn-tinyworld-threejs.md"><img src="https://ohmyunicorn.com/labs/dream-loop/tinyworld-astra63/og.jpg" alt="OhMyUnicorn Three.js 卡通星球 4 轮标准化基准（平均 12 分钟 $2.99，4/4 可玩 0 JS 报错）" width="100%"></a><br><strong><a href="./prompts/astra63-ohmyunicorn-tinyworld-threejs.md">OhMyUnicorn Three.js 卡通星球 4 轮标准化基准（平均 12 分钟 $2.99，4/4 可玩 0 JS 报错）</a></strong><br><sub>逐字原文 · u/Timisageek</sub><br><sub><a href="https://www.reddit.com/r/OpenAI/comments/1yioji0/gpt63_astra_is_a_beast_at_3d_and_costs_nothing_o/">原始出处</a> · <a href="https://ohmyunicorn.com/labs/dream-loop/tinyworld-astra63/">作品或实测页</a></sub></td><td width="33%" valign="top"><a href="./prompts/astra63-ohmyunicorn-warship-blender.md"><img src="https://ohmyunicorn.com/labs/dream-loop/blender-cruiser-astra63/img/reference.jpg" alt="OhMyUnicorn Blender 导弹巡洋舰 3 档基准（High 档 11.7 分钟 $2.67、302,688 三角面完胜全系竞品）" width="100%"></a><br><strong><a href="./prompts/astra63-ohmyunicorn-warship-blender.md">OhMyUnicorn Blender 导弹巡洋舰 3 档基准（High 档 11.7 分钟 $2.67、302,688 三角面完胜全系竞品）</a></strong><br><sub>逐字原文 · u/Timisageek</sub><br><sub><a href="https://www.reddit.com/r/OpenAI/comments/1yioji0/gpt63_astra_is_a_beast_at_3d_and_costs_nothing_o/">原始出处</a> · <a href="https://ohmyunicorn.com/labs/dream-loop/blender-cruiser-astra63/">作品或实测页</a></sub></td></tr>
</table>

### BeatAPI Engineering Blueprints

<table>
<tr><td width="33%" valign="top"><a href="./prompts/blender-dolly.md"><img src="./assets/blender-3d-cinematic.webp" alt="Blender 与 Three.js 电影镜头" width="100%"></a><br><strong><a href="./prompts/blender-dolly.md">穿过微缩拱廊的长镜头</a></strong><br><sub>BeatAPI Engineering Blueprint · BeatAPI · 4h</sub></td><td width="33%" valign="top"><a href="./prompts/blender-turntable.md"><img src="./assets/blender-3d-cinematic.webp" alt="Blender 与 Three.js 电影镜头" width="100%"></a><br><strong><a href="./prompts/blender-turntable.md">给拉丝金属转台布光</a></strong><br><sub>BeatAPI Engineering Blueprint · BeatAPI · 4h</sub></td><td width="33%" valign="top"><a href="./prompts/threejs-rail.md"><img src="./assets/blender-3d-cinematic.webp" alt="Blender 与 Three.js 电影镜头" width="100%"></a><br><strong><a href="./prompts/threejs-rail.md">校准 Three.js 轨道镜头</a></strong><br><sub>BeatAPI Engineering Blueprint · BeatAPI · 6h</sub></td></tr>
</table>

<a id="persistent-mode"></a>

## Persistent Mode 与 Clock 时间预算

### 社区与官方来源

<table>
<tr><td width="33%" valign="top"><a href="./prompts/astra63-custom-gpu-renderer-forest-pov.md"><img src="https://pbs.twimg.com/amplify_video_thumb/2131537682861879296/img/BXnfhK8tswbDWYcF?format=jpg&amp;name=medium" alt="6 小时 Persistent Mode 从零手写 C++/Rust GPU 自定义渲染器：40 秒黄昏森林车内 POV 宽银幕电影镜头" width="100%"></a><br><strong><a href="./prompts/astra63-custom-gpu-renderer-forest-pov.md">6 小时 Persistent Mode 从零手写 C++/Rust GPU 自定义渲染器：40 秒黄昏森林车内 POV 宽银幕电影镜头</a></strong><br><sub>逐字原文 · @dkundel · 6h</sub><br><sub><a href="https://x.com/dkundel/status/2131537806073684464">原始出处</a></sub></td><td width="33%" valign="top"><a href="./prompts/astra63-official-launch-film-persistent.md"><img src="https://pbs.twimg.com/amplify_video_thumb/2131513768555257856/img/zWa-o6SzOFrKrnhc?format=jpg&amp;name=medium" alt="单个 Codex Persistent Mode 线程导演 GPT-6.3 Astra 官方发布片（Python UI + Blender 机械臂物理仿真 + 自动挑 BGM 卡点）" width="100%"></a><br><strong><a href="./prompts/astra63-official-launch-film-persistent.md">单个 Codex Persistent Mode 线程导演 GPT-6.3 Astra 官方发布片（Python UI + Blender 机械臂物理仿真 + 自动挑 BGM 卡点）</a></strong><br><sub>逐字原文 · @dkundel · 6.5h</sub><br><sub><a href="https://x.com/dkundel/status/2131522632688291959">原始出处</a></sub></td><td width="33%" valign="top"><a href="./prompts/astra63-instructor-24h-rewrite.md"><img src="./assets/persistent-mode.webp" alt="Persistent Mode 与 Clock 时间预算" width="100%"></a><br><strong><a href="./prompts/astra63-instructor-24h-rewrite.md">24 小时 Persistent Mode 重写开源库 Instructor v2.0.0（代码减半、提速 100×）</a></strong><br><sub>作者陈述 · @jxnlco</sub><br><sub><a href="https://x.com/jxnlco/status/2131467510889447474">原始出处</a></sub></td></tr>
<tr><td width="33%" valign="top"><a href="./prompts/astra63-official-persistent-math-kernelgen.md"><img src="https://cdn.openai.com/mdx-assets/53ee3208-92f2-4220-bf6a-045fcc4ed950/d04bac52-f7d9-4cdb-8046-d4de651ee1ea.318c52cd.jpg" alt="OpenAI 官方 24h Persistent Mode 基准：开放数学研究题 78.5% &amp; 定制 AI 芯片算子 KernelGen 1P 76.5%" width="100%"></a><br><strong><a href="./prompts/astra63-official-persistent-math-kernelgen.md">OpenAI 官方 24h Persistent Mode 基准：开放数学研究题 78.5% &amp; 定制 AI 芯片算子 KernelGen 1P 76.5%</a></strong><br><sub>来源说明 · 未披露完整原词 · @OpenAI</sub><br><sub><a href="https://openai.com/index/introducing-gpt-6-3-astra/">原始出处</a> · <a href="https://openai.com/index/introducing-gpt-6-3-astra/">作品或实测页</a></sub></td></tr>
</table>

### BeatAPI Engineering Blueprints

<table>
<tr><td width="33%" valign="top"><a href="./prompts/clock-quadrature.md"><img src="./assets/persistent-mode.webp" alt="Persistent Mode 与 Clock 时间预算" width="100%"></a><br><strong><a href="./prompts/clock-quadrature.md">按时间预算比较数值积分</a></strong><br><sub>BeatAPI Engineering Blueprint · BeatAPI · 4h</sub></td><td width="33%" valign="top"><a href="./prompts/clock-matrix.md"><img src="./assets/persistent-mode.webp" alt="Persistent Mode 与 Clock 时间预算" width="100%"></a><br><strong><a href="./prompts/clock-matrix.md">断点续做 CPU 矩阵核实验</a></strong><br><sub>BeatAPI Engineering Blueprint · BeatAPI · 24h</sub></td></tr>
</table>

<a id="native-audio-video"></a>

## 原生音视频回看

### 社区与官方来源

<table>
<tr><td width="33%" valign="top"><a href="./prompts/astra63-drone-flight-3d-tiktok-reconstruct.md"><img src="https://pbs.twimg.com/amplify_video_thumb/2131467474139017216/img/bQGnWqd8Z3mT8LRO?format=jpg&amp;name=medium" alt="2 小时融合无人机航拍 + 飞手手部双视频：逆向重建 3D 飞行场景与操控教学 TikTok 短片" width="100%"></a><br><strong><a href="./prompts/astra63-drone-flight-3d-tiktok-reconstruct.md">2 小时融合无人机航拍 + 飞手手部双视频：逆向重建 3D 飞行场景与操控教学 TikTok 短片</a></strong><br><sub>作者陈述 · @jxnlco</sub><br><sub><a href="https://x.com/jxnlco/status/2131467509379588455">原始出处</a></sub></td><td width="33%" valign="top"><a href="./prompts/astra63-messi-goal-tactical-explainer.md"><img src="https://pbs.twimg.com/amplify_video_thumb/2131468514510901248/img/SsBqMYfjz5F1Xj1O?format=jpg&amp;name=medium" alt="梅西对埃及进球 30 分钟全自动战术解说视频（原生看球 + 评分 + 箭头测距 + 配音 + 原创钢琴曲）" width="100%"></a><br><strong><a href="./prompts/astra63-messi-goal-tactical-explainer.md">梅西对埃及进球 30 分钟全自动战术解说视频（原生看球 + 评分 + 箭头测距 + 配音 + 原创钢琴曲）</a></strong><br><sub>作者陈述 · @TheMoustafa_</sub><br><sub><a href="https://x.com/TheMoustafa_/status/2131471102853722370">原始出处</a></sub></td><td width="33%" valign="top"><a href="./prompts/astra63-official-tennis-3d-trajectory.md"><img src="https://pbs.twimg.com/ext_tw_video_thumb/2131542912601333760/pu/img/kNg5gTV0o83i4P5x?format=jpg&amp;name=medium" alt="OpenAI 官方单机位网球对拉原生视听 3D 轨迹重建（听声辨击球落点 + 自带“鹰眼”双视角）" width="100%"></a><br><strong><a href="./prompts/astra63-official-tennis-3d-trajectory.md">OpenAI 官方单机位网球对拉原生视听 3D 轨迹重建（听声辨击球落点 + 自带“鹰眼”双视角）</a></strong><br><sub>来源说明 · 未披露完整原词 · @OpenAI</sub><br><sub><a href="https://x.com/OpenAI/status/2131478217202823298">原始出处</a> · <a href="https://openai.com/index/introducing-gpt-6-3-astra/">作品或实测页</a></sub></td></tr>
<tr><td width="33%" valign="top"><a href="./prompts/astra63-faure-piano-mp3-lilypond.md"><img src="https://pbs.twimg.com/amplify_video_thumb/2131503781724737536/img/cjVpI0Yv3Fpd7Xh8?format=jpg&amp;name=medium" alt="原生音频直接将 Fauré 钢琴演奏 MP3 扒谱为 LilyPond 乐谱" width="100%"></a><br><strong><a href="./prompts/astra63-faure-piano-mp3-lilypond.md">原生音频直接将 Fauré 钢琴演奏 MP3 扒谱为 LilyPond 乐谱</a></strong><br><sub>逐字原文 · @aug5thmusic</sub><br><sub><a href="https://x.com/aug5thmusic/status/2131504597432946922">原始出处</a></sub></td><td width="33%" valign="top"><a href="./prompts/astra63-quartet-polyphonic-score-separation.md"><img src="https://pbs.twimg.com/amplify_video_thumb/2131511587576184832/img/5thEUNnLli3LMeBO?format=jpg&amp;name=medium" alt="原生多声部音频理解：直接分离弦乐四重奏各声部乐谱（消耗 &lt;1% 周额度）" width="100%"></a><br><strong><a href="./prompts/astra63-quartet-polyphonic-score-separation.md">原生多声部音频理解：直接分离弦乐四重奏各声部乐谱（消耗 &lt;1% 周额度）</a></strong><br><sub>作者陈述 · @0xfflock</sub><br><sub><a href="https://x.com/0xfflock/status/2131512380106662374">原始出处</a></sub></td><td width="33%" valign="top"><a href="./prompts/astra63-sumo-match-auto-commentary.md"><img src="https://pbs.twimg.com/amplify_video_thumb/2131507245624279040/img/6ylH_g_o0JFZv-yo?format=jpg&amp;name=medium" alt="原生动作与声音理解：全自动抓取、剪辑并专业解说日本大相扑比赛" width="100%"></a><br><strong><a href="./prompts/astra63-sumo-match-auto-commentary.md">原生动作与声音理解：全自动抓取、剪辑并专业解说日本大相扑比赛</a></strong><br><sub>作者陈述 · @ctgptlb</sub><br><sub><a href="https://x.com/ctgptlb/status/2131508442670227759">原始出处</a></sub></td></tr>
</table>

### BeatAPI Engineering Blueprints

<table>
<tr><td width="33%" valign="top"><a href="./prompts/av-clap.md"><img src="./assets/native-audio-video.webp" alt="原生音视频回看" width="100%"></a><br><strong><a href="./prompts/av-clap.md">测量击掌声与闪光的时间差</a></strong><br><sub>BeatAPI Engineering Blueprint · BeatAPI</sub></td><td width="33%" valign="top"><a href="./prompts/av-caption.md"><img src="./assets/native-audio-video.webp" alt="原生音视频回看" width="100%"></a><br><strong><a href="./prompts/av-caption.md">核对镜头切换与口播字幕</a></strong><br><sub>BeatAPI Engineering Blueprint · BeatAPI</sub></td></tr>
</table>

<a id="coding-agents"></a>

## 跨服务编程 Agent 与计算内核

### 社区与官方来源

<table>
<tr><td width="33%" valign="top"><a href="./prompts/astra63-megaman-1987-100k-loc-game.md"><img src="./assets/coding-agents.webp" alt="跨服务编程 Agent 与计算内核" width="100%"></a><br><strong><a href="./prompts/astra63-megaman-1987-100k-loc-game.md">1987 美版洛克人封面大叔实体化：单张封面图生成 100,000 行代码可玩浏览器游戏</a></strong><br><sub>作者陈述 · u/mtrix-reddit-user</sub><br><sub><a href="https://www.reddit.com/r/aigamedev/comments/1yiovsy/gpt63_astra_is_out_i_used_it_to_bring_the/">原始出处</a> · <a href="https://stobro.github.io/promptbattles-arena/2026-12-11-the-game-the-box-promised-1987-2/a.html">作品或实测页</a></sub></td><td width="33%" valign="top"><a href="./prompts/astra63-official-pocket-arcade-pcb-ui.md"><img src="https://pocket.openai.chatgpt.site/assets/pocket-blueprint-796af200fb05.jpg" alt="Pocket Arcade 10-in-1 复古掌机透视主板交互网页 + DirectX/Vulkan Shader 单提示转 Apple Metal" width="100%"></a><br><strong><a href="./prompts/astra63-official-pocket-arcade-pcb-ui.md">Pocket Arcade 10-in-1 复古掌机透视主板交互网页 + DirectX/Vulkan Shader 单提示转 Apple Metal</a></strong><br><sub>来源说明 · 未披露完整原词 · @OpenAI</sub><br><sub><a href="https://openai.com/index/introducing-gpt-6-3-astra/">原始出处</a> · <a href="https://pocket.openai.chatgpt.site/">作品或实测页</a></sub></td><td width="33%" valign="top"><a href="./prompts/astra63-kicad10-6h-hardware-pcb.md"><img src="https://pbs.twimg.com/media/HZSdkeSaYAAU_ZN?format=jpg&amp;name=large" alt="6 小时无 Harness 直接写 KiCad 10 复杂电路板文件（+ Backplane 钥匙扣 CO2 传感器三模型实测胜出）" width="100%"></a><br><strong><a href="./prompts/astra63-kicad10-6h-hardware-pcb.md">6 小时无 Harness 直接写 KiCad 10 复杂电路板文件（+ Backplane 钥匙扣 CO2 传感器三模型实测胜出）</a></strong><br><sub>作者陈述 · @0x50484244</sub><br><sub><a href="https://x.com/0x50484244/status/2131506116957991423">原始出处</a></sub></td></tr>
<tr><td width="33%" valign="top"><a href="./prompts/astra63-bughunt-105-real-bugs-bench.md"><img src="https://pbs.twimg.com/media/HZSgtD3XYAA9KjO?format=jpg&amp;name=large" alt="Bug Hunt Bench 真实代码库 105 个 Bug 盲测 #1（64.7 分 $27.16，2× 快于 6.2、成本为 Fable 1/5）" width="100%"></a><br><strong><a href="./prompts/astra63-bughunt-105-real-bugs-bench.md">Bug Hunt Bench 真实代码库 105 个 Bug 盲测 #1（64.7 分 $27.16，2× 快于 6.2、成本为 Fable 1/5）</a></strong><br><sub>作者陈述 · @PawelHuryn</sub><br><sub><a href="https://x.com/PawelHuryn/status/2131505229463961958">原始出处</a> · <a href="https://bughunt.productcompass.pm">作品或实测页</a></sub></td><td width="33%" valign="top"><a href="./prompts/astra63-vox-official-migration-prompt.md"><img src="https://pbs.twimg.com/media/HZR-yMTb0AA484C?format=png&amp;name=large" alt="开发者实操升级 Prompt：一键用 GPT-6.3 Astra 依据官方指南审计 AGENTS.md / Skills 与原生音视频脚本替换" width="100%"></a><br><strong><a href="./prompts/astra63-vox-official-migration-prompt.md">开发者实操升级 Prompt：一键用 GPT-6.3 Astra 依据官方指南审计 AGENTS.md / Skills 与原生音视频脚本替换</a></strong><br><sub>逐字原文 · @Voxyz_ai</sub><br><sub><a href="https://x.com/Voxyz_ai/status/2131467351472365956">原始出处</a></sub></td></tr>
</table>

### BeatAPI Engineering Blueprints

<table>
<tr><td width="33%" valign="top"><a href="./prompts/agent-schema.md"><img src="./assets/coding-agents.webp" alt="跨服务编程 Agent 与计算内核" width="100%"></a><br><strong><a href="./prompts/agent-schema.md">跨三个服务平滑新增字段</a></strong><br><sub>BeatAPI Engineering Blueprint · BeatAPI · 4h</sub></td><td width="33%" valign="top"><a href="./prompts/agent-image-kernel.md"><img src="./assets/coding-agents.webp" alt="跨服务编程 Agent 与计算内核" width="100%"></a><br><strong><a href="./prompts/agent-image-kernel.md">用标量基线校验分块图像滤波</a></strong><br><sub>BeatAPI Engineering Blueprint · BeatAPI · 6h</sub></td></tr>
</table>

## FAQ

**Clock 会让 API 自动运行 24 小时吗？**

Clock 是执行器给出的墙钟预算。运行端负责记录截止时间、保存检查点，并在成功、预算耗尽或无法继续时停止。

**怎样区分原文与复现任务？**

`verbatim` 保留公开逐字提示词，`creator-stated` 保留作者披露的制作指令，`source-stated` 表示「来源说明 · 未披露完整原词」，`blueprint` 是 BeatAPI 编写的复现实验。原帖和署名随社区记录保存。

**音视频怎样验收？**

先确认客户端支持对应容器与原生输入。记录编码、帧率、采样率及文件哈希，回看最大偏差，按时间戳比较人工标注。

## 相关仓库

[awesome-gpt-6-3-astra-prompts](https://github.com/BeatAPI/awesome-gpt-6-3-astra-prompts) · [awesome-3d-prompts](https://github.com/BeatAPI/awesome-3d-prompts) · [gpt-6-3-astra-api](https://github.com/BeatAPI/gpt-6-3-astra-api) · [gpt-6-3-astra-mcp](https://github.com/BeatAPI/gpt-6-3-astra-mcp) · [n8n-nodes-gpt-6-3-astra](https://github.com/BeatAPI/n8n-nodes-gpt-6-3-astra)

[模型参数与接入](https://beatapi.io/gpt-6-3-astra-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-gpt-6-3-astra-prompts) · [Contributing](./CONTRIBUTING.md) · [License](./LICENSE.md)
