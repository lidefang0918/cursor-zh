<div align="center">

<img src="apps/tauri/src-tauri/icons/128x128.png" width="96" alt="Cursor 一键汉化" />

# Cursor 一键汉化

**把 Cursor 的菜单、设置、命令面板和 Agent 界面换成简体中文。点「一键汉化」即可，也可以随时「还原英文」。**

[![最新版本](https://img.shields.io/github/v/release/lidefang0918/cursor-zh?label=%E6%9C%80%E6%96%B0%E7%89%88%E6%9C%AC&color=1677ff)](https://github.com/lidefang0918/cursor-zh/releases/latest)
[![下载量](https://img.shields.io/github/downloads/lidefang0918/cursor-zh/total?label=%E4%B8%8B%E8%BD%BD%E9%87%8F&color=2ea44f)](https://github.com/lidefang0918/cursor-zh/releases)
[![许可证](https://img.shields.io/badge/%E8%AE%B8%E5%8F%AF%E8%AF%81-MIT-yellow)](LICENSE)
[![平台](https://img.shields.io/badge/%E5%B9%B3%E5%8F%B0-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey)](#-下载安装)
[![Cursor](https://img.shields.io/badge/Cursor-3.27.14%20%E2%80%93%203.35.11%EF%BC%8820%20%E4%B8%AA%E7%89%88%E6%9C%AC%EF%BC%89-000000)](#支持哪些-cursor-版本)

[下载](#-下载安装) · [使用步骤](#-使用步骤) · [常见问题](#-常见问题) · [反馈](https://github.com/lidefang0918/cursor-zh/issues)

</div>

![汉化后的 Cursor：中文菜单](docs/images/hero.webp)

<p align="center"><img src="docs/images/app-localized.webp" width="560" alt="汉化完成后的工具窗口（Linux 真实窗口）" /></p>
<p align="center"><sub>工具界面截图来自 Linux 真实 Tauri 窗口（Cursor 3.29.9）。上方是汉化后的 Cursor 本身。</sub></p>

## ✨ 特点

- **一键汉化，随时还原**：修改前自动备份原版文件。点「还原英文」后与原版**逐字节相同**，macOS 上的官方签名也一并恢复。
- **操作前确认**：如果 Cursor 正在运行，会先确认再以正常方式退出；还原前也会再确认一次。
- **首屏只显示关键信息**：版本、汉化状态和主按钮一目了然。安装路径、词典和诊断在「详细信息」里按需展开，完整日志同样默认收起。可在窗口右上角切换主题（系统 / 浅色 / 深色）。
- **只翻界面，不碰内容**：你的代码、文件名、AI 对话内容都不会被翻译。工具不读取、不修改你的登录信息、聊天记录和项目文件，也不收集、不上传任何数据。
- **品牌名和专有名词保留原文**：Cursor、Agent 里的模型名（Claude、GPT、Grok……）、Azure OpenAI、AWS Bedrock 等保持英文，不出现生硬的直译。
- **安装包不大**：界面使用系统自带的网页组件，不额外打包浏览器内核。Windows 安装版 / 免安装版约 5 MiB，Windows 命令行精简版约 1.7 MiB，macOS 约 7 MiB，Linux deb 约 4 MiB。Linux AppImage 约 79 MiB，因为它自带 WebKitGTK 等运行库。
- **Cursor 升级后照样能用**：Cursor 自动更新后，工具会显示「Cursor 已更新，汉化已失效」，点「重新汉化」即可。就算是本工具还没专门适配的新版本，窗口会标「兼容模式」，仍可汉化（能翻的都翻，个别新文案暂时保持英文）。
- **词典自动更新**：每次汉化都会从 GitHub 取最新词典（国内访问慢时自动改用 jsDelivr 镜像），不用重新下载安装包；没网时用安装包自带的词典，照样能汉化。
- **三个平台都能用**：Windows 10/11、macOS（Apple 芯片和 Intel 通用）、Linux（deb、rpm、AppImage 安装的 Cursor 都支持）。

## 📊 功能覆盖

基于微软官方简体中文语言包（VS Code 的那部分界面），加上本项目的词典和补丁，覆盖 **Cursor 自己新增的界面**，也就是官方语言包翻不到的部分：

| 区域 | 内容 | 覆盖率 |
|---|---|---|
| 菜单栏 | 文件 / 编辑 / 选择 / 查看 / 转到 / 运行 / 终端 / 帮助，以及 Agents 窗口的菜单 | 100% |
| 右键菜单 | 资源管理器、编辑器、大纲、时间线 | 100% |
| 命令面板 | 759 条命令 | 99.9% |
| Cursor 设置 | 常规、套餐与用量、智能体、云端智能体、模型、语音、源代码管理、自定义、浏览器与网络、代码智能、测试版 | 99.8% |
| API 密钥区 | OpenAI、Anthropic、Google、Azure OpenAI、AWS Bedrock 的说明、按钮和输入框提示 | ✔ |
| Agent / Chat 面板 | 输入框提示、模式切换（智能体 / 规划 / 调试 / 多任务 / 问答）、模型选择、快捷提示 | ✔ |
| Agents 窗口 | 侧边栏、新建智能体、运行位置、仓库、环境、内置浏览器 | 97.5% |
| 下拉选项和展开区 | 设置里的所有下拉框、折叠区，以及聊天框的模式和模型下拉 | 95.8%–97.5% |
| **合计** | 在 Cursor 3.27.22 上自动扫描了 2664 条界面文字 | **98.5%** |

> 剩下的 1.5% 并不是漏翻，而是本来就该保留原文的内容，比如“Claude Opus 5.5 已启用”里的模型名、`例如 gpt-35-turbo` 这样的示例值。静态补丁替换 3078 处，模板片段 189 处，NLS 文案 1529 条，未命中 0 条。

<details>
<summary><b>📸 更多截图：汉化后的 Cursor 界面（点开查看）</b></summary>

**汉化前和汉化后对比（Cursor 设置 → 常规）**

![汉化前后对比](docs/images/before-after.webp)

**命令面板**

![命令面板](docs/images/command-palette.webp)

**Cursor 设置 → 智能体**

![Cursor 设置 智能体](docs/images/settings-agents.webp)

**Cursor 设置 → 模型**

![Cursor 设置 模型](docs/images/settings-models.webp)

**模型 → API 密钥**

![API 密钥](docs/images/settings-api-keys.webp)

**Agent 面板：模式切换**

<img src="docs/images/agent-mode.webp" width="450" alt="Agent 模式切换" />

**右键菜单 / 查看菜单**

<img src="docs/images/context-menu.webp" width="49%" alt="右键菜单" /> <img src="docs/images/menu-view.webp" width="49%" alt="查看菜单" />

**Agents 窗口**

![Agents 窗口](docs/images/agents-window.webp)

</details>

## 📥 下载安装

到 [Releases](https://github.com/lidefang0918/cursor-zh/releases/latest) 下载最新版，按你的系统选一个文件（表中链接都打开最新版发布页，文件名里的 `<版本>` 是工具版本号，当前为 0.2.8）：

| 系统 | 下载 | 说明 |
|---|---|---|
| **Windows** 10/11 x64 | [安装版 setup.exe](https://github.com/lidefang0918/cursor-zh/releases/latest)（推荐，约 4.8 MiB） | 下载 `cursor-zh-<版本>-win-x64-setup.exe`。安装后在开始菜单或桌面打开“Cursor 一键汉化” |
| | [免安装版 portable.exe](https://github.com/lidefang0918/cursor-zh/releases/latest)（约 5.4 MiB） | 下载 `cursor-zh-<版本>-win-x64-portable.exe`，双击就能用 |
| | [命令行精简版 cli.zip](https://github.com/lidefang0918/cursor-zh/releases/latest)（约 1.7 MiB） | 下载 `cursor-zh-<版本>-win-x64-cli.zip`，解压后双击“一键汉化.bat” |
| **macOS** | [dmg 安装包](https://github.com/lidefang0918/cursor-zh/releases/latest)（推荐，约 7 MiB） | 下载 `cursor-zh-<版本>-mac-universal.dmg`。Apple 芯片和 Intel 通用，拖进“应用程序”即可 |
| | [app.zip](https://github.com/lidefang0918/cursor-zh/releases/latest)（约 6.9 MiB） | 下载 `cursor-zh-<版本>-mac-universal.app.zip`，解压后拖进“应用程序” |
| **Linux** x86_64 | [deb 安装包](https://github.com/lidefang0918/cursor-zh/releases/latest)（约 4.0 MiB） | 下载 `cursor-zh-<版本>-linux-amd64.deb`，执行 `sudo apt install ./cursor-zh-<版本>-linux-amd64.deb`（把 `<版本>` 换成实际下载到的版本号，当前为 0.2.8），之后在应用菜单打开或运行 `cursor-zh` |
| | [AppImage](https://github.com/lidefang0918/cursor-zh/releases/latest)（约 79 MiB） | 下载 `cursor-zh-<版本>-linux-x86_64.AppImage`，`chmod +x` 后双击运行。体积较大是因为自带 WebKitGTK 等运行库 |

想确认文件完整，可以用 [SHA256SUMS.txt](https://github.com/lidefang0918/cursor-zh/releases/latest/download/SHA256SUMS.txt) 核对。

<details>
<summary><b>首次打开的安全提示</b></summary>

本工具没有购买代码签名证书，系统第一次打开时会提醒。这是正常现象：

- **macOS**：如果提示“无法验证开发者”，在“应用程序”里**右键点击“Cursor 一键汉化” → 打开 → 打开**。macOS 15 及以上版本的做法是：先双击一次，然后到 **系统设置 → 隐私与安全性**，在页面底部点 **仍要打开**。

  也可以在终端执行下面这行，之后就能正常双击打开：

  ```bash
  xattr -dr com.apple.quarantine "/Applications/Cursor 一键汉化.app"
  ```

- **Windows**：如果弹出“Windows 已保护你的电脑”（SmartScreen），点 **更多信息 → 仍要运行**。

</details>

## 🚀 使用步骤

1. **打开“Cursor 一键汉化”**。首屏显示 Cursor 版本、汉化状态和是否已适配。安装路径、词典和诊断在「详细信息」里按需展开，完整日志同样默认收起。右上角可以切换主题。
2. **点「一键汉化」**。如果 Cursor 正开着，会先确认再以正常方式退出（macOS 相当于 Command+Q，不是强制结束）。未保存的内容由 Cursor 自动保留，完成后会按原来的方式重新打开。在 macOS 上，真正写入前还会说明系统钥匙串信任和已知的签名限制；拒绝授权将中止本次操作，不会回退到 ad-hoc。
3. **看到「已是中文界面」就好了**。主按钮会变成「还原英文」。然后打开（或重启）Cursor 即可。如果个别地方还是英文，再重启一次 Cursor。

   <p align="center"><img src="docs/images/app-localized.webp" width="520" alt="已是中文界面，可点还原英文（Linux 真实窗口）" /></p>
   <p align="center"><sub>Linux 真实窗口：汉化成功后显示「已是中文界面」。</sub></p>

**想换回英文**：点 **还原英文**，在确认框里再点一次「还原英文」。还原后的文件与官方原版逐字节相同，状态会回到「还未汉化」。

<p align="center"><img src="docs/images/app-revert-confirm.webp" width="420" alt="还原为英文原版确认框" /></p>
<p align="center"><img src="docs/images/app-reverted.webp" width="520" alt="还原完成后显示还未汉化（Linux 真实窗口）" /></p>
<p align="center"><sub>Linux 真实窗口：还原前确认，以及还原完成后的「还未汉化」。</sub></p>

<details>
<summary><b>管理员权限、多份安装</b></summary>

只有“把文件写进安装目录”这一步可能需要权限，工具本身始终以普通用户运行。

- Windows 系统级安装（`C:\Program Files`）会弹出“用户账户控制”，点“是”。
- Linux 的 deb/rpm 安装会弹出系统授权窗口，输入登录密码。
- macOS 如果被“App 管理”拦截，到 **系统设置 → 隐私与安全性 → App 管理** 打开本工具的开关。

如果本机有多份 Cursor 安装，工具一次只管理当前选中的那一份。窗口里可以手动选择安装位置；若发现另一份安装处于汉化状态，请先切换过去并点「还原英文」。

</details>

## ❓ 常见问题

### Cursor 更新后又变回英文了？

这是正常的，Cursor 更新时会覆盖汉化过的文件。打开本工具，按钮会显示「重新汉化」，点一下即可。**更新 Cursor 之前，建议先点「还原英文」。**

### Cursor 升级后还能用吗？

能。Cursor 升级到本工具还没专门适配的新版本时，窗口里会显示「兼容模式」，照常点「一键汉化」就行：工具会用最近一版的词典逐条匹配，能翻的都翻，匹配不上的少数地方保持英文，不会报错，也不会改坏 Cursor（不满意随时点「还原英文」）。完成后会告诉你“已汉化多少条、多少条在此版本未匹配”。

词典放在 GitHub 上，每次汉化都会自动取最新的（取不到就用安装包自带的）。我们每天自动检查 Cursor 有没有出新版本，出了就尽快补上新文案；补好后你**不用重新下载本工具**，再点一次「一键汉化」（或「更新汉化」）就能补全。

<details>
<summary><b>macOS 用户请先看这里</b></summary>

汉化前请先**保存工作、备份重要文件**。汉化过程中工具会关闭 Cursor，未保存的工作可能丢失。完成后工具会自动重新打开 Cursor。汉化后 Cursor 自带的自动更新可能失败：建议**更新 Cursor 前先点「还原英文」**，更新完再汉化；如汉化失败，点「还原英文」恢复官方原版。

macOS 上仍有已知限制：**CS_KILLED / Code Signature Invalid 尚未完全修复**。详见下面「macOS 签名与系统信任」。

</details>

### 支持哪些 Cursor 版本？

目前有完整锚点文件的版本：**3.27.14、3.27.22、3.28.7、3.29.9、3.29.15、3.30.8、3.30.14、3.31.11、3.31.15、3.32.4、3.32.10、3.32.24、3.32.25、3.33.23、3.33.38、3.34.8、3.34.14、3.34.23、3.35.4、3.35.11**。

- **3.27.22** 已在 Windows、macOS、Linux 真机上验证。
- **3.29.9** 已完成离线锚点试打，并在 Linux 上用真实 Tauri 窗口对官方安装包的独立解包副本完成汉化与还原（还原后引擎会改写的 4 个文件 sha256 与原版一致）。本次未做 macOS / Windows 原生窗口验证，不能视为全平台通过。
- **3.28.7、3.29.15、3.30.8、3.30.14、3.31.11、3.31.15、3.32.4、3.32.10、3.32.24、3.32.25、3.33.23、3.33.38、3.34.8、3.34.14、3.34.23、3.35.4、3.35.11** 已完成离线锚点试打，尚未全量真机 UI 验证。离线比对不能等同于全真机覆盖。

更新的版本也能用，见上一条「兼容模式」。查看版本：Cursor 菜单 **帮助 → 关于**（Help → About）。

<details>
<summary><b>各版本锚点与校验细节</b></summary>

3.29.15、3.30.8 与 3.30.14 的离线校验均使用官方 Linux .deb、macOS universal zip 与 Windows x64 user-setup，三平台 workbench 与 NLS 文件一致（product.json commit 分别为 `86776fcb52ca505783155631089b65d646f9b030`、`4a44c846d0b817fab060823f93c63ea2861ac190`、`5f54c8173e5552412beb40702adac16275677fa0`）。3.30.8 / 3.30.14 额外补了 25 条词典；设置页有 3 条短标签（Low / Medium / High）因与枚举名碰撞，未收入静态替换，由 DOM 补漏处理。

3.31.11 与 3.31.15 同样使用上述三类官方安装包离线校验（product.json commit 分别为 `52fdf018932f1335bc6dd36acc5e33d307591920`、`3eb8c13390837371c7c2f2013dc57fdbc802c750`），且各自三平台 workbench 与 NLS 文件 sha256 一致（两版 workbench 不同，NLS 相同）。离线试打：3.31.11 静态补丁 3600 处 + 片段 353 处 + NLS 1709 条，未命中 0；3.31.15 静态补丁 3617 处 + 片段 353 处 + NLS 1709 条，未命中 0。词典补丁在 3.31.11 一并完成（58 条词典 + 4 条模板：私有推理、远程控制配对与设备审批等），3.31.15 无需再补词典。两版设置页静态扫描均为 908/913（99.5%）：Low / Medium / High 仍因与枚举名碰撞不收入静态替换；「This computer」与 MCP 配置标签碰撞；另有一条由三元表达式拼出的复杂模板无法按简单模板收录。这 5 条均交 DOM 补漏。以上均为离线解包试打，尚未全量真机 UI 验证，不能等同于全真机覆盖。

3.32.4 同样使用官方 Linux .deb、macOS universal zip 与 Windows x64 user-setup 离线校验（product.json commit `0925c4b8226c56947c43f0b555fb98e187a7e020`），三平台 workbench 与 NLS 文件 sha256 一致；离线试打静态补丁 3338 处 + 片段 392 处 + NLS 1663 条，未命中 0。本版补了 13 条词典和 30 条模板（设置目录里把产品名改成插值的文案、远程控制配对、.cursorignore 标签等）。设置页静态扫描 597/617（96.8%）。未覆盖的主要是 JSX 拆开的半句，以及 Low / Medium / High 与「This computer」（枚举名 / MCP 配置标签碰撞），均交 DOM 补漏。NLS 锚点沿用本机已有的语言包 `ms-ceintl.vscode-language-pack-zh-hans-1.128.0` 来区分语言包已覆盖的 key；Cursor 3.32.4 的内核是 VS Code 1.147.0，Open VSX 与 VS Marketplace 都没有 1.147.0 语言包。以上均为离线解包试打，尚未全量真机 UI 验证，不能等同于全真机覆盖。

3.32.10 同样使用三类官方安装包离线校验（product.json commit `0d3b96e46ce65af82ed74bc6f14883b33e1a0590`），三平台 workbench 与 NLS 文件 sha256 一致；离线试打静态补丁 3342 处 + 片段 394 处 + NLS 1664 条，未命中 0。本版无需再补词典。设置页静态扫描 599/619（96.8%），缺口类型与 3.32.4 相同（JSX 拆句、Low / Medium / High、「This computer」），交 DOM 补漏。以上均为离线解包试打，尚未全量真机 UI 验证。

3.32.24 同样使用三类官方安装包离线校验（product.json commit `35373c21b6adbc9abeeaff77fdc78e2c008ba8a0`）。该版本官方 macOS universal zip 解出的应用目录名是 `Grok Build.app`，但 `product.json` 仍是 Cursor 3.32.24，且三平台 workbench 与 NLS 文件 sha256 一致；离线试打静态补丁 3342 处 + 片段 394 处 + NLS 1676 条，未命中 0。本版无需再补词典。设置页静态扫描 599/619（96.8%）。以上均为离线解包试打，尚未全量真机 UI 验证。

3.32.25 同样使用三类官方安装包离线校验（product.json commit `d3b7354f6e7809088c6623719f50cfbdf33a0480`）。macOS 官方 universal zip 解出的应用目录名同样是 `Grok Build.app`，product.json 为 Cursor 3.32.25；三平台 workbench 与 NLS 文件 sha256 一致。离线试打静态补丁 3342 处 + 片段 394 处 + NLS 1676 条，未命中 0。本版无需再补词典。设置页静态扫描 599/619（96.8%）。以上均为离线解包试打，尚未全量真机 UI 验证。

3.33.23 同样使用三类官方安装包离线校验（product.json commit `2e11a4762cfadb754c867325465bb36973a214e0`）。macOS 官方 universal zip 解出的应用目录名是 `Grok Build.app`，product.json 为 Cursor 3.33.23；三平台 workbench 与 NLS 文件 sha256 一致。离线试打静态补丁 3343 处 + 片段 388 处 + NLS 1678 条，未命中 0。本版无需再补词典。设置页静态扫描 592/612（96.7%），未覆盖的仍是 JSX 拆句、Low / Medium / High、「This computer」，交 DOM 补漏。以上均为离线解包试打，尚未全量真机 UI 验证。

3.33.38 同样使用三类官方安装包离线校验（product.json commit `a8bfc87b85413db79ee7568771c0de26b85f5150`）。macOS 官方包目录名为 `Grok Build.app`；三平台 workbench 与 NLS 文件 sha256 一致。离线试打静态补丁 3343 处 + 片段 388 处 + NLS 1679 条，未命中 0。本版无需再补词典。以上均为离线解包试打，尚未全量真机 UI 验证。

3.34.8（commit `c46d33c724e6701d300a14fedf90b9b3af416370`）与 3.34.14（commit `7150af14776f93fecc5aa6e07b0ad37930f6e920`）使用官方 Linux .deb 离线试打通过：静态补丁 3324 处 + 片段 373 处 + NLS 1651 条，未命中 0。本版无需再补词典。官方 CDN 上已查不到这两个版本的 macOS / Windows 安装包（产品 commit 及邻近末字节变体均 403），故未重复三平台解包；锚点仍按三平台共用发布。尚未全量真机 UI 验证。

3.34.23 使用三类官方安装包离线校验（product.json commit `33714e40ca193af7d35bce37ea8f21bc8f26ec30`；CDN 路径 hash `…ec32`）。macOS 官方 universal zip 解出的应用目录名是 `Grok Build.app`；三平台 workbench 与 NLS 文件 sha256 一致。离线试打静态补丁 3324 处 + 片段 373 处 + NLS 1651 条，未命中 0。本版无需再补词典。另在 Linux box 上对官方 deb 安装的 3.34.23 完成汉化与还原，还原后 4 个引擎改写文件 sha256 与原版一致。尚未做 macOS / Windows 原生窗口验证。

3.35.4 使用 Linux 官方 .deb 离线校验（product.json commit `212f328bc5d0111a7380463c78912885b648b440`），3.35.11 使用 Linux 官方 .deb 与 macOS 官方 universal zip 离线校验（product.json commit `5f33098fd15d430a926ed47b4670d4ee2d1ee800`；CDN 路径 hash `…ee805`；macOS 解出 `Grok Build.app`，Linux 与 macOS 的 workbench 及 NLS 文件 sha256 一致；Windows 安装包因本机 innoextract 版本限制未解包）。两版离线试打均为静态补丁 3330 处 + 片段 373 处 + NLS 1647 条，未命中 0；补了按需用量与网关等 12 条词典及 2 条模板。另在 Linux box 上对 3.35.11 独立副本完成汉化与还原，还原后 4 个引擎改写文件 sha256 与原版一致。尚未做 macOS / Windows 原生窗口验证。






过程记录与真实窗口截图见 `docs/images/ui-progressive/VERIFY.md`（`native-*.png` 才是原生窗口；无此前缀的是 Playwright 模拟渲染，不要当成原生）。README 里的工具界面图均来自上述 Linux 真实窗口，不是模拟渲染。

</details>

### 怎么完全还原？会不会把 Cursor 弄坏？

点 **还原英文** 即可。工具在第一次汉化前会把原版文件备份到下面「日志在哪里」表格中的目录里（`backups/<版本号>`），还原时逐个校验 sha256 后写回。还原后与官方原版逐字节相同，macOS 上的官方签名也会一起恢复。

想卸载本工具，请**先点「还原英文」，再卸载**。只卸载工具不会自动还原 Cursor。

<details>
<summary><b>macOS 签名、系统信任与常见提示</b></summary>

本工具用名为 **`cursor-zh-local`** 的本地自签证书对 Cursor.app 重新签名。**首次使用时**会弹出系统密码框，要求将该证书的公钥加入**系统钥匙串信任**（System Keychain）——这是一次性操作，之后无需重复。

> ⚠️ **涉及系统信任**：加入系统钥匙串意味着你在此设备上信任该证书的代码签名。该证书仅在本机生成，私钥不离开本机，不联网，不共享。如果拒绝授权或授权失败，工具会报错并中止本次重签名，不会回退到 ad-hoc。（如果系统里根本没有安装 cursor-zh-local 证书，工具直接用 ad-hoc 重签名，不会弹出授权框。）

**已知限制（CS_KILLED / Code Signature Invalid）**：尚未完全修复。将证书加入系统钥匙串信任（让 amfid 能正确解析签名）是当前采用的缓解方向，但在特定 macOS 版本和进程时序下仍可能发生。如遇此情况：点 **还原英文** 恢复官方签名，从 [cursor.com](https://cursor.com) 重新下载 Cursor，再重试汉化。曾尝试过对主程序 copy+rename 换新 inode 的方案，该方案已撤销，现行流程不再使用。

**TCC 授权**：证书的设备识别（Device Requirement）在重签名后保持稳定，macOS 钥匙串访问授权在证书不变时可持续。这取决于 macOS 安全策略，不保证永久保留。

**提示“Cursor 已损坏，无法打开”？** macOS 修改 App 内的文件后，原来的签名就失效了。工具在汉化后会自动重新签名并清除隔离标记，一般不会出现这个提示。如果还是出现了：

1. 先打开本工具点 **还原英文**，Cursor 会恢复为官方原版和官方签名；
2. 或者在终端执行 `xattr -dr com.apple.quarantine /Applications/Cursor.app` 后再打开；
3. 实在不行，从 [cursor.com](https://cursor.com) 重新下载安装 Cursor 即可，设置和聊天记录不受影响。

如果是**本工具自己**提示“已损坏”，请执行上文「首次打开的安全提示」里的 `xattr` 命令。

**弹出钥匙串「Cursor Safe Storage」提示？** 汉化后 Cursor 用的是新签名，macOS 会询问是否允许它继续读取原来保存的登录凭据。请输入开机密码并选 **始终允许**，之后不会再问。如果点了“拒绝”，Cursor 可能需要重新登录。

</details>

### 日志在哪里？出错了怎么办？

失败时窗口会用中文写明原因和下一步建议。在「日志」里展开后，可点 **打开日志文件** 打开 `gui.log`。日志、备份和状态都放在这里：

| 系统 | 位置 |
|---|---|
| Windows | `%APPDATA%\cursor-zh-localizer` |
| macOS | `~/Library/Application Support/cursor-zh-localizer` |
| Linux | `~/.config/cursor-zh-localizer` |

`backups` 目录里是汉化前的原版文件，「还原英文」要靠它，请不要删除。

### 汉化会影响 Cursor 的 AI 功能或者我的代码吗？

不会。工具只替换界面上显示的文字，除了把显示语言设为简体中文，不改变任何功能和设置。你写的代码、AI 的回答内容都保持原样。

## 💬 反馈

遇到问题、发现没翻译到的地方，或者觉得某个翻译不顺口，欢迎到 [Issues](https://github.com/lidefang0918/cursor-zh/issues) 反馈。请附上以下信息：

- 操作系统和 Cursor 版本（帮助 → 关于）
- 窗口截图
- `gui.log` 日志文件（位置见上文）

如果这个工具帮到了你，点个 ⭐ Star 支持一下吧。

## ⚠️ 免责声明

- 本项目是社区作品，**与 Cursor（Anysphere Inc.）官方无关**。“Cursor”是其所有者的商标。
- 本工具会**修改你电脑上 Cursor 的安装文件**（修改前自动备份，可还原英文）。请自行评估使用风险，作者不对因使用本工具造成的任何损失负责。

## 📄 许可证

本项目以 [MIT](LICENSE) 许可证开源。

发布的安装包里内置了微软的 [简体中文语言包](https://github.com/microsoft/vscode-loc)（MS-CEINTL.vscode-language-pack-zh-hans），它使用 MIT 许可证，版权归 Microsoft Corporation 所有，详见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

---

开发者文档（构建、架构、测试、新版本适配）：[docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)
