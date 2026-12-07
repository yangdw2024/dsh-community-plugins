# Agent Note: 2026-12-01 登记轮

Status: implemented

## Problem

本轮起始 `main` 共 281 条插件索引（`2c23959`，宿主基线 `@deepseek-ai/dsh@0.2.3-alpha.3`，npm `latest` 通道仍为 `0.2.2-rc.5`）。四个卫星仓全部开放 PR 盘点如下，均无协作者正式 review（`login` 非 `zhu1090093659`、非 PR 作者且非 `[bot]`）且无行内 review comment：

- `dsh-pet` 与 `dsh-presets` 各 0 个开放 PR。
- `dsh-skins` 有 1 个开放 PR：`#111`（`Xtsaixuexi`，`whale-desk` 1.1.3，head `91d1d9a742`），自 2026-11-24 `CHANGES_REQUESTED` 后无新提交或回复，已满 7.08 天。
- `dsh-community-plugins` 共有 16 个开放 PR：
  1. 既有等待修订类（7 个，均无新提交与新回复且距上一轮退回未满 7 天）：`#119`（`CoolrfulDARkness`，`dsh-handover-protocol`，5.08 天）、`#266`（`forkgo430`，`dsh-gui-forkgo`，5.08 天）、`#269`（`cyzlmh`，`dsh-memos`，2.11 天）、`#271`（`cyzlmh`，`dsh-gonic`，2.11 天）、`#272`（`cyzlmh`，`dsh-web-skin`，2.11 天）、`#274`（`regrevia`，`dsh-github-overview`，2.11 天）与 `#276`（`L-jh40`，`dsh-balance-meter`，1.69 天）。
  2. 新投稿 PR（9 个，均由 `yangdw2024` 于 2026-11-30 提交，fork CI 均停在 `action_required`）：`#277` `dsh-silkline@0.3.0`、`#278` `dsh-net-hub@2.0.0`、`#279` `omni-desktop-mcp`（`@yangdw2024/omni-desktop-mcp@0.3.0`）、`#280` `local-browser-mcp@0.4.1`、`#281` `dsh-omni-find@1.1.1`、`#282` `gaussian-dsh-plugin`（`@yangdw2024/gp@0.3.0`）、`#283` `hpc-web-copilot`（`@yangdw2024/hpc-web-copilot@1.0.1`）、`#284` `hpc-quantchem-workflow`（`@yangdw2024/hpc-quantchem-workflow@1.0.1`）与 `#285` `wbot-lab`（PR 未填 `npm`/`version`）。

本轮派出 4 路并发只读子 agent 对 `#277`–`#285` 做源码、安全性、双版本宿主兼容（`0.2.2-rc.5` 与 `0.2.3-alpha.3`）及实用性/稳定性评估，主会话单写者复核并执行全部远程操作。

## Decision

**批准并 squash 合入 `#284`（`@yangdw2024/hpc-quantchem-workflow@1.0.1`，`055f937`）与 `#283`（`@yangdw2024/hpc-web-copilot@1.0.1`，`666f2f6`），`main` 由 281 条增至 283 条；对 `#277`、`#278`、`#279`、`#280`、`#281`、`#282`、`#285` 提交 `REQUEST_CHANGES`（均不提前放行 fork CI），并将 `#285` 的微信进程内存密钥提取能力准入问题交维护者定调；其余 7 个无新活动 PR 保持开放等待，不重复留言。**（`dsh-skins#111` 已按 7 天规则关闭并另行记录于 `dsh-skins` 仓库。）

### 合入 2 个 PR

- **`#284` `hpc-quantchem-workflow`（`@yangdw2024/hpc-quantchem-workflow@1.0.1`，squash `055f937`，`tools/dev`）**：
  - 放行 fork CI run `46370006913` 并跑绿；`community.json` 单条升序插入于 `fanframe` 与 `rss-pal-dsh` 之间（纯 LF）。
  - 兼容性与实装验证：在真实 `0.2.2-rc.5` 与 `0.2.3-alpha.3` 的 `@deepseek-ai/cordis` + `@deepseek-ai/dsh-skill` + `@deepseek-ai/dsh-app-boot` 下验证 `inject = ['skills']`、`ctx.skills.registerProvider`、`engines.dsh`（`>=0.2.0-0 <0.3.0`）、`locale/{zh,en}.json` 与 `docs/DETAIL.md` 均通过并在 `dispose()` 后正确注销；纯 Bash + Python stdlib 实现且零硬编码；3 个 `.sh` 通过 `bash -n`、3 个 `.py` 通过 `python3 -m py_compile`、`parse_fch_props.py`、`gen_g16_workflow.py`（5 类工作流）、`calc_ct_marcus.py` 与 `mwfn_suite.sh --dry-run`（11 项 Multiwfn 模式脚本）均实跑通过。已附非阻塞建议：`README.md:101` 远端路径 `~` 展开问题、`parse_fch_props.py` 补全元素表、补充 `./package.json` 导出。
