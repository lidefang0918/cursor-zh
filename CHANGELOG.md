# 更新日志

## 未发布

### 修复
- 修复 #22：Open VSX 没有与 Cursor 内核精确对应的语言包（例如 Cursor 3.32.25 / VS Code 1.147.0 对应的 1.147.0）时，不再整次失败。改为选用版本号不高于精确版本、且 `engines.vscode` 允许当前内核的最近语言包（实测 1.131.0 能装进 1.147.0，1.148.0 会被拒绝），并在日志中说明这不是精确版本。精确版本存在时仍走原来的缓存 / 随附 / 下载路径。网络失败且本地没有兼容回退时仍中止，安装文件不改。精确版本 404 且没有任何兼容回退时，继续完成 Cursor 自身文案的汉化，不安装语言包。


### 新增适配
- 完整锚点文件新增 **Cursor 3.31.11**（commit `52fdf018932f1335bc6dd36acc5e33d307591920`）。Linux / macOS / Windows 官方安装包离线试打通过：静态补丁 3600 处 + 片段 353 处 + NLS 1709 条，未命中 0；三平台 workbench 与 NLS 文件 sha256 一致。补了私有推理、远程控制配对与设备审批等 58 条词典和 4 条模板。设置页静态扫描 908/913（99.5%）；Low / Medium / High、「This computer」以及一条复杂模板未做静态替换，由 DOM 补漏。尚未全量真机 UI 验证。
- 完整锚点文件新增 **Cursor 3.31.15**（commit `3eb8c13390837371c7c2f2013dc57fdbc802c750`）。Linux / macOS / Windows 官方安装包离线试打通过：静态补丁 3617 处 + 片段 353 处 + NLS 1709 条，未命中 0；三平台 workbench 与 NLS 文件 sha256 一致。本版无需再补词典；设置页覆盖与 3.31.11 相同（908/913，未静态替换 Low / Medium / High、「This computer」及一条复杂模板）。尚未全量真机 UI 验证。
- 完整锚点文件新增 **Cursor 3.32.4**（commit `0925c4b8226c56947c43f0b555fb98e187a7e020`）。Linux / macOS / Windows 官方安装包离线试打通过：静态补丁 3338 处 + 片段 392 处 + NLS 1663 条，未命中 0；三平台 workbench 与 NLS 文件 sha256 一致。补了 13 条词典和 30 条模板。设置页静态扫描 597/617（96.8%）；JSX 拆句、Low / Medium / High、「This computer」未做静态替换，由 DOM 补漏。尚未全量真机 UI 验证。
- 完整锚点文件新增 **Cursor 3.32.10**（commit `0d3b96e46ce65af82ed74bc6f14883b33e1a0590`）。Linux / macOS / Windows 官方安装包离线试打通过：静态补丁 3342 处 + 片段 394 处 + NLS 1664 条，未命中 0；三平台 workbench 与 NLS 文件 sha256 一致。本版无需再补词典。设置页静态扫描 599/619（96.8%）。尚未全量真机 UI 验证。
- 完整锚点文件新增 **Cursor 3.32.24**（commit `35373c21b6adbc9abeeaff77fdc78e2c008ba8a0`）。Linux / macOS / Windows 官方安装包离线试打通过：静态补丁 3342 处 + 片段 394 处 + NLS 1676 条，未命中 0；三平台一致。macOS 官方包内应用目录名为 `Grok Build.app`，product.json 仍为 Cursor 3.32.24。本版无需再补词典。尚未全量真机 UI 验证。
- 完整锚点文件新增 **Cursor 3.32.25**（commit `d3b7354f6e7809088c6623719f50cfbdf33a0480`）。Linux / macOS / Windows 官方安装包离线试打通过：静态补丁 3342 处 + 片段 394 处 + NLS 1676 条，未命中 0；三平台一致。macOS 官方包内应用目录名为 `Grok Build.app`。本版无需再补词典。尚未全量真机 UI 验证。
- 完整锚点文件新增 **Cursor 3.33.23**（commit `2e11a4762cfadb754c867325465bb36973a214e0`）。Linux / macOS / Windows 官方安装包离线试打通过：静态补丁 3343 处 + 片段 388 处 + NLS 1678 条，未命中 0；三平台一致。macOS 官方包内应用目录名为 `Grok Build.app`。本版无需再补词典。设置页静态扫描 592/612（96.7%）。尚未全量真机 UI 验证。

## v0.2.6 (2026-11-16)

