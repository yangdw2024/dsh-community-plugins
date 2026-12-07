# Agent Note: 2026-12-06 登记轮

Status: implemented

## Problem

本轮起始 `main` 共 283 条插件索引（`e6d79eb`，宿主 SDK 基线 `@deepseek-ai/dsh@0.2.3-alpha.4`、`@deepseek-ai/cordis@4.2.0-alpha.3`，npm `latest` 通道仍为 `0.2.2-rc.5`）。四个卫星仓全部开放 PR 盘点如下，经核实均无协作者正式 review（`login` 非 `zhu1090093659`、非 PR 作者且非 `[bot]`）且无行内 review comment：

- `dsh-skins`、`dsh-pet` 与 `dsh-presets` 各 0 个开放 PR。
- `dsh-community-plugins` 共有 23 个开放 PR：
  1. 新投稿与版本升级 PR（6 个）：`#295`（`guo6x`，修正 `dsh-pilot` 描述）、`#294`（`guo6x`，`dsh-shipcheck`）、`#293`（`guo6x`，`dsh-palate`）、`#292`（`weijiafu14`，`hush-input`）、`#291`（`yangdw2024`，`hpc-web-copilot` 与 `hpc-quantchem-workflow` 升级至 `1.0.2`）与 `#290`（`z9134`，`dsh-sixlayer-memory` 升级至 `2.10.0`，标题仍写 `2.1.0`）。
  2. 反馈更新复评 PR（10 个）：`#288` `dsh-plugin-marginalia@0.4.7`、`#287` `dsh-lovideo@0.6.9`、`#286` `dsh-session-overlay@0.1.12`、`#281` `dsh-omni-find@1.1.3`、`#280` `local-browser-mcp@0.8.2`、`#279` `@yangdw2024/omni-desktop-mcp@0.3.1`、`#278` `dsh-net-hub@3.0.1`、`#277` `dsh-silkline@0.3.1`、`#285` `@yangdw2024/wbot-lab@1.1.0` 与 `#282` `@yangdw2024/gp@0.4.1`。
  3. 无新活动待排查 PR（7 个）：`#119`（`CoolrfulDARkness`，`dsh-handover-protocol`）、`#266`（`forkgo430`，`dsh-gui-forkgo`）、`#269`（`cyzlmh`，`dsh-memos`）、`#271`（`cyzlmh`，`dsh-gonic`）、`#272`（`cyzlmh`，`dsh-web-skin`）、`#274`（`regrevia`，`dsh-github-overview`）与 `#276`（`L-jh40`，`dsh-balance-meter`）。

本轮通过 swarm 组织 4 路只读评审（`reviewer-new`、`reviewer-rereview-a`、`reviewer-rereview-b`、`reviewer-rereview-c`）与 1 路独立交叉核验（`verifier`），对照 `community-index.cjs`、npm 发布包、上游仓库源码、安全性边界以及真实 `@deepseek-ai/*@0.2.3-alpha.4` / `Cordis@4.2.0-alpha.3` 与 `0.2.2-rc.5` 双代契约完成逐项验证，并由主会话单写者串行执行全部 GitHub 与 Git 操作。

## Decision

**批准并 squash 合入 10 个 PR（8 个新条目、1 个版本升级、1 个文案修正），`main` 由 283 条增至 291 条；对 6 个存在阻塞缺陷的 PR 提交 `REQUEST_CHANGES`；对 6 个评审后超过 7.00 天无作者更新或回复的 PR 附具体待办清单关闭；保留 1 个仍在 7 天窗口内的 PR（`#276`，6.63 天）开放等待。**

### 合入 10 个 PR