- **`#283` `hpc-web-copilot`（`@yangdw2024/hpc-web-copilot@1.0.1`，冲突解决合并 `582c5e1` + squash `666f2f6`，`tools/dev`）**：
  - 合入 `#284` 后，`#283` 在 `fanframe` 后同位插入产生相邻行冲突；在工作树内从 `yangdw2024/dsh-community-plugins:feat/add-hpc-web-copilot` 拉取合并 `origin/main`（保留双条目并按 `hpc-quantchem-workflow` < `hpc-web-copilot` 升序，0 CRLF，通过 `community:check` 与 `community-index.test.mjs`），直推贡献者分支（未改 `origin`）后跑绿 CI run `46579972036` 并 squash 合入。
  - 兼容性与实装验证：真实双版本 `dsh-skill` 注册与注销、`engines.dsh` 与 `docs/DETAIL.md` 均通过；全文确认零硬编码（无特定高校、私有地址或个人路径）；13 个 Shell 脚本通过 `bash -n`，`g16_sub.sh --dry-run` 与 `hpc_common.sh` `ALLOWED_WORKDIR` 越界阻断实测生效。已附非阻塞建议：统一 `SKILL.md` 与 `launch_cdp_browser.ps1` 的 profile 目录命名、补充两个 `.ps1` 脚本面向 Windows PowerShell 及 `multiwfn-toolkit` 为外部可选技能说明、`--dry-run` 跳过 `sed -i`、`SKILL.md` 统一 LF 并补全 `./package.json` 导出。

### 退回修改 7 个 PR（均未放行 fork CI）

