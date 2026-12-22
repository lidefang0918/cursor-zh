# 更新日志

## v0.2.8 (2026-12-22)

### 新增适配
- 完整锚点文件新增 **Cursor 3.35.4**（commit `212f328bc5d0111a7380463c78912885b648b440`）。Linux 官方 .deb 离线试打通过：静态补丁 3330 处 + 片段 373 处 + NLS 1647 条，未命中 0。
- 完整锚点文件新增 **Cursor 3.35.11**（commit `5f33098fd15d430a926ed47b4670d4ee2d1ee800`）。Linux 官方 .deb 与 macOS 官方 universal zip（`Grok Build.app`）离线试打通过：静态补丁 3330 处 + 片段 373 处 + NLS 1647 条，未命中 0；Linux 与 macOS 的 workbench 及 NLS 文件 sha256 一致。
- 补了按需用量、LLM 网关密钥、智能体输出隐藏与品牌模板等 12 条词典及 2 条模板，设置页静态覆盖率 597/615（97.1%）。
- 修复 `scripts/new-version.sh` 在 macOS 应用目录为 `Grok Build.app`（含空格）时路径被拆词的问题。

### 打包与文档
- Windows 命令行包 `使用说明.txt` 正式随 v0.2.8 发布，支持范围更新至 3.27.14 – 3.35.11，移除了旧版 0.1.0 测试文案。
- Linux deb 与 AppImage 桌面入口均在中文环境下显示「Cursor 一键汉化」（保留 `Name=CursorZh`、包名与安装路径不变）。
- README 下载链接统一指向最新 Release 页面，体积按实测大小更新。

### Linux 副本验证（非全平台）
- 在 box 上对官方 Cursor / Grok Build 3.35.11 独立副本完成汉化与还原；还原后引擎改写的 4 个文件 sha256 与原版逐字节一致。
- 未做 macOS / Windows 原生窗口验证。

### 已知限制
- **CS_KILLED（Code Signature Invalid）**：尚未完全修复。更新 Cursor 前请先「还原英文」。

## v0.2.7 (2026-12-15)

### 修复
- 修复 #22：Open VSX 没有与 Cursor 内核精确对应的语言包时，不再整次失败。改为选用版本号不高于精确版本、且 engines.vscode 允许当前内核的最近语言包；精确版本存在时仍走原来的路径。网络失败且本地没有兼容回退时仍中止。精确版本 404 且没有任何兼容回退时，继续完成 Cursor 自身文案的汉化，不安装语言包。
- macOS 自动检测同时识别 Grok Build.app 与 Cursor.app（系统与用户 Applications）。Windows 注册表卸载项也接受 DisplayName 以 Grok Build 开头的安装。
- scripts/new-version.sh 解包 macOS 安装包时接受顶层目录名 Grok Build.app / Cursor.app，并兼容 GrokBuild-darwin-universal.zip 下载名。

### 新增适配
- 完整锚点文件新增 **Cursor 3.31.11、3.31.15、3.32.4、3.32.10、3.32.24、3.32.25、3.33.23**（此前已在 main，本 Release 一并发布；离线试打结果见历史提交说明）。
- 完整锚点文件新增 **Cursor 3.33.38**（commit `a8bfc87b85413db79ee7568771c0de26b85f5150`）。Linux / macOS / Windows 官方安装包离线试打通过：静态补丁 3343 处 + 片段 388 处 + NLS 1679 条，未命中 0；三平台 workbench 与 NLS 文件 sha256 一致。本版无需再补词典。尚未全量真机 UI 验证。
- 完整锚点文件新增 **Cursor 3.34.8**（commit `c46d33c724e6701d300a14fedf90b9b3af416370`）与 **3.34.14**（commit `7150af14776f93fecc5aa6e07b0ad37930f6e920`）。Linux 官方 .deb 离线试打通过：静态补丁 3324 处 + 片段 373 处 + NLS 1651 条，未命中 0。官方 CDN 上这两个版本的 macOS / Windows 包已不可用，未做三平台解包；锚点仍按三平台共用。本版无需再补词典。尚未全量真机 UI 验证。
- 完整锚点文件新增 **Cursor 3.34.23**（commit `33714e40ca193af7d35bce37ea8f21bc8f26ec30`）。Linux / macOS / Windows 官方安装包离线试打通过：静态补丁 3324 处 + 片段 373 处 + NLS 1651 条，未命中 0；三平台一致。macOS 官方包内应用目录名为 Grok Build.app。本版无需再补词典。

### Linux 真机验证（非全平台）
- 在 box 上安装官方 Cursor / Grok Build 3.34.23 deb，完成汉化与还原；还原后引擎改写的 4 个文件 sha256 与原版一致。
- 未做 macOS / Windows 原生窗口验证。

### 已知限制
- **CS_KILLED（Code Signature Invalid）**：尚未完全修复。更新 Cursor 前请先「还原英文」。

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
