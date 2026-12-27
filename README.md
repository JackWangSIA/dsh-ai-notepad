# AI Notepad

[中文](README.md) | [English](README.en.md)

[![CI](https://github.com/JackWangSIA/dsh-ai-notepad/actions/workflows/ci.yml/badge.svg)](https://github.com/JackWangSIA/dsh-ai-notepad/actions/workflows/ci.yml)

<p align="center">
  <img src="assets/icon-180.png" width="112" alt="AI Notepad">
</p>

<p align="center">
  <strong>给 DeepSeek Harness 的 AI 原生文本编辑器。</strong><br>
  打开任意文本，只改选中的部分，崩溃也不丢草稿。
</p>

## 为什么是 AI Notepad

AI Notepad 不是完整 IDE，也不是只能预览 Markdown 的工具。它适合在 DeepSeek Harness 里临时打开日志、修 README、润色一段文字、改一个 JSON 字段，或者读一份 YAML 配置。

它把三件通常分散在不同工具里的事情放在一起：

- **真正可用的文本编辑器**：任何能被识别为文本的文件都可以打开。
- **选区 AI**：优先只改你选中的内容，而不是每次都动整篇文档。
- **崩溃恢复与可回退历史**：敢试、敢改，也退得回来。

## 功能总览

### 编辑与文件

- Windows、Linux、macOS 使用系统原生文件选择器打开、保存和另存；也可以把文件直接拖入。
- CodeMirror 6 多标签编辑，支持撤销/重做、查找、自动换行、Markdown 标题折叠。
- 自动识别 UTF-8、UTF-8 BOM、UTF-16 LE/BE、GB18030/GBK、Windows-1252；保存时保留原编码、BOM 和主导换行符。
- 二进制文件会在打开前被拒绝，避免误改。
- 保存前用 SHA-256 比较磁盘内容；文件被其他程序修改时拒绝静默覆盖。
- 新建文件默认是 Markdown（`.md`）。下次启动自动恢复上次打开的文件、当前标签、光标和滚动位置；上次未保存的普通文件和未命名草稿也会继续保留在标签中。
- 选中文字后，右下角状态栏显示选区的字符数、词数和行数。
- Markdown 支持四级缩进的嵌套列表、任务列表和标题折叠；编辑器刻意不显示行号。
- YAML / YML 文件带语法高亮，覆盖键名、字符串、注释、数字、布尔值、锚点、标签和文档标记。

### 选区 AI

选中文字后，可以从浮动卡片或右侧 AI 面板操作。两边都是四对按钮：

| 成对操作 | 作用 |
|---|---|
| **更精简 / 更丰富** | 压缩内容，或补充有用的细节 |
| **条目化 / 段落化** | 把段落变成列表，或把碎片整理成自然段落 |
| **更易懂 / 更高级** | 用更简单的表达，或使用更精确、成熟的措辞 |
| **查语法 / 查常识** | 只修语法；或优先检查事实、逻辑和常识矛盾 |

- 快捷按钮点击即运行，悬停显示说明。
- 浮动卡片在编辑器和 Markdown/HTML 预览中都可用，并出现在鼠标松开的位置附近。
- 浮动卡片和右侧输入框都支持自定义要求：`Enter` 运行，`Shift+Enter` 换行。
- 每次运行后自动清空提示词。

### 全文 AI

右侧 AI 面板的“全文处理”提供七种操作：

| 操作 | 说明 |
|---|---|
| **润色** | 改善表达、用词和流畅度，保持原意和事实。 |
| **精简** | 压缩文字，保留核心信息，删除重复和空话。 |
| **丰富** | 在不改变原意的前提下补充细节、例子或论证。 |
| **纠错** | 修正语法、错别字、标点和明显的表达问题。 |
| **重构** | 重新组织章节、段落和表达顺序，使结构更清晰；同时生成或更新标题和小标题。 |
| **逻辑** | 从逻辑角度整理全文，使论点、证据和段落关系更清楚。 |
| **总结** | 提炼全文核心内容，并把摘要追加到全文末尾，不覆盖原文。 |

总结会以分隔线追加在文档最后，原文完整保留；这次修改仍然可以单独回退。

### 修改、回看与独立回退

- AI 修改立即应用；右侧保留 **回看修改** 和 **退回修改**。
- 回看使用非模态 Diff，不阻塞编辑器；`Ctrl+Z` 仍然可用。
- 每次 AI 修改都会进入当前文档的历史，入口在顶部工具栏，并显示修改数量。
- 可以单独回退较早的**非重叠**修改，同时保留之后的其他修改。
- 如果修改范围与后续内容重叠，或全文修改之后又有新修改，会标记为“不可单独回退”，而不是悄悄丢弃后续内容。

### 自动保留所有打开标签

所有未关闭的标签都会成为“上次打开”的一部分：已保存文件、未保存文件和未命名草稿，下次进入插件时都会自动出现在标签栏中，不再弹出恢复询问。

- 停止输入约 1 秒后，未保存内容写入 Host 自动保存目录：`~/.dsh/ai-notepad/autosave/`。
- localStorage 只保存小型会话元数据（标签顺序、名称、路径、光标、滚动位置和保存副本 id），不把文件正文写进浏览器存储，避免性能问题。
- 已保存文件重启后从磁盘重新读取；未保存文件和未命名草稿从 Host 自动保存副本恢复为脏标签。
- 崩溃后留下的、没有对应会话记录的自动保存副本也会静默恢复成标签，不再弹出恢复对话框。
- 不按 20 份或 64 MiB 之类的数量/总大小裁剪打开的标签；关闭标签时删除它的自动保存副本，正常保存后也会删除对应副本。
- 保存、关闭页面或退出前会发送当前脏标签的自动保存快照，缩短最后 1 秒防抖窗口内的丢失风险。
- 恢复内容不会直接覆盖磁盘原文件；原文仍以正常保存为准。

### Markdown 与 HTML 预览

- Markdown 和 HTML 默认以预览模式打开。
- 预览/编辑按钮位于主工具栏，预览模式在状态栏显示 Markdown/HTML 预览标识；正文顶部不再占用预览标志行，`Ctrl+E` 同样有效。
- 右侧 AI 栏底部常驻搜索框，不需要按 `Ctrl+F` 才会出现；`Ctrl+F` 只是聚焦搜索框的快捷方式。
- 搜索输入框在上、模式按钮在下，提供三种互斥模式：**准确搜索**（字面匹配）、**模糊搜索**（只容忍极轻微的错别字和词形差异）和**智能搜索**（用当前 Harness 模型理解输入含义，扩展同义词/相关概念后查找）。
- 中文/日文/韩文输入法组合输入期间不搜索字母或拼音，选词完成（compositionend）后才执行搜索；Enter 和方向键在组合输入期间也不会误触发。
- 不再用下拉列表展示结果；匹配内容直接在编辑区或预览正文中高亮，状态行只显示数量和跳转提示。
- `↑` / `↓` 或 `Enter` / `Shift+Enter` 在结果间跳转；编辑模式、Markdown 预览和 HTML 预览都可用。
- 两种模式切换时保留上一次的滚动位置和光标。
- Markdown 标题在预览中有折叠按钮，编辑器中通过折叠槽折叠同级章节；嵌套列表按缩进递归渲染。
- Markdown 预览 HTML 按内容缓存，选区和 AI 面板更新不会重复解析整篇文档。
- Markdown 中的原始 HTML 会被转义，使用保守的 CommonMark 子集。
- HTML 预览会通过认证的本地资源路由重写相对 `href`、`src`、`srcset`、内联 CSS 和链接 CSS 的 `url()`；相对 CSS、图片和字体会按 HTML 文件所在目录解析。
- HTML 预览在沙箱中运行脚本、表单、弹窗和下载，交互式本地页面及其按钮可以工作；请只打开可信的本地 HTML 文件。
- 在预览中圈选文字会打开与编辑器一致的浮动 AI 卡片；选区会经过多级映射回 Markdown/HTML 源码。
- HTML 预览支持 `Ctrl + 滚轮` / `Command + 滚轮` 调整整体渲染大小，iframe 获得焦点时也有效。
- HTML 预览里的图片可以右键选择 **复制原图**，按需转为 PNG 写入剪贴板。

### 专注模式

按 `F11` 进入或退出 AI Notepad 专注模式：

- 文件编辑区放大到全屏。
- 隐藏 DSH 左侧栏、右侧 AI 面板、顶部 AI Notepad 标题栏和菜单，以及文件标签栏。
- 保留底部状态栏。
- HTML 预览的 iframe 获得焦点时，`F11` 同样有效。
- 如果当前桌面环境不允许浏览器 Fullscreen API，会自动使用固定定位覆盖层实现同样的专注效果。

### 外观与设置

- 背景、面板、文字、边框、状态色和品牌色继承 DSH 主题 token。
- 默认 `system` 主题跟随 DSH 明暗模式。
- 单独的**点缀色**用于成对按钮、选区卡片、格式按钮和品牌标记。可选预设或使用取色器，设置会持久化。
- 新建文件默认 `.md`；文件关联使用可点击的格式按钮（`.md`、`.txt`、`.json`、`.html`、`.css`、`.js`、`.py`、`.ps1`、`.log`、`.yaml`、`.csv` 等），自动增删扩展名并整理逗号分隔列表。
- 对没有既有默认程序的扩展名，安装文件关联后可以直接用 AI Notepad 打开；已有默认程序不会被覆盖。

### 原生集成

- Windows 当前用户级文件关联：ProgID、`OpenWithProgids`、`RegisteredApplications`，以及把路径写入插件队列并唤起 Harness 的轻量 VBS 启动器。
- Windows 10/11 的默认打开方式受 `UserChoice` 哈希保护。插件注册真实的“打开方式”项；如果系统仍保留旧选择，需要在资源管理器中手动确认一次“始终使用”。
- Linux 的打开/保存使用 `zenity`、`kdialog` 或 `yad`；在资源管理器中显示使用 FreeDesktop `FileManager1` D-Bus，失败时回退到 `xdg-open`。
- macOS 使用 `osascript` 打开/保存，使用 `open -R` 显示文件。
- 系统文件关联只在 Windows 提供；其他平台会说明并隐藏安装/移除操作，正常编辑不受影响。

## 安装

插件市场上架后可以直接安装。市场条目使用带 `latest` 的 GitHub Release tarball，不依赖 npm。

从 GitHub 安装：

```bash
dsh plugin --profile web add JackWangSIA/dsh-ai-notepad
```

预构建 tarball：

```text
https://github.com/JackWangSIA/dsh-ai-notepad/releases/latest/download/dsh-ai-notepad.tgz
```

DSH Desktop 更推荐在 **插件 → 添加插件** 中填写仓库地址。`desktop` profile 由应用管理，不要手工用 CLI 改。

## 快速开始

1. 从侧边栏或插件面板打开 AI Notepad。
2. `Ctrl+N` 新建 Markdown 文件，或把文本文件拖进编辑器。
3. 选中一句话或一段文字，点击成对按钮，或在浮动卡片里输入自己的要求。
4. 在右侧回看修改；需要找更早的改动时，点顶部工具栏的**修改历史**。
5. Markdown/HTML 用 `Ctrl+E` 或右上角悬浮按钮切换预览/编辑。
6. 需要沉浸写作时按 `F11`，只保留文件区。

## 快捷键

| 快捷键 | 操作 |
|---|---|
| `Ctrl+S` / `Ctrl+Shift+S` | 保存 / 另存为 |
| `Ctrl+Z` / `Ctrl+Y` | 撤销 / 重做 |
| `Ctrl+F` | 查找 |
| `Ctrl+E` | 切换 Markdown / HTML 预览与编辑 |
| `Ctrl+滚轮`、`Ctrl+=`、`Ctrl+-`、`Ctrl+0` | 字号放大 / 缩小 / 重置 |
| `Ctrl+滚轮`（HTML 预览内） | 调整整个 HTML 渲染大小 |
| `Ctrl+Alt+1..4` | 选区 精简 / 润色 / 扩写 / 查语法 |
| `F11` | 切换 AI Notepad 专注模式（仅文件区） |
| `Enter` | 运行自定义要求 |
| `Shift+Enter` | 右侧输入框内换行 |

## 平台支持

- **Windows**：原生文件选择器、字体枚举、文件关联、资源管理器定位。
- **Linux**：安装 `zenity`/`kdialog`/`yad` 后使用原生选择器；`fc-list` 字体；FreeDesktop 定位；没有文件关联也能正常编辑。
- **macOS**：`osascript` 选择器；有字体配置时使用 `fc-list`；`open -R` 定位；没有文件关联也能正常编辑。

## 架构

- `lib/index.js` — Host 半端。认证的 `/api/ai-notepad/*` 路由、文件读写、编码、冲突保护、自动保存、LLM 调用、Windows 注册表、inbox 监听、选择器和字体枚举。
- `src/` — Client 源码。`app.jsx` 页面，`editor.jsx` CodeMirror，`store.js` 标签/AI/回看/历史/自动保存/设置，`diff.js`、`markdown.js` 是纯函数。
- `lib/client.js` — 生成的 classic ModuleLoader bundle（React 保持 external）。
- `lib/scripts/` — 原生选择器、字体枚举和 Windows 外部打开启动器。
- `scripts/build.mjs` — esbuild 构建。
- `test/` — Host 路由与编码、VBS/inbox、Store AI/历史/自动保存、ModuleLoader 加载和服务端渲染测试。

## 开发

```powershell
$node = "$env:USERPROFILE\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe"
$pnpm = "$env:USERPROFILE\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\pnpm\bin\pnpm.mjs"
& $node $pnpm install --ignore-scripts --dir .
& $node scripts/build.mjs
& $node --test test/*.test.mjs
```

用 Harness 的 `plugin_manager` `install_bundle` 安装绝对目录，不要手动把文件复制进 profile。

发布前请执行 `pnpm run check:release`，并按照 [版本发布清单](docs/RELEASING.md) 同步 README、GitHub 介绍、Release Notes 和插件“关于”。

## 限制与安全

- 单文件读取上限 64 MiB；超过 16 MiB 会提示大文件。
- 全文 AI 上下文约 120k 字符；超长文档会省略中间部分。
- 修改历史是当前文档、当前会话内的记录，不会跨重启保留；自动保存用于草稿恢复，不等于历史记录。
- HTML 预览会在沙箱中执行本地 HTML 的脚本、表单、弹窗和下载，因此它不是不可信网页的安全沙箱；请只打开可信的本地 HTML 文件。
- HTML 预览中的外部图片可能因为浏览器 CORS 限制而无法复制。
- 自动保存副本只用于保留打开状态，不替代正常保存；正常保存仍是最终来源。关闭标签后对应副本会被清理。

## 许可证

[MIT](LICENSE) © 2026 Wang Heran