### 界面
- 渐进披露首屏：版本、状态和主按钮优先展示；风险确认移到操作前
- 可选择主题（系统 / 浅色 / 深色）
- 「详细信息」和「日志」按需展开，默认不占首屏
- 未找到 Cursor 时不再把「还原英文」作为主按钮（过往汉化记录仍在也不展示；其它可还原情境保留）
- 未找到 Cursor 时「详细信息」折叠不再占布局：已补 `.fold-toggle[hidden] { display: none }`

### 新增适配
- 完整锚点文件新增 **Cursor 3.29.15**（commit `86776fcb52ca505783155631089b65d646f9b030`）。Linux / macOS / Windows 官方安装包离线试打通过：静态补丁 3499 处 + 片段 348 处 + NLS 1681 条，未命中 0；三平台 workbench 与 NLS 文件 sha256 一致。尚未全量真机 UI 验证。
- 完整锚点文件新增 **Cursor 3.30.8**（commit `4a44c846d0b817fab060823f93c63ea2861ac190`）。Linux / macOS / Windows 官方安装包离线试打通过：静态补丁 3539 处 + 片段 349 处 + NLS 1687 条，未命中 0；三平台 workbench 与 NLS 文件 sha256 一致。补了语音对话、远程控制推广、Origin 设置、协调者力度等 25 条词典。Low / Medium / High 因与枚举名碰撞未做静态替换。尚未全量真机 UI 验证。
- 完整锚点文件新增 **Cursor 3.30.14**（commit `5f54c8173e5552412beb40702adac16275677fa0`）。Linux / macOS / Windows 官方安装包离线试打通过：静态补丁 3538 处 + 片段 349 处 + NLS 1692 条，未命中 0；三平台 workbench 与 NLS 文件 sha256 一致。设置页覆盖与 3.30.8 相同（872/875，未静态替换 Low / Medium / High）。尚未全量真机 UI 验证。

### Linux 真实窗口验证（非全平台）
- 在 Linux 真实 Tauri 窗口中，对官方 Cursor 3.29.9 安装包的独立解包副本完成汉化与还原；还原后 4 个引擎改写文件 sha256 与原版一致
- 未做 macOS / Windows 原生窗口验证；离线比对不能等同于全真机覆盖
- 构建依赖已安装；`npx tauri build --debug --no-bundle` 用于验证编译（本机带打包时 linuxdeploy 打 AppImage 曾失败，不等于 GitHub release workflow 失败；debug 二进制本身可用）
- 记录：`docs/images/ui-progressive/VERIFY.md`。README 中的工具界面图改为上述真实窗口截图，不再使用模拟渲染图

### 已知限制
- **CS_KILLED（Code Signature Invalid）**：尚未完全修复。更新 Cursor 前请先「还原英文」
- 本次未做 macOS / Windows 原生窗口验证

## v0.2.5 (2026-11-10)

### 新增适配
- 完整锚点文件新增 **Cursor 3.28.7** 和 **3.29.9**（离线试打通过）
- 兼容模式支持 Cursor 3.29.15（部分文案在此版本未匹配，详见 Issue #8）

### 签名流程调整
- macOS 重签名改用本地固定证书 **`cursor-zh-local`**（替代每次生成的 ad-hoc）
  - Device Requirement 在重签名后保持稳定，减少钥匙串访问授权重置
  - 首次重签名时需要管理员授权将证书加入**系统钥匙串信任**（System Keychain，一次性）；如拒绝授权，工具报错并**中止本次重签名**，不会回退到 ad-hoc
  - 曾尝试重签名后对主程序 copy+rename 换新 inode 以缓解 CS_KILLED，但该方案已撤销（会将 codesign 刚挂上的签名缓存一起克隆走）

### 版本变更保护
- revert 和汉化流程新增 version + commit 双重一致性检查，防止 Squirrel/ShipIt 自动更新与汉化并发时将旧版二进制写入新版 bundle（TOCTOU 竞态缓解）
- backup 期间若检测到安装目录已变更，立即中止，避免将新版文件覆盖为旧版备份
- live product.json 读取失败时 fail-closed（不静默继续，立即中止）
- 签名校验失败（`codesign --verify --deep --strict`）时不自动重开 Cursor，避免以不完整 bundle 启动

### 已知限制
- **CS_KILLED（Code Signature Invalid）**：尚未完全修复。将证书加入系统钥匙串信任是当前的缓解方向，但在特定 macOS 版本和进程时序下仍可能发生。遇到时点"一键还原"后重新下载 Cursor 再汉化

---

## v0.2.4

- 初始正式发布，支持 Cursor 3.27.14 / 3.27.22
- Windows / macOS / Linux 三平台发布（macOS Universal、Windows x64 安装包 + 便携版、Linux deb + AppImage）