- **`#287` `dsh-lovideo@0.6.9`（`oceanz0312`，squash `bb64f07`，`agent/preset`）**：放行 fork CI run `47129567981` 并跑绿。`0.6.9` 发布包与 `v0.6.9` tag 一致，已随附 MIT `LICENSE`；`src/host/index.js:65-78,128-140` 接入 `auth: 'required'` 与 `peer` / `connection.admit` / `connection.requestRejection` 三层鉴权兼容；`produce.js` 与 `render.js` 固定蒸馏管线 `DISTILLED_RENDER_SPEC`、默认禁用 `--command`、限制渲染同源并移除通配 CORS；`tools.js` / `settings.js` / `tts.js` 移除工具侧 `openai_url` 并补充私网与 DNS 校验及换地址清旧 Key；`community.json` 补齐渲染/离线配音体积、Python 3 与平台限制及登录前提说明（上游单测 `75/76` 通过，缺 `espeak-ng` 1 项受本机限制）。
- **`#278` `dsh-net-hub@3.0.1`（`yangdw2024`，squash `eb4971c`，`utility/net`）**：`index.js:110-179,307-340` 对 Agent 禁用二进制路径与原始 `caddyfile` 修改且将 12 项修改接入 `ctx.approval.request`；全部 25 条路由移除 `auth: 'anonymous'`；`builtin-proxy.js` 默认开启 `requireToken` 并剥离 `?token=`；清除 `caddy.js` 硬编码路径并对齐 Tailscale 只读状态与 `docs/DETAIL*.md` 风险说明；上游单测 `16/16` 通过。
- **`#281` `dsh-omni-find@1.1.3`（`yangdw2024`，squash `fa8c1ec`，`ui/chat`）**：`client.js:86-110` 移除 `web:linux` 默认键位并将 `shortcutsActive` 置位推迟至 `shortcuts.register` 之后，在真实 `dsh-client-shortcuts@0.2.3-alpha.4` 下注册通过；`core/search-engine.js:43-126` 放行单次可选分组 `(foo|bar)?` 并拦截 `((a|aa))+$` 与 `(a?a?)+$`；上游 `npm test` 与客户端构建复现通过。
- **`#293` `dsh-palate`（`guo6x`，GitHub 安装，squash `9a2405e`，`knowledge/qa`）**：零运行时依赖，6 套测试（`smoke`、`plugin-contract`、`client-contract`、`security`、`socket-fence`、`demo/first-run.mjs`）全部通过；真实 Cordis `4.2.0-alpha.3` 挂载并卸载 13 个 `palate_*` 工具与只读 `/palate` 路由正常，`src/request-trust.js` 校验回环/Host/Origin/Fetch-Metadata，`community.json` 披露与实现一致。
- **`#295` `dsh-pilot`（`guo6x`，GitHub 安装，squash `fb73e4f`，描述修正）**：核对 `guo6x/dsh-pilot@0.7.4` 源码 `src/index.js:1637-1878` 确为 17 个 `pilot_*` 工具与 `lib/client.js` 可拖拽驾驶舱面板，`unit.mjs` + `http.mjs` `45/45` 通过，Cordis 挂载卸载正常，将商店过时的 8 工具描述更新为 17 工具。
- **`#288` `dsh-plugin-marginalia@0.4.7`（`yangdw2024`，squash `c1ca012`，`ui/panel`）**：`client.js:687-690` 补传 `facets: { conversation: true }` 对齐真实 `dsh-client-ui-conversation@0.2.3-alpha.4`；`client.js:646-659` 显式暴露 `/api/marginalia/link` 失败错误；`index.js:291-333` 改用 `liveAgent.model.select` 隔离会话模型、直接写事件日志继承 `approval/policy` 与 `sandbox/mode` 并按 `!hasTurnStart(sideSession)` 初始化；上游单测 `5/5` 通过。
- **`#286` `dsh-session-overlay@0.1.12`（`Wingless325`，squash `b7daaca`，`ui/panel`）**：放行 fork CI run `47098369678` 并跑绿。`package.json:58-60` 声明 `dsh.bundle.platforms: ["win32"]`，仅在 Windows DSH Desktop 宿主且收到前端心跳后拉起 helper；补全随机 Bearer 令牌、`timingSafeEqual`、UUID 一次性 ID、请求体上限、回环回调校验以及 `0.2.3+` `peer` / `0.2.2-rc.x` `authorizeIndex` 与 `Host`/`Origin` 校验；`community.json` 写明桌面端限定与约 150 MB（解压约 350 MB）Electron 运行时说明；上游 CI 与本地 clean 构建及 smoke 检查全部通过。
- **`#291` `hpc-quantchem-workflow` & `hpc-web-copilot` `1.0.2`（`yangdw2024`，squash `fa4515f`，版本升级）**：核对两包 npm `1.0.2` 与 `v1.0.2` tag 一致，`engines.dsh`（`>=0.2.0-0 <0.4.0-0`）兼容 `0.2.2-rc.5` 与 `0.2.3-alpha.4`，Cordis `4.2.0-alpha.3` 下 `ctx.skills.registerProvider` 注册与读取正常，上游 pytest（15 项 + 4 项）、`xterm_bridge`（7 项）与全部语法校验通过。
- **`#280` `local-browser-mcp@0.8.2`（`yangdw2024`，squash `3d58a2a`，`tools/browser`）**：`dist/dsh-host.js:159-277` 改为经 `attachments.saveImages` + `llm.resolveModelInfo` 返回 `{ type: 'image', attachment }` 并实测通过 `dsh-llm@0.2.3-alpha.4` `projectImagesForTextModel`（非视觉与 `0.2.2-rc.5` 降级文本）；移除 `browser_select` 的 `download_dir` 参数并补全 `assertSafeProfileDirectory`；收口空 `Host`、`::1.evil.com`、LAN 同源无 `Origin` GET、未知 HTTP auth 模式及 `isLoopbackAddress` 正则；上游单测 `36/36` 通过。
- **`#279` `@yangdw2024/omni-desktop-mcp@0.3.1`（`yangdw2024`，冲突解决推送 `86730c2` 后 squash `784f645`，`tools/dev`）**：`#280` 合入后在 `rss-pal-dsh` 前同位插入产生邻行冲突，在工作树 `pr-maint-conflict` 中合并 `origin/main` 保留双条目升序并推回贡献者分支跑绿 CI 后合入。`server.py:625-701,1185-1209` 限制步进字段白名单、禁止嵌套与跨步提权并增加 `launch_app` 门禁与 URI 拦截，统一 `clipboard_op` / `clipboard_op_name`，`community.json` 披露 Windows 限定与 Python 3.10+ / `pip install "omni-desktop-mcp[full]"` 前置要求。