- **`#277` `dsh-silkline@0.3.0`**：（1）真实 Cordis 4.x 下启动即卡死或崩溃：`inject = { required, optional }` 导致两行永久停在 `PENDING`、`Config` 为普通对象而非 Standard Schema 抛 `TypeError`、`dsh-v02.js:30` 在 `try/catch` 外访问未注入服务抛错；（2）桌面控制面注册带尾斜杠 `/api/silkline/host/` 导致 `webServer.match` 100% 失配、`gw.stream(req)` 漏 `await`、`onEventChanged` / `agent/assistant-stream` / `SessionEvent` 载荷适配不匹配、`client.js` 中文字典用 `'zh-CN'` 导致中文退回英文、默认 `host: 127.0.0.1` 使 LAN 二维码不可用、`EADDRINUSE` 缺 `.catch()` 触发未捕获拒绝；（3）已实跑复现两项致命安全漏洞：开启隧道后 `/api/v1/host/*` 未校转发头与 `Host` 导致公网未认证可直接获取 L3 权限；`/api/v1/im/feishu/callback` 默认 fail-open 且无视 `feishu.enabled === false` 允许 L1 垂直提权放行审批；另有 L2 会话任意 `cwd`、Webhook SSRF、无配对限流、静态路由缺 `path.sep` 及 E2EE 静默降级等问题；（4）`community.json` 宣称「企业微信双向交互卡片」但源码仅为单向 Markdown Webhook 推送。
- **`#278` `dsh-net-hub@2.0.0`**：（1）`net_hub` 工具将 21 个动作无 `ctx.approval` 审批直接暴露给 Agent：通过 `settings_update` 修改 `caddyBinary`/`cloudflaredBinary` 可执行任意本机二进制（实测 `/bin/echo`）、`caddy_control` 接收任意 `caddyfile`、`tunnel_start` 允许 `protectWithToken: false` 裸奔暴露端口、`dev_proxy_sync` 改全局代理且 `pip.conf` 与 `clash-verge.js` `Merge.yaml` 存在 `\r\n` 注入（实测注入任意规则）；（2）全部 21 个 HTTP 路由显式设为 `auth: 'anonymous'` 绕过 DSH 认证且转发头黑名单不完整；（3）内置反代 `BuiltinShareProxyManager` 改写 `Host` 为 `127.0.0.1:<port>` 且不加 `X-Forwarded-For`，实测绕过上游（含插件自身）loopback 围栏，且 `?token=` 参数直接泄露到上游 URL；（4）`community.json` 宣称「Tailscale 控制」实际仅只读状态展示，`caddy.js:140` 残留个人路径 `E:\Softwares\caddy_windows_amd64.exe`，`docs/DETAIL*.md` 缺外部依赖与风险披露。
- **`#279` `@yangdw2024/omni-desktop-mcp@0.3.0`**：（1）`server.py:625-637` 使用 `clean_step.setdefault(...)` 合并外层参数，实测 `batch`/`macro_run` 步骤内带 `"allow_dangerous": true` 可绕过外层 `allow_dangerous=False` 护栏，且 `**clean_step` 缺少字段白名单；`launch_app` 在 DSH 无审批下可直接 `Popen`/`os.startfile`；（2）`server.py:816` 与 `macros.py:172` 录制 `clipboard_op` 而 `act()`（`server.py:685`）参数为 `clipboard_op_name`，实测回放剪贴板宏必抛 `TypeError`；（3）npm 包仅含 19KB 桥接层、不含 Python 服务端，`community.json` 漏写必须手动安装 Python 3.10+ 与 `pip install "omni-desktop-mcp[full]"` 的前置条件，且与包内「仅支持 Windows」及 macOS/Linux 桩状态口径矛盾。
- **`#280` `local-browser-mcp@0.4.1`**：（1）`cordis.patch.yml:7-11` 使用相对路径 `args: ["node_modules/local-browser-mcp/dist/cli.js", ...]`，而 DSH 启动时继承宿主启动工作目录（不 `chdir` 到 profile 目录），实测在非 profile 目录启动 100% 报 `MODULE_NOT_FOUND` 导致 19 个工具全失；（2）`browser_download` 未清洗 `filename`（实测 `../../` 逃逸目录）、`save_path` 允许写任意磁盘路径、`z.string().url()` 放行 `file://`/`javascript:`/`chrome://`；（3）`dsh-host.js` 放行 `file://` 与任意 `localhost` 端口、不校 `Content-Type`/`Host`（在 `0.2.2-rc.5` 下可被本机跨源 `text/plain` POST 改配置/拉起浏览器，在 `0.2.3-alpha.3` 非回环访问则误返回 403），`profileDirectory` 缺校验；（4）`serve --http` 完全无鉴权、无 `Host`/`Origin` 与请求体上限校验（实测外站 `Origin` POST `/mcp` 直接 200 建会话）；（5）包内 README 仍写「绕过 Cloudflare 403」，与人工接管等待机制及 `community.json` 不符。
- **`#281` `dsh-omni-find@1.1.1`**：（1）滥用 `package.json:61` `dsh.client.immediately: true`（在开启脚本隔离时被 `dsh-client-modules` 拒绝），且 `client.js:2012, 2030-2069` 仅注入 `slots` 并同步一次性 `ctx.get('locale')`/`ctx.get('shortcuts')`，实测在真实 Cordis 启动序下 `shortcuts.register` 与 `locale.subscribe` 均失效；（2）`window` capture 阶段无条件劫持 `Ctrl/Cmd+F` 导致用户无法在 DSH 设置中改键/解绑、与 Web 注册的 `primary+alt+KeyF` 冲突，且未处理中文 IME `isComposing`；（3）输入监听零防抖（正则 `(a+)+$` 匹配 25 个 `a` 加 `!` 实测阻塞主线程 2476.6 ms）且每次 `runSearch()` 销毁重建全 `document.body` `MutationObserver`。
- **`#282` `@yangdw2024/gp@0.3.0`**：（1）无平台限制的主包捆绑 145.78 MB / 1150 个 Windows x64 二进制（含 `GPL-2.0-only` 的 Open Babel 3.2.1 及 PyInstaller/RDKit/OpenBLAS/OpenSSL/MSVCRT DLL），`package.json` 仅标 `MIT` 且 `files` 白名单遗漏 `THIRD_PARTY_LICENSES.md`，缺少 GPLv2 全文与源码义务，macOS/Linux 安装即失败且残留 `"channel": "local-debug"`；（2）FastAPI HTTP 接口 `/v1/gaussian-outputs/parse`、`/v1/structure/extract` 未校验读根目录允许任意路径读，`/v1/postprocess/tasks` 未开 `enforce_sandbox=True` 跳过路径与 UNC 防护，除 `/v1/admin/*` 外无 token 校验且 `external` 模式无 token 时允许回环匿名自批任务；（3）`submit_gaussian_job` Schema 遗漏 `dry_run`/`mock_mode`/`integrity_token`/`human_approval_token`/`preflight_id` 等必需字段且无审批 UI/CLI，提交链路不通；（4）`backend/config.py` 硬编码 `E:\YDW\...`/`D:\G16W\...` 等本机路径，默认暴露私有 `sobko_*` 工具，`cordis.patch.yml` 的 `config` 为死代码；（5）缺 `engines.dsh`、`dsh.bundle.platforms`、`locale/*.json`、`icon.svg`，客户端误占官方专用 `plugins.item` 槽位且商店未写明仅支持 Windows 及 Gaussian 16/Multiwfn/VMD 前置软件。
- **`#285` `wbot-lab`**：（1）随包分发 `vendor/wechat_db_source/db.py`，包含通过 `OpenProcess`/`ReadProcessMemory` 扫描 `Weixin.exe` 进程内存提取 SQLCipher 密钥并将整库（含未授权会话）临时明文落盘至 `runtime/wechat_tmp` 的 `dual-use` 模块，需维护者明确社区商店准入政策（不允许则直接关闭，允许则按下列阻塞修复后再审）；（2）HTTP API 绕过 `--chat` 白名单：`POST /api/wechat/chats` 未校 `allow_any_chat()`、`POST /api/sources/add` 未校授权清单且 `monitor.py:238,479` 硬编码 `allow_any=True`；（3）`monitor.py` / `task_queue.py` Webhook 与 `web_ingest.py` 30x 重定向缺少私网 IP SSRF 校验；（4）`wechat_source.py:6` 顶层 `import msvcrt` 导致 Linux/macOS 全部核心入口与测试启动即崩；（5）`community.json` 缺 `npm`/`version`（被排除出 Discover 索引且 repo HEAD 已有 8 个文件偏离 npm `1.0.1`），`cordis.patch.yml` 仅注册技能而未挂载 MCP、且 `SKILL.md:81` 与 `104` 工具数表述不一致。

