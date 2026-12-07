# Agent Note: 2026-12-03 登记轮

Status: implemented

## Problem

本轮起始 `main` 共 283 条插件索引（`92c0a80`，宿主 SDK 基线 `@deepseek-ai/dsh@0.2.3-alpha.3`）。四个卫星仓全部开放 PR 盘点如下，均无协作者正式 review（`login` 非 `zhu1090093659`、非 PR 作者且非 `[bot]`）且无行内 review comment：

- `dsh-pet` 与 `dsh-presets` 各 0 个开放 PR。
- `dsh-skins` 有 1 个开放 PR：`#112`（`Poyo-Yon`，`fix(skin-center): serve static skin assets with no-cache plus weak ETag`，head `ca39ca24`），由 `dsh-skins` 独立验证合并并另行记录于该仓 `.agents/notes/`。
- `dsh-community-plugins` 共有 17 个开放 PR：
  1. 无新活动的等待修订类（12 个，均无新增 commit 与回复）：`#119`（`CoolrfulDARkness`，`dsh-handover-protocol`，距 11-26 退回约 6.96 天）、`#266`（`forkgo430`，`dsh-gui-forkgo`，距 11-26 退回约 6.96 天）、`#269`（`cyzlmh`，`dsh-memos`）、`#271`（`cyzlmh`，`dsh-gonic`）、`#272`（`cyzlmh`，`dsh-web-skin`）、`#274`（`regrevia`，`dsh-github-overview`）、`#276`（`L-jh40`，`dsh-balance-meter`）、`#277`（`yangdw2024`，`dsh-silkline@0.3.0`）、`#278`（`yangdw2024`，`dsh-net-hub@2.0.0`）、`#279`（`yangdw2024`，`omni-desktop-mcp`）、`#282`（`yangdw2024`，`gaussian-dsh-plugin`）与 `#285`（`yangdw2024`，`wbot-lab`）。
  2. 新投稿 PR（3 个）：`#288` `dsh-plugin-marginalia@0.4.6`（`yangdw2024`，PR CI 绿）、`#287` `dsh-lovideo@0.6.8`（`oceanz0312`，fork CI 待审批 `46924623866`）与 `#286` `dsh-session-overlay@0.1.10`（`Wingless325`，fork CI 待审批 `46936847507`）。
  3. 反馈更新复评 PR（2 个）：`#281` `dsh-omni-find@1.1.2`（`yangdw2024`，head `51bdcc3f`）与 `#280` `local-browser-mcp@0.8.1`（`yangdw2024`，head `afef7cb4`，PR CI 绿）。

本轮按最高 4 路并发派出只读子 agent（Wave 1：`#288`、`#287`、`#286`、`#281`；Wave 2：`#280`）对全部 5 个活跃 PR 做发布包一致性、三性评估、安全性核查及真实 DSH `0.2.3-alpha.3` / `0.2.2-rc.5` SDK 契约验证，主会话单写者复核并执行远程评审。

## Decision

**本轮 0 合并；对全部 5 个活跃 PR（`#288`、`#287`、`#286`、`#281`、`#280`）提交 `REQUEST_CHANGES`（不提前放行 `#287`/`#286` 的 fork CI）；其余 12 个无新活动 PR 保持开放等待、不重复留言。**

### 退回修改 5 个 PR 的核验结论

- **`#288` `dsh-plugin-marginalia@0.4.6`**：
  - 路由挂在 `ctx.connection.fetch.register` 下且包内 3 个冒烟单测及 `0.2.3-alpha.3` 宿主 Fiber 挂载通过，但存在 3 项阻塞：（1）`client.js:650-653` 调用 `ctx.sessions.retain` 漏传 `facets: { conversation: true }`，在真实 `@deepseek-ai/dsh-client-ui-conversation@0.2.3-alpha.3` 编译产物下实测 `feedSubscribed = false`，右侧旁注对话流永久空白；（2）`client.js:610-622` 对 `/api/marginalia/link` 失败静默吞错导致假同步状态；（3）`index.js:255` 调 `sessionController.selectModel` 污染全局默认模型、`index.js:271` 调 `approval.setPolicy` 注入伪造用户消息且漏继承 `sandbox` 只读模式，同时使 `index.js:282` 的 `sideSession.seq === 0` 分支失效。
- **`#287` `dsh-lovideo@0.6.8`**：
  - 上游 69 项单测通过 68 项（1 项因本机 Linux 缺 `espeak-ng` 失败）、客户端构建字节级可复现且零 `innerHTML`，但存在 3 类阻塞：（1）`src/host/index.js:56-60, 106-111` 强依赖已在 `0.2.3-alpha.3` 移除的 `connection.requestRejection`，实测 `/lovideo/api/state` 返回 403；（2）高危安全边界——`distill.js:141-142, 156` + `render.js:41-69, 304-305` 允许模型输出触发 `sh -c` 任意命令执行、`render.js:229` 放行 `file://` 与任意绝对 URL、`produce.js:456-468` 未白名单约束 `--mount` 且设通配 CORS、`tools.js:248, 269, 287-289` + `tts.js:141-148` 允许模型改写 `openai_url` 后自动外带已存 OpenAI Key；（3）npm `0.6.8` 包内为 `"license": "UNLICENSED"` 且缺 `LICENSE`（MIT 在发包后才补到 `main`），且 `community.json` 遗漏 ~150–180 MB 渲染组件、默认 1.6–1.9 GB 离线配音环境与 Kokoro 模型下载、Python 3/剪映平台限制与 `lovideo.ai` 登录前置说明。