### 退回修改 6 个 PR

- **`#290` `dsh-sixlayer-memory@2.10.0`（`z9134`，CI 绿）**：（1）PR 标题写 `2.1.0`、diff 改 `2.10.0`，而 npm `latest` 已是 `2.10.1`；（2）默认路径硬编码 `D:/001/CH002/...` 与 `C:/000001/...`（`lib/memory/notify.js:15,137`、`lib/parts/installer.js:16,90`、`lib/memory/tools.js:328` 与 `tools/validate-tools.mjs:13-16`）；（3）`lib/index.js:408,423` 定义 `dshFactory` 却检查 `factory` 必抛 `ReferenceError`；（4）`/memory-core` 路由在 `0.2.2-rc.5` 无宿主鉴权下缺 `remoteAddress`/`Host`/`Sec-Fetch-Site`/请求体上限/管理接口令牌，`asr.js` 用 `shell: true`，`qq-official.js` 空名单 fail-open；（5）商店文案未披露云端 ASR 音频上传、QQ/SMTP/飞书、内置安装器与 Windows 独占命令，且 `verify-all.mjs` 多套测试在隔离环境下失败。
- **`#292` `hush-input`（`weijiafu14`，CI 绿）**：（1）本地桥接 `127.0.0.1:8766` 与 Python 服务 `8765` 均配置通配 CORS `*` 且无 `Host`/`Origin`/`Sec-Fetch-Site`/`Content-Type` 或令牌校验，跨站网页可直接读取会话并触发 `ctx.llm.prepareCall` 或 `POST /bootstrap`；（2）`package.json:43` 的 `dsh.client.immediately: true` 在 `@deepseek-ai/dsh-client-modules@0.2.3-alpha.4` 开启脚本隔离时必抛错；（3）缺少 `dsh.bundle.platforms: ["darwin"]` 与 `engines.dsh`，`client.js:9-11` 硬编码端口且卸载未回收 `detached` `uvicorn` 进程。
- **`#294` `dsh-shipcheck`（`guo6x`，CI 绿）**：代码、`5/5` 测试套件（含 10 项生命周期检查）、`/dsh-shipcheck/*` 安全护栏与 Cordis 挂载均通过，但 `src/index.js:23-28` 运行时强依赖同 profile 安装 `github:guo6x/dsh-pilot`（且与 npm 同名包 `Viger1/dsh-pilot@0.1.1` 冲突）及本机 Edge/Chrome，`community.json` 中英文简介遗漏该前置依赖披露。
- **`#285` `@yangdw2024/wbot-lab@1.1.0`（`yangdw2024`，CI 绿）**：上游 `12ca7b6` 与 `1.1.0` tar 包已彻底删除 `vendor/wechat_db_source/` 取密代码，`--chat` 接口校验、SSRF 重定向校验与非 Windows `msvcrt` 延迟导入也已修通（Linux 单测 `30/31` 通过），12-01 提出的 dual-use 政策阻塞解除；但剩余两项文实不符阻塞：（1）DSH 唯一加载的 `SKILL.md` 及 `dsh-plugin.mjs:13` 仍引导用户检查 `Weixin.exe` 并执行已下线的 `-Mode discover`/`-Mode sync`、`list_wechat_chats()`/`sync_target_chat()`（实测在 `1.1.0` 下必报 `ReadError`）；（2）npm 包内 `README.md:121`、`README_en.md:118` 与 `DISCLOSURE` 仍宣称自带已删除的 `vendor/wechat_db_source/db.py` 并链接至缺失文件，同时引导执行未打入 npm 包的 `requirements-wechat.txt`。
- **`#282` `@yangdw2024/gp@0.4.1`（`yangdw2024`，CI 绿）**：已剥离 153 MB Windows 二进制与 Open Babel 并补全沙盒/Bearer/路径配置，但真实 `0.2.3-alpha.4` SDK 实测仍有 3 项阻塞：（1）`submit_gaussian_job` 调用 `approvalSvc.request` 漏传 `agent: exec.agent` 在真实 `dsh-user-approval` 下必抛 `TypeError: Cannot read properties of undefined (reading 'session')`，且 `package.json:15-29` `files` 漏打 `scripts/approve_gaussian_job.py` 与 `mcp_server.py`；（2）`src/client.js:95-102` 向 `plugins.bundle.config` keyed slot 注册缺少 `options.key` 在真实 `dsh-client-ui-slots` 下必抛错；（3）包内 `README.md` 仍写旧 `0.3.0` 与不存在的文件路径，`locale/*.json` 缺 `meta` 层导致标题简介不本地化，且 npm `latest` 已发布到 `0.8.0`。
- **`#277` `dsh-silkline@0.3.1`（`yangdw2024`，CI 绿）**：已修通上一轮 `core` 启动阻塞、尾斜杠、隧道接管、飞书 fail-closed 验签、`await gw.stream` 与企业微信单向说明，但真实 `Cordis@4.2.0-alpha.3` 与 `0.2.3-alpha.4` 源码实测发现 4 项运行时阻塞：（1）`packages/channel-im/dist/index.js:600` 直接赋值 `ctx.silklineIm` 未调 `ctx.provide`，真实 Cordis 下启动即败（Fiber state=3）；（2）`dsh-v02.js:214,223` 把 `{ type: 'text-delta' | 'reasoning-delta', text }` 整个 `chunk` 对象赋给 `delta` 导致前端拼成 `[object Object]` 且思考折叠失效；（3）`dsh-v02.js:246-273` `sessionProjections.onChanged` 用 3 参接收宿主 4 参 `(session, key, value, seq)` 且 `onEventChanged` 用 `{ key, val }` 而前端读 `u.value`；（4）`mobile-web/dist/app.js:984` 读 `callId`/`id` 与宿主 `tool/result` 的 `ev.data.message.toolCallId` 不匹配。