## Alternatives considered

- **直接关闭 `#285`（`wbot-lab`）而不发 `REQUEST_CHANGES`。** 否决：仓库既有策略文件未明确规定 `dual-use` 本地内存密钥提取工具是否禁止上架，先通过 `REQUEST_CHANGES` 列清合规关注点及 4 项硬性技术/安全阻塞项，同时将该政策裁定呈交维护者拍板（若不允许则在得到确认后立即关闭）。
- **对 `#277`–`#282` 先批量放行 fork CI 再下结论。** 否决：`#277`–`#282` 的核心代码审查均已在本地与真实双版本宿主 SDK 下发现确定性阻塞项，没必要在代码未修前提前触发 GitHub Actions runner，待作者修订更新后再按需放行。
- **要求作者自行解决 `#283` 与 `#284` 的 `community.json` 相邻行冲突后下次再合。** 否决：`#283` 已开启 `maintainer_can_modify` 且本轮通过全部技术核验，沿用 `#264` 先例由维护者从工作树直推贡献者分支解决纯升序相邻行冲突并跑绿 CI 后合入，避免贡献者额外往返。

## Consequences

- `dsh-community-plugins` `main` 由 281 条增至 283 条（`#284` squash `055f937`、`#283` squash `666f2f6`）；待本 Note 提交并推送到 `origin/main` 后，在 `dsh-web` 移动 `satellites/dsh-community-plugins` gitlink 并重建 `market/dist` 推至 `origin/dev`，使两个新技能插件到达创意工坊与官方 `plugin-market-index.json`。
- `dsh-community-plugins` 开放队列由 16 个降至 14 个（`#277`–`#282`、`#285` 与既有 7 个等待 PR `#119`、`#266`、`#269`、`#271`、`#272`、`#274`、`#276` 均处于 `CHANGES_REQUESTED` 状态等待作者修订）；`dsh-skins` 开放 PR 归零。
- 未验证边界：`#283` 与 `#284` 已在真实 `@deepseek-ai/cordis` + `@deepseek-ai/dsh-skill`（`0.2.2-rc.5` 与 `0.2.3-alpha.3`）下完成注册/加载/卸载实测并通过本地脚本检查，未在运行中的 `dsh web` 浏览器界面里手工截屏验收；`#285` 是否允许收录 `dual-use` 微信内存取密模块待用户明确政策裁定。