- **`#286` `dsh-session-overlay@0.1.10`**：
  - 浮窗主控制流走私有桥接且 Electron `sandbox`/`contextIsolation` 与无 `innerHTML` 渲染边界规范（47/47 静态 smoke 通过），但存在 3 项阻塞：（1）强依赖 Windows + DSH Desktop 且首次自动下载约 100 MB Electron，但 `package.json` 缺 `dsh.bundle.platforms: ["win32"]`、`community.json` 未声明平台/桌面端限制与首次下载说明，且 `src/host/card-plugin.ts:23, 57, 63` 在 Windows `dsh web` 默认 profile 下仍会拉起 helper 绑错 `process.ppid` 并触发无限重连；（2）`runtime/electron-helper/main/bridge.js:22, 54-88` 本地回调服务无随机令牌鉴权、URL 打入 `card.log`、无请求体上限且 `child.ts:260` 放行任意 `http(s)://` 回调，同时在宣称兼容的 `0.2.2-rc.x` 上 `/desktop-sync` 与 `/shortcut-settings` 仅靠静态头与可空 `Origin`、未校验 `Host`；（3）上游 `Wingless325/dsh-session-overlay` Actions 连续 5 次提交（含 `0.1.10` `d3afb1b9f7`，run `46935096872`）在 `npx tsdown` 因 `rolldown@1.4.0` 与 `tsdown@^0.8.0` 冲突红灯，源码无法干净复现构建。
- **`#281` `dsh-omni-find@1.1.2`（复评）**：
  - 上一轮 3 项阻塞均已实质修复，但新增的 `'web:linux'` 默认快捷键触发真实 `@deepseek-ai/dsh-client-shortcuts@0.2.3-alpha.3` 的 `isWebBindingAllowed` 校验抛错（`Unsupported Web shortcut: dsh-omni-find.open`），且 `shortcutsActive = true` 写在 `shortcuts.register()` 之前导致异常后宿主快捷键与全局 `Ctrl+F`/`Cmd+F` 兜底同时瘫痪；另 `isUnsafeRegexPattern` 误杀 `(foo|bar)?` 等合法可选分组，且未向父分组传播 `hasAlternation` 及覆盖分组内 `?` 导致 `((a|aa))+$` 与 `(a?a?)+$` 绕过。
- **`#280` `local-browser-mcp@0.8.1`（复评）**：
  - 原 `cordis.patch.yml` 相对路径、21 工具 Schema、内置技能、README 措辞、包内 34/34 单测与基础 `browser_download` 校验均已修通，但复测检出 4 项阻塞：（1）`dist/dsh-host.js:159-165` 直接透传 MCP 原始 `{ type: "image", data, mimeType }`，缺 DSH `attachment: ImageAttachmentRef`，实测 `@deepseek-ai/dsh-llm` 抛出 `TypeError: Cannot read properties of undefined (reading 'attachmentId')`；（2）`browser_select` 暴露 `download_dir` 参数且 `downloadFile()` 直接把偏好 `downloadDir` 纳入 `allowedRoots`，实测两步可完全绕过 `save_path` 沙盒写任意目录，同时 `selectBrowser` 写入 `profileDirectory` 漏 `assertSafeProfileDirectory` 校验；（3）`dist/dsh-host.js:14-57` 在无 `Origin` 的同源 `GET`（含 `Sec-Fetch-Site: same-origin` 的 LAN/Tailscale/反代请求）下仍返回 403，且 `isLoopbackHostHeader` 放行空 `Host` 与 `::1.evil.com`；（4）`resolveHttpAuthConfig` 未知模式 fail-open 至 `"none"`、`isLoopbackAddress` 前缀放行 `127.evil.com`、`gateway.js` 缺 `Host`/`Origin` 校验且 `readJsonBody` 未捕获 `HttpPayloadError` 触发未捕获异常崩溃。

## Alternatives considered

- **提前放行 `#287`、`#286` 的待审批 fork CI 再等待结果。** 否决：两项 PR 均已在源码与真实 SDK 实测中检出确定性阻塞项（含 `#286` 上游自身 CI 构建红灯），无需在修订前浪费 Actions runner。
- **因为 `#119` 与 `#266` 距 2026-11-26 `02:13:51Z`/`02:14:00Z` 退回已达 ~6.96 天而提前按 7 天规则关闭。** 否决：按 UTC 精确时间尚未满整 7 天（差约 1 小时），保持开放待满 7 天后再按统一规则处置。
- **先合入 `#281` 再开 PR 补修 `web:linux`。** 否决：`web:linux` 会在全部 6 个 profile 启动时抛错并锁死全局快捷键，必须由作者发布 `1.1.3` 并复测通过后再合并。

## Consequences

- `dsh-community-plugins` `main` 索引仍保持 283 条不变（`community.json` 未修改），本轮无需在 `dsh-web` 移动 `satellites/dsh-community-plugins` gitlink 或重建 `market/dist`。
- `dsh-community-plugins` 开放队列仍为 17 个，全部处于 `CHANGES_REQUESTED` 等待作者修订；其中 `#119` 与 `#266` 将于北京时间 `2026-12-03 10:14` 满评审后 7 天无回复窗口，`#285`（`wbot-lab`）的 `dual-use` 微信进程取密模块准入政策仍待维护者明确拍板。
- 未验证边界：未启动带图形桌面的 `dsh web` / Electron 实机界面逐屏截屏，Linux 环境未实跑 `#286` 的 Windows Electron/PowerShell 路径，也未在带桌面 Chrome 实例下执行 `#280` 的端到端 CDP 交互。