### 关闭 6 个超 7 天无活动 PR，保留 1 个窗口内 PR

核对提交时间、issue 评论、formal reviews 与行内 review 线程后（全部 0 协作者审查、0 评审后作者响应），对超过 7.00 天的 6 个 PR 附各自挂起的待修订清单关闭，并写明补齐后可 reopen 或重开新 PR；`#276` 仍在 7 天内保持开放不打扰：

- `#119` `dsh-handover-protocol`（`CoolrfulDARkness`，最后作者活动 10.45 天，最后评审 10.02 天）：`CLOSE_STALE`
- `#266` `dsh-gui-forkgo`（`forkgo430`，最后作者活动 10.49 天，最后评审 10.02 天）：`CLOSE_STALE`
- `#269` `dsh-memos`（`cyzlmh`，最后作者活动 9.49 天，最后评审 7.04 天）：`CLOSE_STALE`
- `#271` `dsh-gonic`（`cyzlmh`，最后作者活动 9.49 天，最后评审 7.04 天）：`CLOSE_STALE`
- `#272` `dsh-web-skin`（`cyzlmh`，最后作者活动 9.49 天，最后评审 7.04 天）：`CLOSE_STALE`
- `#274` `dsh-github-overview`（`regrevia`，最后作者活动 8.45 天，最后评审 7.04 天）：`CLOSE_STALE`
- `#276` `dsh-balance-meter`（`L-jh40`，最后作者活动 6.86 天，最后评审 `2026-11-29T11:38:52Z` 距今 6.63 天）：`KEEP_OPEN`

## Alternatives considered

- **要求 `#279` 贡献者自行解决 `community.json` 相邻行冲突后下轮再合。** 否决：`#279` 已开启 `maintainer_can_modify` 且本轮通过全部复审与双版本兼容核验，沿用 `#283`/`#264` 先例由维护者工作树合并 `origin/main` 保留双条目升序并直推贡献者分支跑绿 CI 后合入，避免额外往返。
- **不先复测 `#287`、`#286` 就直接放行全部待审批 fork CI，或批量放行被退回 PR 的 fork CI。** 否决：只放行已通过代码与安全核验的 `#287`、`#286` 跑绿 CI 并合入；对未修通的旧挂起运行不浪费 runner。
- **因为 `#285` 上一轮挂过 dual-use 政策裁定而绕过技术核验或直接关闭。** 否决：实际复核确认 `1.1.0` 已彻底移除 `vendor/wechat_db_source/` 取密模块，原政策阻塞自然消除，按实际仍存在的技能与文档不一致阻塞正常退回修改。

## Consequences

- `dsh-community-plugins` `main` 索引由 283 条增至 291 条（含 8 条新增插件、2 条版本升级至 `1.0.2`、1 条 `dsh-pilot` 描述更新）；开放队列由 23 个降至 7 个（`#294`、`#292`、`#290`、`#285`、`#282`、`#277`、`#276`）。
- 需在本轮提交并推送本 Note 至 `dsh-community-plugins` `origin/main` 后，在 `dsh-web` 移动 `satellites/dsh-community-plugins` gitlink 并重建 `market/dist` 推至 `origin/dev`，使新收录与更新生效至创意工坊与 `plugin-market-index.json`。
- 未验证边界：未启动带图形桌面的 `dsh web` / Electron 实机界面逐屏截屏；Linux 环境未实跑 `#286`、`#279` 的 Windows 桌面/PowerShell 路径，也未在带桌面 Chrome 实例下执行 `#280`、`#295` 完整 CDP 隐私测试（本机无头 Chrome 访问 `127.0.0.1` 出现 `Page.navigate` 超时）。
