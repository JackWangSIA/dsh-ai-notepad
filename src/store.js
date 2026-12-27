import { useSyncExternalStore } from 'react'
import { lineDiff } from './diff.js'

const SETTINGS_KEY = 'dsh.ai-notepad.settings.v1'
const RECENT_KEY = 'dsh.ai-notepad.recent.v1'
const REV_KEY = 'dsh.ai-notepad.inbox-rev.v1'
const SESSION_KEY = 'dsh.ai-notepad.session.v1'
const POSITIONS_KEY = 'dsh.ai-notepad.positions.v1'

export const DEFAULT_SETTINGS = Object.freeze({
  fontFamily: 'Microsoft YaHei UI',
  fontSize: 15,
  lineHeight: 1.65,
  fontWeight: '400',
  wrap: true,
  theme: 'system',
  accent: '#e8a33d',
  tabSize: 2,
  previewScale: 1.05,
  aiPanelOpen: true,
})

const MESSAGES = {
  zh: {
    app: 'AI Notepad',
    newFile: '新建',
    open: '打开',
    save: '保存',
    saveAs: '另存为',
    settings: '设置',
    associations: '文件关联',
    close: '关闭',
    untitled: '未命名',
    noFile: '没有打开的文件',
    emptyTitle: '开始写作，或打开一个文本文件',
    emptyHint: '支持 TXT、Markdown、JSON、代码和任意可识别为文本的文件。拖入文件也可以打开。',
    openFile: '打开文件',
    createFile: '新建文本',
    recent: '最近文件',
    aiEdit: 'AI 编辑',
    fullscreenUnsupported: '当前环境不支持浏览器全屏，请使用系统窗口全屏。',
    selection: '当前选区',
    noSelection: '选中文字后可使用局部 AI 编辑',
    fullDocument: '全文处理',
    concise: '精简',
    conciseLocal: '更精简',
    polish: '润色',
    expand: '更丰富',
    expandFull: '丰富',
    restructure: '重构',
    proofread: '查语法',
    proofreadFull: '纠错',
    custom: '自定义',
    bullets: '条目化',
    paragraph: '段落化',
    plain: '更易懂',
    advanced: '更高级',
    common: '查常识',
    summarize: '总结',
    outline: '逻辑',
    run: '运行',
    regenerate: '重新生成',
    accept: '接受修改',
    reject: '拒绝',
    reviewTitle: 'AI 修改对比',
    diffBefore: '原文',
    diffAfter: '修改后',
    instruction: '修改要求（可选）',
    quickActions: '快捷操作',
    clickToRun: '点击即运行',
    customInstruction: '自定义要求',
    selectFirst: '请先选中文字',
    floatPlaceholder: '输入修改要求，Enter 运行',
    floatHint: '快捷改法，或输入自己的要求',
    openPanel: 'AI 面板',
    descConcise: '压缩选区内文字，保留关键信息、事实和数字。',
    descPolish: '改善用词、语气和流畅度，不改变原意。',
    descExpand: '补充解释、细节或例子，不改变核心意思。',
    descRestructure: '调整语序和逻辑层次，使表达更清晰。',
    descProofread: '只修正语法、错别字、标点和明显的表达问题。',
    descBullets: '把内容整理成清晰的条目或 Markdown 列表。',
    descParagraph: '把条目或碎片整理成自然、连贯的段落。',
    descPlain: '换成更简单、直白的词汇和句式。',
    descAdvanced: '在准确的前提下使用更精确、成熟的表达。',
    descCommon: '优先检查事实、逻辑和常识矛盾，而不是只改语法。',
    descFullPolish: '在不改变事实和结构的前提下改善全文表达。',
    descFullConcise: '压缩全文，删除重复和空话。',
    descFullExpand: '在不改变原意的前提下补充细节、例子或论证。',
    descFullProofread: '检查并修正全文的错别字、语法和标点。',
    descFullRestructure: '重新组织章节、段落和标题，使结构更清晰，并生成或更新标题。',
    descSummarize: '在全文末尾追加摘要，不覆盖原文。',
    descOutline: '从逻辑角度整理全文，使论点、证据和段落关系更清楚。',
    descTitles: '为全文生成标题与小标题。',
    customPlaceholder: '输入自定义要求；Enter 运行，Shift+Enter 换行',
    loading: 'AI 正在处理…',
    cancel: '取消',
    conflict: '文件已被其他程序修改',
    conflictHint: '为避免覆盖外部修改，AI Notepad 没有写入。你可以重新加载，或另存为新文件。',
    reload: '重新加载',
    overwrite: '仍然覆盖',
    binary: '这是一个二进制文件，已拒绝打开以保护文件。',
    saved: '已保存',
    largeFile: '已打开超过 16 MiB 的大文件；渲染、预览和 AI 可能变慢，保存时会占用更多内存。',
    copyImage: '复制原图',
    imageCopied: '图片已复制到剪贴板',
    imageCopyFailed: '复制图片失败',
    aiApplied: '已应用 AI 修改；可回看或退回',
    appliedChange: '已应用修改',
    reviewChange: '回看修改',
    revertChange: '退回修改',
    reverted: '已退回本次修改',
    revertBlocked: '文档内容已变化，无法精确退回；请使用 Ctrl+Z',
    history: '修改历史',
    historyEmpty: '还没有 AI 修改记录。',
    historyHint: '每次 AI 修改都会保留在这里；可以单独回退某次修改，后续修改会保留。',
    alreadyReverted: '该修改已经回退',
    independentRevertBlocked: '这次修改与之后的内容已经重叠，无法安全单独回退；请使用 Ctrl+Z 或先处理后面的修改。',
    revertedBadge: '已回退',
    conflictBadge: '不可单独回退',
    viewChange: '查看',
    rollback: '回退',
    noPath: '新文件还没有路径',
    dirty: '未保存',
    chars: '字符',
    words: '词',
    lines: '行',
    line: '行',
    column: '列',
    encoding: '编码',
    eol: '换行',
    model: '模型',
    preview: '预览',
    edit: '编辑',
    previewEmpty: '没有可预览的 Markdown 或 HTML 内容',
    previewMode: 'Markdown 预览',
    htmlPreviewMode: 'HTML 预览',
    previewSelection: '预览选区',
    previewSelectionUnmapped: '这段预览选区无法精确映射回源码，请在编辑器中重新选中。',
    previewSelectionHint: '在预览中选中文字后，可直接用 AI 修改；只有能定位到源码的选区才会启用。',
    reviewDock: '审阅修改',
    reviewAppliedHint: '修改已应用；可回看 Diff，或退回本次修改。',
    reviewDockHint: '编辑器保持可见，接受或拒绝后再继续。',
    togglePreview: '切换预览 / 编辑',
    about: '关于',
    aboutTitle: '关于 AI Notepad',
    aboutTagline: '轻量、通用、AI 原生的文本编辑器',
    aboutIntro: '普通文本编辑 + 选区 AI 智能修改 + 跨平台原生文件选择。它不是完整 IDE，只把日常写作、查看和局部改写文本这件事做轻、做顺。',
    aboutFeatures: '能做什么',
    aboutShortcuts: '常用快捷键',
    aboutRuntime: '运行信息',
    aboutUpdates: '近期更新',
    aboutLimits: '使用边界',
    aboutVersion: '版本',
    aboutBuildTime: '更新时间',
    aboutPlatform: '平台',
    aboutModel: '当前模型',
    aboutAssoc: '文件关联',
    aboutAssocOn: '已注册',
    aboutAssocOff: '未注册',
    aboutCopy: '复制版本信息',
    aboutCopied: '版本信息已复制',
    aboutClose: '关闭',
    featureTextTitle: '通用文本',
    featureTextDesc: '任意文本、编码保留、二进制保护',
    featureEditTitle: '轻量编辑',
    featureEditDesc: 'CodeMirror 6、多标签、撤销/重做、查找',
    featureSelectionTitle: '选区 AI',
    featureSelectionDesc: '只改选中区域，应用后可回看或退回',
    featureDocumentTitle: '全文 AI',
    featureDocumentDesc: '润色、精简、丰富、纠错、结构重构、逻辑整理、追加总结',
    featurePreviewTitle: 'Markdown / HTML 预览',
    featurePreviewDesc: 'Markdown / HTML 预览、预览选区 AI、HTML 整体缩放',
    featureAssocTitle: '跨平台原生集成',
    featureAssocDesc: 'Linux/macOS 选择器；Windows 当前用户级 Open With',
    featureModelTitle: '复用 Harness 模型',
    featureModelDesc: '无需额外 API Key，沿用当前默认模型',
    limitAssoc: 'Windows 默认应用仍受 UserChoice 哈希保护，注册 Open With 后需要手动选择一次“始终使用”。',
    limitEditor: '预览是快速查看模式，可通过右上角按钮或 Ctrl+E 回到编辑，不提供完整的 WYSIWYG 富文本编辑。',
    limitSize: '单文件读取上限 64 MiB（超过 16 MiB 会提示大文件）；全文 AI 上下文约 120k 字符，超长文档会截断中间上下文。',
    aboutUpdateCurrent: '当前版本：所有未关闭的标签自动保留并恢复，不再弹出恢复提示；已保存文件重读磁盘，未保存/未命名内容用 Host 自动保存副本；会话只存小型元数据。',
    aboutUpdatePrev: '此前版本：HTML iframe 内 F11、预览选区映射、Markdown 标题折叠与嵌套列表、搜索式字体选择器、Windows 文件关联与启动器。',
    fontSearch: '搜索字体…',
    fontRecommended: '推荐',
    fontAll: '全部字体',
    fontRefresh: '刷新字体列表',
    fontCount: '个字体',
    fontPreview: '中文 Aa 123',
    featureSelection: '选区 AI',
    featureEncoding: '编码保留',
    featureAssoc: '原生文件集成',
    zoom: '字号',
    focusMode: '专注模式',
    htmlPreviewZoom: 'HTML 预览整体缩放',
    ctrlWheelHtml: 'Ctrl+滚轮（HTML）',
    find: '查找',
    searchPlaceholder: '输入搜索词…',
    searchTitle: '搜索文档',
    searchFuzzyMode: '模糊搜索',
    searchExactMode: '准确搜索',
    searchSmartMode: '智能搜索',
    searchExact: '准确',
    searchSemantic: '语义',
    searchSmartLoading: '正在理解输入并搜索…',
    searchClear: '清空',
    searchTerms: '语义扩展',
    searchResults: '个结果',
    searchEnterHint: '按 Enter 跳转',
    searchAi: '智能模糊',
    searchPrev: '上一个结果',
    searchNext: '下一个结果',
    searchHint: '模糊搜索：轻微错别字或词形差异；智能搜索：理解输入含义后扩展查找。',
    searchNoResults: '没有找到匹配内容',
    searchFuzzy: '模糊',
    searchSmart: '智能',
    fileMenu: '文件',
    viewMenu: '视图',
    associationTitle: 'Windows 文件关联',
    associationHint: '注册后，在资源管理器右键「打开方式」中会出现 DeepSeek Harness AI Notepad。',
    associationInstall: '注册文件关联',
    associationRemove: '移除文件关联',
    associationRestore: '卸载并恢复',
    associationDefault: '打开 Windows 默认应用',
    associationOpenWith: '选择默认打开方式',
    autosaveTitle: '发现自动保存的内容',
    autosaveHint: '检测到上次会话没有保留的恢复草稿。恢复后会作为新的未保存文档打开，不会直接覆盖原文件。',
    autosaveRestore: '恢复',
    autosaveDiscard: '丢弃',
    autosaveDiscardAll: '全部丢弃',
    autosaveLater: '稍后',
    autosaveRestored: '已恢复自动保存的内容',
    autosaveRestoreFailed: '恢复自动保存内容失败',
    autosaveDiscardFailed: '丢弃自动保存内容失败',
    autosaveOriginalPath: '原文件',
    autosaveUnsaved: '未命名文档',
    associationDefaultHint: 'Windows 10/11 禁止程序静默修改默认应用。注册后请右键文件 →「打开方式」→ 选择本应用并勾选「始终使用」。',
    associationNone: '尚未注册',
    associationRegistered: '已注册',
    associationDefaultOn: '当前默认',
    extensions: '关联扩展名',
    extensionsPresetHint: '点击格式即可自动填入或移除后缀；下面的输入框可继续手动调整。',
    extensionsHint: '用逗号、分号或换行分隔；留空使用默认文本扩展名。',
    font: '字体',
    fontSize: '字号',
    lineHeight: '行间距',
    fontWeight: '字体粗细',
    wrap: '自动换行',
    theme: '编辑器主题',
    accent: '点缀色',
    accentReset: '恢复默认',
    accentHint: '用于成对按钮、选区卡片、品牌标记等细节；可点色块或使用取色器。',
    tabSize: 'Tab 宽度',
    previewScale: '预览字号比例',
    normal: '普通',
    bold: '加粗',
    light: '浅色',
    dark: '深色',
    system: '跟随系统',
    reset: '恢复默认',
    apply: '完成',
    toastCopied: '已复制',
    toastNothing: '没有可复制的内容',
    readOnly: '只读',
    openWith: '在资源管理器中显示',
    closeTab: '关闭标签',
    undo: '撤销',
    redo: '重做',
    copy: '复制',
    cut: '剪切',
    paste: '粘贴',
    selectAll: '全选',
    wordCount: '字数',
    aiError: 'AI 处理失败',
    modelUnavailable: '没有可用的默认模型，请先在 Harness 设置中选择模型。',
    selectionChanged: '内容在 AI 处理期间已被修改，已取消替换。',
    conflictSaved: '已保留本地内容，请另存为',
  },
  en: {
    app: 'AI Notepad',
    newFile: 'New',
    open: 'Open',
    save: 'Save',
    saveAs: 'Save As',
    settings: 'Settings',
    associations: 'File associations',
    close: 'Close',
    untitled: 'Untitled',
    noFile: 'No file open',
    emptyTitle: 'Start writing, or open a text file',
    emptyHint: 'TXT, Markdown, JSON, code and any file detected as text. Drop files here to open.',
    openFile: 'Open file',
    createFile: 'New text file',
    recent: 'Recent files',
    aiEdit: 'AI Edit',
    fullscreenUnsupported: 'This environment does not allow browser fullscreen; use the system window fullscreen.',
    selection: 'Selection',
    noSelection: 'Select text to use local AI editing',
    fullDocument: 'Whole document',
    concise: 'Concise',
    conciseLocal: 'More concise',
    polish: 'Polish',
    expand: 'Richer',
    expandFull: 'Enrich',
    restructure: 'Restructure',
    proofread: 'Check grammar',
    proofreadFull: 'Proofread',
    custom: 'Custom',
    bullets: 'Bullets',
    paragraph: 'Paragraphs',
    plain: 'Simpler',
    advanced: 'More advanced',
    common: 'Check common sense',
    summarize: 'Summarize',
    outline: 'Logic',
    run: 'Run',
    regenerate: 'Regenerate',
    accept: 'Accept',
    reject: 'Reject',
    reviewTitle: 'AI change review',
    diffBefore: 'Before',
    diffAfter: 'After',
    instruction: 'Instruction (optional)',
    quickActions: 'Quick actions',
    clickToRun: 'Click to run',
    customInstruction: 'Custom instruction',
    selectFirst: 'Select text first',
    floatPlaceholder: 'Type an instruction; Enter runs',
    floatHint: 'Quick edits, or write your own',
    openPanel: 'AI panel',
    descConcise: 'Compress the selected text while keeping key facts and numbers.',
    descPolish: 'Improve wording, tone and flow without changing the meaning.',
    descExpand: 'Add explanation or detail without changing the core meaning.',
    descRestructure: 'Reorder sentences and logic for clearer structure.',
    descProofread: 'Fix grammar, typos, punctuation and obvious wording issues only.',
    descBullets: 'Turn the content into clear bullets or a Markdown list.',
    descParagraph: 'Turn bullets or fragments into natural, connected paragraphs.',
    descPlain: 'Use simpler, more direct wording and sentence structure.',
    descAdvanced: 'Use more precise, sophisticated wording while staying accurate.',
    descCommon: 'Check facts, logic and common-sense contradictions, not only grammar.',
    descFullPolish: 'Improve the whole document while keeping facts and structure.',
    descFullConcise: 'Compress the whole document and remove repetition.',
    descFullExpand: 'Add detail, examples or explanation without changing the meaning.',
    descFullProofread: 'Check and fix typos, grammar and punctuation throughout.',
    descFullRestructure: 'Reorganise sections, paragraphs and headings for clearer structure, and generate or update titles.',
    descSummarize: 'Append a summary to the end of the document without replacing it.',
    descOutline: 'Organise the whole document from a logical perspective.',
    descTitles: 'Generate a title and section headings for the document.',
    customPlaceholder: 'Enter a custom instruction; Enter runs, Shift+Enter adds a line',
    loading: 'AI is working…',
    cancel: 'Cancel',
    conflict: 'File changed outside AI Notepad',
    conflictHint: 'Nothing was written. Reload, or save the local content as a new file.',
    reload: 'Reload',
    overwrite: 'Overwrite anyway',
    binary: 'This looks like a binary file. It was not opened.',
    saved: 'Saved',
    largeFile: 'Opened a file larger than 16 MiB. Rendering, preview and AI may be slower, and saving uses more memory.',
    copyImage: 'Copy original image',
    imageCopied: 'Image copied to clipboard',
    imageCopyFailed: 'Could not copy image',
    aiApplied: 'AI change applied; review or revert it here',
    appliedChange: 'Change applied',
    reviewChange: 'Review change',
    revertChange: 'Revert change',
    reverted: 'Change reverted',
    revertBlocked: 'The document changed, so it cannot be reverted precisely; use Ctrl+Z',
    history: 'Change history',
    historyEmpty: 'No AI changes yet.',
    historyHint: 'Every AI change is kept here; you can revert one change without discarding later changes.',
    alreadyReverted: 'This change is already reverted',
    independentRevertBlocked: 'This change overlaps later content and cannot be reverted safely on its own. Use Ctrl+Z or handle the later changes first.',
    revertedBadge: 'Reverted',
    conflictBadge: 'Cannot revert independently',
    viewChange: 'View',
    rollback: 'Revert',
    noPath: 'This new file has no path yet',
    dirty: 'Unsaved',
    chars: 'chars',
    words: 'words',
    lines: 'lines',
    line: 'Line',
    column: 'Col',
    encoding: 'Encoding',
    eol: 'EOL',
    model: 'Model',
    preview: 'Preview',
    edit: 'Edit',
    previewEmpty: 'No Markdown or HTML to preview',
    previewMode: 'Markdown preview',
    htmlPreviewMode: 'HTML preview',
    previewSelection: 'Preview selection',
    previewSelectionUnmapped: 'This preview selection cannot be mapped back to the source. Select it in the editor instead.',
    previewSelectionHint: 'Select text in the preview to edit it with AI. Only selections that map back to source are enabled.',
    reviewDock: 'Review changes',
    reviewAppliedHint: 'The change is applied; inspect the diff or revert it.',
    reviewDockHint: 'The editor stays visible; accept or reject when ready.',
    togglePreview: 'Toggle preview / edit',
    about: 'About',
    aboutTitle: 'About AI Notepad',
    aboutTagline: 'A lightweight, general-purpose, AI-native text editor',
    aboutIntro: 'Plain text editing + selection-scoped AI + native file pickers. Not an IDE: it keeps daily writing, viewing and local rewriting light and direct.',
    aboutFeatures: 'What it does',
    aboutShortcuts: 'Shortcuts',
    aboutRuntime: 'Runtime',
    aboutUpdates: 'Recent updates',
    aboutLimits: 'Boundaries',
    aboutVersion: 'Version',
    aboutBuildTime: 'Updated',
    aboutPlatform: 'Platform',
    aboutModel: 'Model',
    aboutAssoc: 'File associations',
    aboutAssocOn: 'Registered',
    aboutAssocOff: 'Not registered',
    aboutCopy: 'Copy version info',
    aboutCopied: 'Version info copied',
    aboutClose: 'Close',
    featureTextTitle: 'Any text',
    featureTextDesc: 'Encoding-preserving, binary-safe file editing',
    featureEditTitle: 'Light editor',
    featureEditDesc: 'CodeMirror 6, tabs, undo/redo, find',
    featureSelectionTitle: 'Selection AI',
    featureSelectionDesc: 'Only the selection changes; review or revert after applying',
    featureDocumentTitle: 'Document AI',
    featureDocumentDesc: 'Polish, condense, enrich, proofread, restructure, logic, append summary',
    featurePreviewTitle: 'Markdown / HTML preview',
    featurePreviewDesc: 'Markdown/HTML preview, preview-selection AI, whole-page HTML zoom',
    featureAssocTitle: 'Cross-platform native integration',
    featureAssocDesc: 'Linux/macOS pickers; Windows per-user Open With',
    featureModelTitle: 'Harness model',
    featureModelDesc: 'No extra API key; uses the current default model',
    limitAssoc: 'Windows still protects the default-app choice with UserChoice. After registering Open With, choose “Always use” once.',
    limitEditor: 'Preview is a quick reading mode; use the top-right button or Ctrl+E to return to editing. It is not a full WYSIWYG editor.',
    limitSize: 'File read limit 64 MiB (files over 16 MiB show a large-file warning); document AI context about 120k characters; very long documents omit the middle context.',
    aboutUpdateCurrent: 'Current: every open tab is kept and restored automatically with no recovery prompt; clean files reload from disk and dirty/untitled content uses host autosave copies while session metadata stays small.',
    aboutUpdatePrev: 'Earlier: F11 inside HTML iframe, preview-selection mapping, Markdown heading folding and nested lists, searchable font picker, Windows associations and launcher.',
    fontSearch: 'Search fonts…',
    fontRecommended: 'Recommended',
    fontAll: 'All fonts',
    fontRefresh: 'Refresh font list',
    fontCount: 'fonts',
    fontPreview: 'Aa 中文 123',
    featureSelection: 'Selection AI',
    featureEncoding: 'Encoding-safe',
    featureAssoc: 'Native file integration',
    zoom: 'Font size',
    focusMode: 'Focus mode',
    htmlPreviewZoom: 'HTML preview zoom',
    ctrlWheelHtml: 'Ctrl+wheel (HTML)',
    find: 'Find',
    searchPlaceholder: 'Type to search…',
    searchTitle: 'Search document',
    searchFuzzyMode: 'Fuzzy search',
    searchExactMode: 'Exact search',
    searchSmartMode: 'Smart search',
    searchExact: 'Exact',
    searchSemantic: 'Semantic',
    searchSmartLoading: 'Understanding the query and searching…',
    searchClear: 'Clear',
    searchTerms: 'Semantic terms',
    searchResults: 'results',
    searchEnterHint: 'Enter to jump',
    searchAi: 'Smart fuzzy',
    searchPrev: 'Previous result',
    searchNext: 'Next result',
    searchHint: 'Fuzzy search tolerates light typos; Smart search expands the query by meaning.',
    searchNoResults: 'No matching content',
    searchFuzzy: 'Fuzzy',
    searchSmart: 'Smart',
    fileMenu: 'File',
    viewMenu: 'View',
    associationTitle: 'Windows file associations',
    associationHint: 'After registration, “DeepSeek Harness AI Notepad” appears in Explorer’s Open with menu.',
    associationInstall: 'Register associations',
    associationRemove: 'Remove associations',
    associationRestore: 'Uninstall and restore',
    associationDefault: 'Open Windows Default Apps',
    associationOpenWith: 'Choose default app',
    autosaveTitle: 'Recovered autosave',
    autosaveHint: 'Recovery drafts were not retained by the previous session. Restored items open as new unsaved documents and never overwrite the original file.',
    autosaveRestore: 'Restore',
    autosaveDiscard: 'Discard',
    autosaveDiscardAll: 'Discard all',
    autosaveLater: 'Later',
    autosaveRestored: 'Autosave restored',
    autosaveRestoreFailed: 'Could not restore autosave',
    autosaveDiscardFailed: 'Could not discard autosave',
    autosaveOriginalPath: 'Original file',
    autosaveUnsaved: 'Untitled document',
    associationDefaultHint: 'Windows 10/11 protects the default app choice. After registering, use Open with → choose this app → “Always use”.',
    associationNone: 'Not registered',
    associationRegistered: 'Registered',
    associationDefaultOn: 'Default',
    extensions: 'Extensions',
    extensionsPresetHint: 'Click a format to add or remove its suffix automatically; the textarea below remains editable.',
    extensionsHint: 'Comma, semicolon or newline separated. Leave empty for the built-in text list.',
    font: 'Font',
    fontSize: 'Size',
    lineHeight: 'Line spacing',
    fontWeight: 'Weight',
    wrap: 'Wrap lines',
    theme: 'Editor theme',
    accent: 'Accent color',
    accentReset: 'Reset',
    accentHint: 'Used for paired buttons, selection cards and the brand mark. Pick a swatch or use the color picker.',
    tabSize: 'Tab size',
    previewScale: 'Preview scale',
    normal: 'Normal',
    bold: 'Bold',
    light: 'Light',
    dark: 'Dark',
    system: 'System',
    reset: 'Reset',
    apply: 'Done',
    toastCopied: 'Copied',
    toastNothing: 'Nothing to copy',
    readOnly: 'Read only',
    openWith: 'Show in Explorer',
    closeTab: 'Close tab',
    undo: 'Undo',
    redo: 'Redo',
    copy: 'Copy',
    cut: 'Cut',
    paste: 'Paste',
    selectAll: 'Select all',
    wordCount: 'Words',
    aiError: 'AI failed',
    modelUnavailable: 'No default model is configured. Choose one in Harness settings.',
    selectionChanged: 'The content changed while AI was working; the replacement was cancelled.',
    conflictSaved: 'Local content kept; save as a new file',
  },
}

function initialLanguage() {
  const lang = typeof navigator !== 'undefined' ? String(navigator.language || '') : ''
  return /^zh/i.test(lang) ? 'zh' : 'en'
}

export function message(key) {
  const lang = state.lang || 'en'
  return (MESSAGES[lang] && MESSAGES[lang][key]) || MESSAGES.en[key] || key
}

/**
 * Settings store one family name, not a full CSS stack. Older builds stored a
 * complete stack; keep those users working by extracting its first family.
 */
export function normalizeFontFamily(value) {
  let name = String(value == null ? '' : value).trim()
  if (name === '') return DEFAULT_SETTINGS.fontFamily
  name = name.split(',')[0].trim()
  name = name.replace(/^['"]+|['"]+$/g, '').trim()
  return name || DEFAULT_SETTINGS.fontFamily
}

function readSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    if (!raw) return { ...DEFAULT_SETTINGS }
    const parsed = JSON.parse(raw)
    const merged = { ...DEFAULT_SETTINGS, ...(parsed && typeof parsed === 'object' ? parsed : {}) }
    return { ...merged, fontFamily: normalizeFontFamily(merged.fontFamily) }
  } catch {
    return { ...DEFAULT_SETTINGS }
  }
}

function readRecent() {
  try {
    const parsed = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]')
    return Array.isArray(parsed) ? parsed.filter(item => typeof item === 'string').slice(0, 12) : []
  } catch {
    return []
  }
}

function readRev() {
  const value = Number(localStorage.getItem(REV_KEY) || 0)
  return Number.isFinite(value) && value >= 0 ? value : 0
}

let nextId = 1
function makeId() {
  return 'doc-' + Date.now().toString(36) + '-' + (nextId++).toString(36)
}

function newDoc(name) {
  const ordinal = nextId
  return {
    id: makeId(),
    path: null,
    name: name || (message('untitled') + ' ' + ordinal + '.md'),
    content: '',
    savedContent: '',
    cmState: null,
    dirty: false,
    readOnly: false,
    encoding: 'utf-8',
    bom: false,
    eol: '\n',
    hash: null,
    size: 0,
    mtimeMs: 0,
    preview: false,
    conflict: false,
    selection: { from: 0, to: 0, text: '', coords: null },
    cursor: { line: 1, column: 1 },
    scrollTop: 0,
    anchorLine: 1,
  }
}

const state = {
  version: 0,
  lang: initialLanguage(),
  settings: readSettings(),
  docs: [],
  activeId: null,
  recent: readRecent(),
  busy: null,
  toast: null,
  toastTimer: null,
  menu: null,
  contextMenu: null,
  ai: {
    open: true,
    action: 'polish',
    instruction: '',
    loading: false,
    error: null,
    controller: null,
    request: null,
    selection: null,
  },
  review: null,
  reviewOpen: false,
  history: [],
  historyOpen: false,
  settingsOpen: false,
  aboutOpen: false,
  associationOpen: false,
  association: null,
  associationBusy: false,
  autosaves: [],
  autosaveOpen: false,
  searchOpen: false,
  searchFocus: 0,
  autosaveBusy: false,
  selectionReadyId: null,
  fonts: null,
  model: null,
  host: null,
  inboxRev: readRev(),
  inboxBusy: false,
  previewHtml: '',
}

const listeners = new Set()

function pathKey(value) {
  return String(value || '').replace(/\//g, '\\').toLowerCase()
}

function readPositions() {
  try {
    const parsed = JSON.parse(localStorage.getItem(POSITIONS_KEY) || '{}')
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}
  } catch {
    return {}
  }
}

const positionCache = readPositions()
let sessionTimer = null

function docPosition(doc) {
  return {
    cursor: doc.cursor || { line: 1, column: 1 },
    scrollTop: Math.max(0, Number(doc.scrollTop) || 0),
    anchorLine: Math.max(1, Number(doc.anchorLine) || 1),
    at: Date.now(),
  }
}

function saveSessionNow() {
  if (sessionTimer) {
    clearTimeout(sessionTimer)
    sessionTimer = null
  }
  const docs = []
  for (const doc of state.docs) {
    if (doc.path) positionCache[pathKey(doc.path)] = docPosition(doc)
    docs.push({
      id: doc.id,
      name: doc.name || null,
      path: doc.path || null,
      dirty: doc.dirty === true,
      preview: doc.preview === true,
      cursor: doc.cursor || { line: 1, column: 1 },
      scrollTop: Math.max(0, Number(doc.scrollTop) || 0),
      anchorLine: Math.max(1, Number(doc.anchorLine) || 1),
    })
  }
  const entries = Object.entries(positionCache)
    .sort((a, b) => (Number(b[1]?.at) || 0) - (Number(a[1]?.at) || 0))
    .slice(0, 50)
  for (const key of Object.keys(positionCache)) delete positionCache[key]
  for (const [key, value] of entries) positionCache[key] = value
  const active = state.docs.find(doc => doc.id === state.activeId)
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify({
      docs,
      activePath: active?.path || null,
      activeId: active?.id || null,
      at: Date.now(),
    }))
    localStorage.setItem(POSITIONS_KEY, JSON.stringify(positionCache))
  } catch {}
}

function scheduleSessionSave() {
  if (!state.host) return
  if (sessionTimer) return
  sessionTimer = setTimeout(() => {
    sessionTimer = null
    saveSessionNow()
  }, 350)
}

function flushDirtyAutosaves() {
  try {
    if (!state.host || typeof navigator === 'undefined' || typeof navigator.sendBeacon !== 'function') return
    for (const doc of state.docs) {
      if (!doc?.id || !doc.dirty || !doc.content) continue
      const body = JSON.stringify({
        action: 'save',
        id: doc.id,
        name: doc.name,
        path: doc.path,
        encoding: doc.encoding,
        bom: doc.bom,
        eol: doc.eol,
        content: doc.content,
      })
      navigator.sendBeacon('/api/ai-notepad/autosave', new Blob([body], { type: 'application/json' }))
    }
  } catch {}
}

if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
  window.addEventListener('beforeunload', () => {
    saveSessionNow()
    flushDirtyAutosaves()
  })
}

export function subscribe(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function getState() {
  return state
}

export function useNotepad() {
  useSyncExternalStore(subscribe, () => state.version, () => state.version)
  return state
}

function emit(patch) {
  Object.assign(state, patch)
  state.version += 1
  for (const fn of listeners) {
    try { fn() } catch (error) { console.error('[ai-notepad] listener failed', error) }
  }
  scheduleSessionSave()
}

export function t(key) {
  return message(key)
}

export function setLang(lang) {
  state.lang = lang === 'zh' ? 'zh' : 'en'
  emit({})
}

export function persistSettings(patch) {
  const next = { ...state.settings, ...patch }
  if (Object.prototype.hasOwnProperty.call(patch, 'fontFamily')) next.fontFamily = normalizeFontFamily(next.fontFamily)
  state.settings = next
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(state.settings)) } catch {}
  emit({})
}

export function resetSettings() {
  state.settings = { ...DEFAULT_SETTINGS }
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(state.settings)) } catch {}
  emit({})
}

export function openSearch() {
  emit({
    searchOpen: true,
    searchFocus: (state.searchFocus || 0) + 1,
    ai: { ...state.ai, open: true },
  })
}

export function closeSearch() {
  emit({ searchOpen: false })
}

export function activeDoc() {
  return state.docs.find(doc => doc.id === state.activeId) || null
}

export function previewKind(doc) {
  const name = String(doc?.name || doc?.path || '').toLowerCase()
  if (/\.(md|markdown|mdx)$/.test(name)) return 'markdown'
  if (/\.(html?|htm)$/.test(name)) return 'html'
  return null
}

const autosaveTimers = new Map()
const AUTOSAVE_DELAY = 1000

function clearAutosave(id) {
  const timer = autosaveTimers.get(id)
  if (timer) {
    clearTimeout(timer)
    autosaveTimers.delete(id)
  }
  if (!id) return
  if (!state.host) return
  api('/autosave', { action: 'drop', id }).catch(() => {})
  setTimeout(() => {
    const current = state.docs.find(item => item.id === id)
    if (!current || !current.dirty) api('/autosave', { action: 'drop', id }).catch(() => {})
  }, AUTOSAVE_DELAY + 300)
}

function scheduleAutosave(doc) {
  if (!doc || !doc.id) return
  const existing = autosaveTimers.get(doc.id)
  if (existing) {
    clearTimeout(existing)
    autosaveTimers.delete(doc.id)
  }
  if (!doc.dirty) {
    clearAutosave(doc.id)
    return
  }
  if (!state.host) return
  const timer = setTimeout(() => {
    autosaveTimers.delete(doc.id)
    const current = state.docs.find(item => item.id === doc.id)
    if (!current || !current.dirty) return
    api('/autosave', {
      action: 'save',
      id: current.id,
      name: current.name,
      path: current.path,
      encoding: current.encoding,
      bom: current.bom,
      eol: current.eol,
      content: current.content,
    }).catch(() => {})
  }, AUTOSAVE_DELAY)
  autosaveTimers.set(doc.id, timer)
}

function replaceDoc(id, patch) {
  const index = state.docs.findIndex(doc => doc.id === id)
  if (index === -1) return null
  const previous = state.docs[index]
  const next = typeof patch === 'function' ? patch(previous) : { ...previous, ...patch }
  const docs = state.docs.slice()
  docs[index] = next
  if (next.content !== previous.content) {
    if (next.dirty) scheduleAutosave(next)
    else clearAutosave(next.id)
  }
  return { docs, doc: next }
}

export function setState(patch) {
  emit(patch)
}

export function toast(text, kind = 'info', ms = 3200) {
  if (state.toastTimer) clearTimeout(state.toastTimer)
  const value = { id: Date.now(), text, kind }
  state.toast = value
  state.toastTimer = setTimeout(() => {
    if (state.toast && state.toast.id === value.id) emit({ toast: null, toastTimer: null })
  }, ms)
  emit({})
}

export function ensureInitialDoc() {
  if (state.docs.length > 0) return
  const doc = newDoc()
  emit({ docs: [doc], activeId: doc.id })
}

export function newFile() {
  const doc = newDoc()
  emit({ docs: [...state.docs, doc], activeId: doc.id, review: null })
  return doc
}

export function activateDoc(id) {
  if (!state.docs.some(doc => doc.id === id)) return
  emit({ activeId: id, review: null })
}

export function setDocState(id, cmState) {
  const updated = replaceDoc(id, { cmState })
  if (updated) emit({ docs: updated.docs })
}

export function updateDocContent(id, content, cmState, selection, cursor) {
  const updated = replaceDoc(id, doc => {
    if (doc.content === content && doc.cmState === cmState && !selection) return doc
    return {
      ...doc,
      content,
      cmState: cmState || doc.cmState,
      dirty: content !== doc.savedContent,
      selection: selection || doc.selection,
      cursor: cursor || doc.cursor,
      conflict: content === doc.savedContent ? false : doc.conflict,
    }
  })
  if (selection) state.selectionReadyId = null
  if (updated && updated.doc !== state.docs.find(doc => doc.id === id)) emit({ docs: updated.docs })
}

export function setSelection(id, selection) {
  state.selectionReadyId = null
  const updated = replaceDoc(id, { selection })
  if (updated) emit({ docs: updated.docs })
}

export function markSelectionReady(id = state.activeId) {
  const doc = state.docs.find(item => item.id === id)
  if (!doc || !doc.selection?.text) return
  state.selectionReadyId = id
  emit({})
}

export function clearSelectionReady() {
  if (state.selectionReadyId === null) return
  state.selectionReadyId = null
  emit({})
}

export function setDocScroll(id, scrollTop) {
  const doc = state.docs.find(item => item.id === id)
  if (!doc) return
  const value = Math.max(0, Math.round(Number(scrollTop) || 0))
  if (doc.scrollTop === value) return
  doc.scrollTop = value
  scheduleSessionSave()
}

export function setDocAnchor(id, anchorLine) {
  const doc = state.docs.find(item => item.id === id)
  if (!doc) return
  const line = Math.max(1, Math.round(Number(anchorLine) || 1))
  if (doc.anchorLine === line) return
  doc.anchorLine = line
  scheduleSessionSave()
}

const HTML_BLOCK_TAGS = new Set([
  'address', 'article', 'aside', 'blockquote', 'br', 'dd', 'div', 'dl', 'dt',
  'figcaption', 'figure', 'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'header', 'hr', 'li', 'main', 'nav', 'ol', 'p', 'pre', 'section', 'table',
  'tbody', 'td', 'tfoot', 'th', 'thead', 'tr', 'ul',
])

function decodeEntityAt(source, index) {
  const match = source.slice(index, index + 16).match(/^&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]+);/i)
  if (!match) return null
  const body = match[1]
  let char = ''
  if (body[0] === '#') {
    const code = body[1] && body[1].toLowerCase() === 'x'
      ? Number.parseInt(body.slice(2), 16)
      : Number.parseInt(body.slice(1), 10)
    if (Number.isFinite(code)) {
      try { char = String.fromCodePoint(code) } catch {}
    }
  } else {
    char = ({ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' })[body.toLowerCase()] || ''
  }
  return char ? { char, length: match[0].length } : null
}

function buildIndexedPreviewText(source, kind) {
  const chars = []
  const starts = []
  const ends = []
  const append = (value, from, to) => {
    if (!value) return
    if (/\s/.test(value)) {
      if (chars.length === 0) return
      if (chars[chars.length - 1] === ' ') {
        ends[ends.length - 1] = to
        return
      }
      chars.push(' ')
      starts.push(from)
      ends.push(to)
      return
    }
    chars.push(value)
    starts.push(from)
    ends.push(to)
  }
  const appendTwice = (value, from, to) => {
    for (const char of value) append(char, from, to)
  }
  let i = 0
  if (kind === 'html') {
    const lower = source.toLowerCase()
    while (i < source.length) {
      if (source.startsWith('<!--', i)) {
        const end = source.indexOf('-->', i + 4)
        i = end < 0 ? source.length : end + 3
        continue
      }
      if (source[i] === '<') {
        const end = source.indexOf('>', i + 1)
        if (end < 0) break
        let tag = source.slice(i + 1, end).trim()
        tag = tag.replace(/^\/?/, '').split(/\s/)[0].toLowerCase()
        if (tag === 'script' || tag === 'style') {
          const close = lower.indexOf(`</${tag}>`, end + 1)
          i = close < 0 ? source.length : close
          continue
        }
        if (HTML_BLOCK_TAGS.has(tag)) append(' ', i, i + 1)
        i = end + 1
        continue
      }
      if (source[i] === '&') {
        const entity = decodeEntityAt(source, i)
        if (entity) {
          appendTwice(entity.char, i, i + entity.length)
          i += entity.length
          continue
        }
      }
      append(source[i], i, i + 1)
      i += 1
    }
  } else {
    let lineStart = true
    while (i < source.length) {
      const char = source[i]
      if (char === '\n' || char === '\r') {
        append(' ', i, i + 1)
        i += 1
        lineStart = true
        continue
      }
      if (lineStart) {
        if (source.startsWith('```', i)) {
          const eol = source.indexOf('\n', i)
          i = eol < 0 ? source.length : eol + 1
          lineStart = true
          continue
        }
        const lineEnd = source.indexOf('\n', i)
        const lineText = source.slice(i, lineEnd < 0 ? source.length : lineEnd)
        if (/^\s*(?:[-*_]\s*){3,}$/.test(lineText) ||
            /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(lineText)) {
          i = lineEnd < 0 ? source.length : lineEnd + 1
          lineStart = true
          continue
        }
        const ordered = source.slice(i).match(/^\d+[.)]\s+/)
        if (ordered) {
          i += ordered[0].length
          lineStart = false
          continue
        }
        if ('#>+-*'.includes(char)) {
          let j = i
          while (source[j] === char) j += 1
          if (source[j] === ' ') {
            i = j + 1
            lineStart = false
            continue
          }
        }
        lineStart = false
      }
      if (source.startsWith('[ ] ', i) || source.startsWith('[x] ', i) || source.startsWith('[X] ', i)) {
        i += 4
        continue
      }
      if (char === '|') {
        i += 1
        continue
      }
      if ('*_`~'.includes(char)) {
        i += 1
        continue
      }
      if (char === '!' && source[i + 1] === '[') {
        let close = source.indexOf(']', i + 2)
        if (close >= 0 && source[close + 1] === '(') {
          let depth = 1
          let end = close + 2
          while (end < source.length && depth > 0) {
            if (source[end] === '(') depth += 1
            else if (source[end] === ')') depth -= 1
            end += 1
          }
          i = end
          continue
        }
        i += 1
        continue
      }
      if (char === '[' || char === ']') {
        if (char === ']' && source[i + 1] === '(') {
          let depth = 1
          let j = i + 2
          while (j < source.length && depth > 0) {
            if (source[j] === '(') depth += 1
            else if (source[j] === ')') depth -= 1
            j += 1
          }
          i = j
          continue
        }
        i += 1
        continue
      }
      append(char, i, i + 1)
      i += 1
    }
  }
  return { text: chars.join(''), starts, ends }
}

function mappedFromIndexed(indexed, from, to, offset = 0) {
  const start = indexed.starts[from]
  const end = indexed.ends[to - 1]
  if (!Number.isInteger(start) || !Number.isInteger(end)) return null
  return { from: start + offset, to: end + offset }
}

function findCompactIndexedRange(indexed, needle, offset = 0) {
  const compactNeedle = needle.replace(/[^\p{L}\p{N}_]+/gu, '')
  if (compactNeedle.length < 2) return null
  const chars = []
  const starts = []
  const ends = []
  for (let index = 0; index < indexed.text.length; index += 1) {
    if (!/[\p{L}\p{N}_]/u.test(indexed.text[index])) continue
    chars.push(indexed.text[index])
    starts.push(indexed.starts[index])
    ends.push(indexed.ends[index])
  }
  const at = chars.join('').indexOf(compactNeedle)
  if (at === -1) return null
  return mappedFromIndexed({ starts, ends }, at, at + compactNeedle.length, offset)
}

function findTokenIndexedRange(indexed, needle, offset = 0) {
  const tokens = needle.match(/[\p{L}\p{N}_]+/gu) || []
  if (tokens.length === 0) return null
  const first = tokens[0]
  const last = tokens[tokens.length - 1]
  let search = 0
  let best = null
  let bestScore = -Infinity
  while (search < indexed.text.length) {
    const startAt = indexed.text.indexOf(first, search)
    if (startAt < 0) break
    const endAt = indexed.text.indexOf(last, startAt + first.length)
    if (endAt >= 0) {
      const span = endAt + last.length - startAt
      const candidate = indexed.text.slice(startAt, endAt + last.length)
      const tokenHits = tokens.filter(token => candidate.includes(token)).length
      const score = tokenHits * 1000 - Math.abs(span - needle.length)
      if (span <= needle.length * 5 + 200 && score > bestScore) {
        bestScore = score
        best = { from: startAt, to: endAt + last.length }
      }
    }
    search = startAt + Math.max(1, first.length)
  }
  if (!best) return null
  return mappedFromIndexed(indexed, best.from, best.to, offset)
}

function findIndexedRange(source, needle, kind, offset = 0) {
  const indexed = buildIndexedPreviewText(source, kind)
  let at = indexed.text.indexOf(needle)
  if (at !== -1) {
    const direct = mappedFromIndexed(indexed, at, at + needle.length, offset)
    if (direct) return direct
  }
  const compact = findCompactIndexedRange(indexed, needle, offset)
  if (compact) return compact
  return findTokenIndexedRange(indexed, needle, offset)
}

function findLargePreviewRange(source, needle, kind) {
  const tokens = needle.match(/[\p{L}\p{N}_]+/gu) || []
  if (tokens.length === 0) return null
  const first = tokens[0]
  const last = tokens[tokens.length - 1]
  const maxSpan = 600_000
  let from = 0
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const start = source.indexOf(first, from)
    if (start < 0) break
    const lastAt = source.indexOf(last, start + first.length)
    if (lastAt >= 0 && lastAt - start <= maxSpan) {
      const sliceStart = Math.max(0, start - 200)
      const sliceEnd = Math.min(source.length, lastAt + last.length + 200)
      const slice = source.slice(sliceStart, sliceEnd)
      const mapped = findIndexedRange(slice, needle, kind)
      if (mapped) return { from: mapped.from + sliceStart, to: mapped.to + sliceStart }
    }
    from = start + Math.max(1, first.length)
  }
  return null
}

export function findPreviewRange(content, text, kind) {
  const source = String(content || '')
  const raw = String(text || '').trim()
  if (!raw) return null
  const exact = source.indexOf(raw)
  if (exact !== -1) return { from: exact, to: exact + raw.length }
  const needle = raw.replace(/\s+/g, ' ').trim()
  if (!needle) return null
  const mapped = source.length > 1_000_000
    ? findLargePreviewRange(source, needle, kind === 'html' ? 'html' : 'markdown')
    : findIndexedRange(source, needle, kind === 'html' ? 'html' : 'markdown')
  if (!mapped) return null
  if (kind === 'html') return expandHtmlRange(source, mapped.from, mapped.to)
  return expandMarkdownRange(source, mapped.from, mapped.to)
}

function expandMarkdownRange(source, from, to) {
  let start = from
  let end = to
  const isMarker = char => char === '*' || char === '_' || char === '~'
  for (;;) {
    let moved = false
    while (start > 0 && isMarker(source[start - 1])) {
      start -= 1
      moved = true
    }
    if (start > 0 && source[start - 1] === '[') {
      start -= 1
      if (start > 0 && source[start - 1] === '!') start -= 1
      moved = true
    }
    if (!moved) break
  }
  for (;;) {
    let moved = false
    while (end < source.length && isMarker(source[end])) {
      end += 1
      moved = true
    }
    if (source[end] === ']' && source[end + 1] === '(') {
      let depth = 1
      let index = end + 2
      while (index < source.length && depth > 0) {
        if (source[index] === '(') depth += 1
        else if (source[index] === ')') depth -= 1
        index += 1
      }
      end = index
      moved = true
    }
    if (!moved) break
  }
  return { from: start, to: end }
}

const HTML_VOID_TAGS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta',
  'param', 'source', 'track', 'wbr',
])

function expandHtmlRange(source, from, to) {
  const opened = []
  const slice = source.slice(from, to)
  const tagPattern = /<\s*(\/?)\s*([a-z][a-z0-9:-]*)\b([^>]*)>/gi
  let match
  while ((match = tagPattern.exec(slice))) {
    const closing = match[1] === '/'
    const tag = match[2].toLowerCase()
    if (HTML_VOID_TAGS.has(tag) || /\/\s*$/.test(match[3])) continue
    if (closing) {
      const index = opened.lastIndexOf(tag)
      if (index !== -1) opened.splice(index, 1)
    } else {
      opened.push(tag)
    }
  }
  let end = to
  for (let index = opened.length - 1; index >= 0; index -= 1) {
    const tag = opened[index]
    const close = new RegExp(`<\\s*/\\s*${tag}\\s*>`, 'i').exec(source.slice(end))
    if (!close) continue
    end += close.index + close[0].length
  }
  return { from, to: end }
}

function searchableProjection(source, kind) {
  if (kind === 'markdown' || kind === 'html') return buildIndexedPreviewText(source, kind)
  return { text: source, starts: null, ends: null }
}

function sourceAt(projection, index) {
  if (!projection.starts) return index
  return projection.starts[index]
}

function searchResult(source, projection, start, end, score) {
  const from = sourceAt(projection, start)
  const mappedEnd = sourceAt(projection, end - 1)
  const to = mappedEnd === null || mappedEnd === undefined ? end : mappedEnd + (projection.ends ? (projection.ends[end - 1] - mappedEnd) : 1)
  if (!Number.isInteger(from) || !Number.isInteger(to)) return null
  const matchText = projection.text.slice(start, end)
  const snippetStart = Math.max(0, start - 42)
  const snippetEnd = Math.min(projection.text.length, end + 72)
  const line = source.slice(0, from).split('\n').length
  return {
    from,
    to,
    line,
    score,
    matchText,
    snippet: projection.text.slice(snippetStart, snippetEnd).replace(/\s+/g, ' ').trim(),
  }
}

function searchLevenshtein(a, b, limit = 4) {
  if (a === b) return 0
  const left = Array.from(a)
  const right = Array.from(b)
  if (Math.abs(left.length - right.length) > limit) return limit + 1
  let previous = Array.from({ length: right.length + 1 }, (_, index) => index)
  for (let i = 1; i <= left.length; i += 1) {
    const row = [i]
    let minimum = i
    for (let j = 1; j <= right.length; j += 1) {
      const cost = left[i - 1] === right[j - 1] ? 0 : 1
      const value = Math.min(previous[j] + 1, row[j - 1] + 1, previous[j - 1] + cost)
      row.push(value)
      if (value < minimum) minimum = value
    }
    if (minimum > limit) return limit + 1
    previous = row
  }
  return previous[right.length]
}

function isSearchSubsequence(query, value) {
  if (!query || query.length > value.length) return false
  let at = 0
  for (const char of value) {
    if (char === query[at]) at += 1
    if (at === query.length) return true
  }
  return false
}

function fuzzyTokenScore(query, token) {
  if (!query || !token) return 0
  if (query === token) return 100
  if (query.length >= 3 && token.startsWith(query) && token.length <= query.length + 8) return 86
  // Moderate typo tolerance: one edit, and not unrelated short words.
  const distance = searchLevenshtein(query, token, 1)
  if (Math.abs(query.length - token.length) <= 1 && distance <= 1) return 80 - distance * 10
  // Allow one typo inside a longer CJK/English token, with a same-length window.
  if (query.length >= 3 && token.length > query.length + 1) {
    let bestDistance = Infinity
    for (let start = 0; start + query.length <= token.length; start += 1) {
      const value = searchLevenshtein(query, token.slice(start, start + query.length), 1)
      if (value < bestDistance) bestDistance = value
    }
    if (bestDistance <= 1) return 76
  }
  return 0
}

function searchTokens(text) {
  const tokens = []
  const pattern = /[\p{L}\p{N}_]+/gu
  let match
  while ((match = pattern.exec(text))) {
    tokens.push({
      value: match[0].toLowerCase(),
      start: match.index,
      end: match.index + match[0].length,
    })
  }
  return tokens
}

export function searchDocument(content, query, kind = 'text', limit = 60, mode = 'fuzzy') {
  const source = String(content || '')
  const raw = String(query || '').trim()
  if (!raw || source.length === 0) return []
  const projection = searchableProjection(source, kind)
  const haystack = projection.text
  const normalizedQuery = raw.replace(/\s+/g, ' ').trim().toLowerCase()
  if (!normalizedQuery) return []

  const results = []
  const seen = new Set()
  const push = (start, end, score) => {
    const result = searchResult(source, projection, start, end, score)
    if (!result) return
    const key = result.from + ':' + result.to
    if (seen.has(key)) return
    seen.add(key)
    results.push(result)
  }

  const lowerHaystack = haystack.toLowerCase()
  let exactAt = lowerHaystack.indexOf(normalizedQuery)
  while (exactAt !== -1 && results.length < limit) {
    push(exactAt, exactAt + normalizedQuery.length, 100)
    exactAt = lowerHaystack.indexOf(normalizedQuery, exactAt + Math.max(1, normalizedQuery.length))
  }

  if (mode !== 'exact' && results.length < limit) {
    const queryTokens = searchTokens(raw)
    const textTokens = searchTokens(haystack)
    if (queryTokens.length === 1) {
      const token = queryTokens[0].value
      for (const target of textTokens) {
        if (results.length >= limit) break
        const score = fuzzyTokenScore(token, target.value)
        if (score >= 75) push(target.start, target.end, score)
      }
    } else if (queryTokens.length > 1) {
      for (let index = 0; index < textTokens.length && results.length < limit; index += 1) {
        let tokenIndex = index
        let score = 0
        let matched = true
        for (const queryToken of queryTokens) {
          let found = false
          for (let lookahead = 0; lookahead < 2 && tokenIndex + lookahead < textTokens.length; lookahead += 1) {
            const candidate = textTokens[tokenIndex + lookahead]
            const value = fuzzyTokenScore(queryToken.value, candidate.value)
            if (value >= 75) {
              score += value
              tokenIndex += lookahead + 1
              found = true
              break
            }
          }
          if (!found) { matched = false; break }
          if (results.length >= limit) break
        }
        if (matched) push(textTokens[index].start, textTokens[tokenIndex - 1].end, Math.round(score / queryTokens.length))
      }
    }
  }

  return results
    .sort((a, b) => b.score - a.score || a.from - b.from)
    .slice(0, limit)
}

function findTextRange(content, text, kind) {
  const source = String(content || '')
  const needle = String(text || '').trim()
  if (!needle) return null
  const exact = source.indexOf(needle)
  if (exact !== -1) return { from: exact, to: exact + needle.length }
  return findPreviewRange(source, needle, kind)
}

export function setPreviewSelection(text, coords = null) {
  const doc = activeDoc()
  if (!doc) return
  const value = String(text || '').trim()
  if (!value) {
    setSelection(doc.id, { from: 0, to: 0, text: '', coords: null, source: 'preview' })
    return
  }
  const range = findTextRange(doc.content, value, previewKind(doc))
  setSelection(doc.id, {
    from: range ? range.from : -1,
    to: range ? range.to : -1,
    text: value,
    coords: coords || null,
    source: 'preview',
    unmapped: !range,
  })
  if (!range) toast(t('previewSelectionUnmapped'), 'warn', 4200)
}

export function updateCursor(id, cursor) {
  const updated = replaceDoc(id, { cursor })
  if (updated) emit({ docs: updated.docs })
}

export function setPreview(id, preview) {
  const updated = replaceDoc(id, doc => {
    const patch = { preview }
    if (!preview && doc.selection?.source === 'preview') {
      patch.selection = { from: 0, to: 0, text: '', coords: null }
    }
    return { ...doc, ...patch }
  })
  if (updated) emit({ docs: updated.docs })
}

export function closeDoc(id) {
  const doc = state.docs.find(item => item.id === id)
  if (!doc) return
  if (doc.dirty && !window.confirm(`“${doc.name}” 有未保存的修改，确定关闭吗？`)) return
  clearAutosave(id)
  const rest = state.docs.filter(item => item.id !== id)
  if (rest.length === 0) {
    const fresh = newDoc()
    emit({ docs: [fresh], activeId: fresh.id, review: null })
    return
  }
  const index = state.docs.findIndex(item => item.id === id)
  const nextActive = state.activeId === id ? rest[Math.max(0, index - 1)].id : state.activeId
  emit({ docs: rest, activeId: nextActive, review: null })
}

function rememberRecent(filePath) {
  const list = [filePath, ...state.recent.filter(item => item.toLowerCase() !== filePath.toLowerCase())].slice(0, 12)
  state.recent = list
  try { localStorage.setItem(RECENT_KEY, JSON.stringify(list)) } catch {}
}

export function samePath(a, b) {
  if (!a || !b) return false
  return String(a).replace(/\//g, '\\').toLowerCase() === String(b).replace(/\//g, '\\').toLowerCase()
}

function readSession() {
  try {
    const parsed = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null')
    if (!parsed || !Array.isArray(parsed.docs)) return null
    return parsed
  } catch {
    return null
  }
}

function sessionAutosaveFor(item) {
  if (item?.id) {
    const byId = state.autosaves.find(entry => entry.id === item.id)
    if (byId) return byId
  }
  if (item?.path) {
    return state.autosaves.find(entry => entry.path && samePath(entry.path, item.path)) || null
  }
  return null
}

function consumeSessionAutosave(entry) {
  if (!entry) return
  state.autosaves = state.autosaves.filter(item => item.id !== entry.id)
  api('/autosave', { action: 'drop', id: entry.id }).catch(() => {})
}

async function readSessionAutosave(entry) {
  const result = await api('/autosave', { action: 'read', id: entry.id })
  return typeof result.content === 'string' ? result.content : ''
}

async function applySessionAutosave(doc, entry) {
  const content = await readSessionAutosave(entry)
  if (content === '') {
    consumeSessionAutosave(entry)
    return doc
  }
  const updated = replaceDoc(doc.id, {
    content,
    cmState: null,
    dirty: content !== doc.savedContent,
    encoding: entry.encoding || doc.encoding,
    bom: entry.bom === true,
    eol: entry.eol === '\r\n' ? '\r\n' : doc.eol,
  })
  if (updated) emit({ docs: updated.docs })
  consumeSessionAutosave(entry)
  return updated?.doc || doc
}

function applyRestoredPosition(doc, item) {
  if (item?.cursor && Number.isFinite(Number(item.cursor.line))) {
    doc.cursor = {
      line: Math.max(1, Number(item.cursor.line)),
      column: Math.max(1, Number(item.cursor.column) || 1),
    }
  }
  doc.scrollTop = Math.max(0, Number(item?.scrollTop) || 0)
  doc.anchorLine = Math.max(1, Number(item?.anchorLine) || 1)
}

async function restoreAutosaveAsTab(entry) {
  if (entry.path) {
    const opened = await openPath(entry.path, { restore: true })
    if (opened) {
      await applySessionAutosave(opened, entry)
      return opened
    }
  }
  const content = await readSessionAutosave(entry)
  if (content === '') {
    consumeSessionAutosave(entry)
    return null
  }
  const doc = newDoc(entry.name || undefined)
  Object.assign(doc, {
    content,
    savedContent: '',
    dirty: true,
    encoding: entry.encoding || doc.encoding,
    bom: entry.bom === true,
    eol: entry.eol === '\r\n' ? '\r\n' : doc.eol,
    size: content.length,
    preview: false,
  })
  state.docs = state.docs.concat(doc)
  emit({ docs: state.docs })
  consumeSessionAutosave(entry)
  return doc
}

export async function restoreSession() {
  const saved = readSession()
  const savedDocs = saved && Array.isArray(saved.docs) ? saved.docs : []
  const blankOnly = savedDocs.length > 0 && state.docs.length === 1 &&
    !state.docs[0].path && !state.docs[0].dirty && !state.docs[0].content
  if (blankOnly) {
    state.docs = []
    state.activeId = null
  }
  const restoredById = new Map()
  for (const item of savedDocs) {
    const entry = sessionAutosaveFor(item)
    if (!item.path) {
      if (!entry) {
        const doc = newDoc(item.name || undefined)
        doc.preview = false
        applyRestoredPosition(doc, item)
        state.docs = state.docs.concat(doc)
        restoredById.set(item.id, doc)
        emit({ docs: state.docs })
        continue
      }
      try {
        const content = await readSessionAutosave(entry)
        const doc = newDoc(item.name || entry.name)
        Object.assign(doc, {
          content,
          savedContent: '',
          dirty: content !== '',
          encoding: entry.encoding || doc.encoding,
          bom: entry.bom === true,
          eol: entry.eol === '\r\n' ? '\r\n' : doc.eol,
          size: content.length,
          preview: false,
        })
        applyRestoredPosition(doc, item)
        state.docs = state.docs.concat(doc)
        restoredById.set(item.id, doc)
        consumeSessionAutosave(entry)
        emit({ docs: state.docs })
      } catch {}
      continue
    }
    if (state.docs.some(doc => doc.path && samePath(doc.path, item.path))) continue
    const doc = await openPath(item.path, { restore: true })
    if (!doc) continue
    if (entry) {
      try { await applySessionAutosave(doc, entry) } catch {}
    }
    doc.preview = item.preview === true && !!previewKind(doc)
    applyRestoredPosition(doc, item)
    restoredById.set(item.id, doc)
  }

  // Every surviving autosave is an open tab. Restore the newest entry per path
  // and deduplicate against tabs restored from the saved session, so recovery
  // never waits for a user decision and never opens duplicate tabs for one file.
  const orphanEntries = [...state.autosaves].sort((a, b) => (Number(b.updatedAt) || 0) - (Number(a.updatedAt) || 0))
  const handledPaths = new Set()
  for (const entry of orphanEntries) {
    if (!state.autosaves.some(item => item.id === entry.id)) continue
    if (entry.path) {
      const key = String(entry.path).replace(/\//g, '\\').toLowerCase()
      if (handledPaths.has(key)) {
        consumeSessionAutosave(entry)
        continue
      }
      handledPaths.add(key)
      const existing = state.docs.find(doc => doc.path && samePath(doc.path, entry.path))
      if (existing) {
        try { await applySessionAutosave(existing, entry) } catch {}
        continue
      }
    }
    try { await restoreAutosaveAsTab(entry) } catch {}
  }

  if (state.docs.length === 0) ensureInitialDoc()
  const active = (saved?.activeId && restoredById.get(saved.activeId)) ||
    (saved?.activePath && state.docs.find(doc => doc.path && samePath(doc.path, saved.activePath))) ||
    state.docs.find(doc => doc.path) ||
    state.docs[0]
  state.autosaveOpen = false
  emit({ activeId: active ? active.id : state.activeId, review: null, autosaveOpen: false })
  return state.docs
}

export async function openPath(filePath, options = {}) {
  if (!filePath) return
  const existing = state.docs.find(doc => doc.path && samePath(doc.path, filePath))
  if (existing) {
    if (!existing.dirty && options.forceReload) {
      await reloadDoc(existing.id)
    } else {
      emit({ activeId: existing.id, review: null })
      if (existing.dirty) toast('该文件已打开且包含未保存修改；请先保存或关闭标签。', 'warn')
    }
    return existing
  }
  try {
    const result = await api('/read', { path: filePath })
    const doc = newDoc(result.name)
    Object.assign(doc, {
      path: result.path,
      name: result.name,
      content: result.content,
      savedContent: result.content,
      encoding: result.encoding,
      bom: result.bom,
      eol: result.eol,
      hash: result.hash,
      size: result.size,
      large: result.large === true,
      preview: !!previewKind({ name: result.name, path: result.path }),
      mtimeMs: result.mtimeMs,
      readOnly: result.readOnly,
      dirty: false,
    })
    const remembered = positionCache[pathKey(result.path)]
    if (remembered) {
      doc.cursor = remembered.cursor || doc.cursor
      doc.scrollTop = Math.max(0, Number(remembered.scrollTop) || 0)
      doc.anchorLine = Math.max(1, Number(remembered.anchorLine) || 1)
    }
    rememberRecent(result.path)
    emit({ docs: [...state.docs, doc], activeId: doc.id, review: null })
    if (result.large) toast(t('largeFile'), 'warn', 6500)
    return doc
  } catch (error) {
    toast(error.message || t('binary'), 'error', 6000)
    return null
  }
}

export async function openPaths(paths) {
  if (!Array.isArray(paths)) return
  for (const item of paths) await openPath(item)
}

export async function pickOpen() {
  try {
    const result = await api('/pick-open', {})
    if (result.canceled) return
    await openPaths(result.paths)
  } catch (error) {
    toast(error.message || '打开文件失败', 'error')
  }
}

export async function saveDoc(id = state.activeId, { saveAs = false } = {}) {
  const doc = state.docs.find(item => item.id === id)
  if (!doc) return false
  if (doc.readOnly && !saveAs) {
    toast('该文件为只读，请使用另存为。', 'warn')
    return false
  }
  try {
    let targetPath = doc.path
    if (!targetPath || saveAs) {
      const picked = await api('/pick-save', { suggestedName: doc.name || 'untitled.txt' })
      if (picked.canceled || !picked.path) return false
      targetPath = picked.path
    }
    const result = await api('/write', {
      path: targetPath,
      content: doc.content,
      encoding: doc.encoding,
      bom: doc.bom,
      eol: doc.eol,
      baseHash: doc.hash,
      create: !doc.path || saveAs,
      overwrite: saveAs,
    })
    const updated = replaceDoc(id, {
      path: result.path,
      name: result.name,
      hash: result.hash,
      size: result.size,
      mtimeMs: result.mtimeMs,
      dirty: false,
      savedContent: doc.content,
      readOnly: false,
      conflict: false,
    })
    rememberRecent(result.path)
    if (updated) emit({ docs: updated.docs })
    clearAutosave(id)
    toast(t('saved'), 'success', 1600)
    return true
  } catch (error) {
    if (error.code === 'conflict') {
      const updated = replaceDoc(id, { conflict: true, dirty: true })
      if (updated) emit({ docs: updated.docs })
      toast(t('conflict'), 'warn', 6000)
    } else {
      toast(error.message || '保存失败', 'error', 5000)
    }
    return false
  }
}

export async function reloadDoc(id, { force = false } = {}) {
  const doc = state.docs.find(item => item.id === id)
  if (!doc || !doc.path) return
  if (doc.dirty && !force && !window.confirm('重新加载会丢弃未保存的修改，继续吗？')) return
  try {
    const result = await api('/read', { path: doc.path })
    const updated = replaceDoc(id, {
      content: result.content,
      savedContent: result.content,
      cmState: null,
      dirty: false,
      encoding: result.encoding,
      bom: result.bom,
      eol: result.eol,
      hash: result.hash,
      size: result.size,
      large: result.large === true,
      mtimeMs: result.mtimeMs,
      readOnly: result.readOnly,
      conflict: false,
      name: result.name,
      path: result.path,
    })
    if (updated) emit({ docs: updated.docs })
    toast('已重新加载', 'success', 1500)
    if (result.large) toast(t('largeFile'), 'warn', 6500)
  } catch (error) {
    toast(error.message || '重新加载失败', 'error')
  }
}

export async function overwriteDoc(id) {
  const doc = state.docs.find(item => item.id === id)
  if (!doc || !doc.path) return
  try {
    const result = await api('/write', {
      path: doc.path,
      content: doc.content,
      encoding: doc.encoding,
      bom: doc.bom,
      eol: doc.eol,
      baseHash: null,
      create: false,
      overwrite: true,
    })
    const updated = replaceDoc(id, {
      hash: result.hash,
      size: result.size,
      mtimeMs: result.mtimeMs,
      dirty: false,
      savedContent: doc.content,
      conflict: false,
    })
    if (updated) emit({ docs: updated.docs })
    toast(t('saved'), 'success', 1500)
  } catch (error) {
    toast(error.message || '保存失败', 'error')
  }
}

export function setActiveSelection(selection) {
  if (!state.activeId) return
  setSelection(state.activeId, selection)
}

export function openAI() {
  state.ai.open = true
  emit({})
}

export function closeAI() {
  state.ai.open = false
  emit({})
}

export function setAIInstruction(value) {
  state.ai.instruction = value
  if (String(value || '').trim() !== '') state.ai.action = 'custom'
  emit({})
}

export function setAIAction(action) {
  state.ai.action = action
  if (action !== 'custom') state.ai.instruction = ''
  emit({})
}

export function setMenu(menu) {
  emit({ menu })
}

export function setContextMenu(menu) {
  emit({ contextMenu: menu })
}

export function setSettingsOpen(open) {
  emit({ settingsOpen: open })
}

export function setAboutOpen(open) {
  emit({ aboutOpen: open })
}

export function setAssociationOpen(open) {
  emit({ associationOpen: open })
}

export function setHostStatus(host) {
  emit({ host })
}

export function setModel(model) {
  emit({ model })
}

export function setFonts(fonts) {
  emit({ fonts })
}

export function setAssociation(association) {
  emit({ association })
}

export function setAssociationBusy(busy) {
  emit({ associationBusy: busy })
}

export function setBusy(busy) {
  emit({ busy })
}

export function setReview(review) {
  emit({ review, reviewOpen: true })
}

export function clearReview() {
  emit({ review: null, reviewOpen: false })
}

const MAX_HISTORY_ENTRIES = 40
const MAX_HISTORY_BYTES = 64 * 1024 * 1024

function pushHistory(change) {
  for (const item of state.history) {
    if (item.docId !== change.docId || item.reverted) continue
    if (change.scope === 'document' || item.scope === 'document') {
      item.conflicted = true
    } else if (change.from < item.to && change.to > item.from) {
      item.conflicted = true
    }
  }
  state.history.push(change)
  while (state.history.length > MAX_HISTORY_ENTRIES) state.history.shift()
  let bytes = state.history.reduce((total, item) => total
    + String(item.beforeContent || '').length
    + String(item.afterContent || '').length, 0)
  while (bytes > MAX_HISTORY_BYTES && state.history.length > 1) {
    const removed = state.history.shift()
    bytes -= String(removed.beforeContent || '').length + String(removed.afterContent || '').length
  }
}

export function openReview() {
  if (state.review) emit({ reviewOpen: true })
}

export function closeReview() {
  emit({ reviewOpen: false })
}

export function openHistory() {
  emit({ historyOpen: true, reviewOpen: false })
}

export function closeHistory() {
  emit({ historyOpen: false })
}

export function openHistoryReview(id) {
  const record = state.history.find(item => item.id === id)
  if (!record) return
  emit({ review: record, reviewOpen: true, historyOpen: false })
}

function normalizeSelectionOutput(selected, output) {
  let text = String(output || '')
  if (!/^\s{0,3}#{1,6}\s+/.test(selected)) text = text.replace(/^\s{0,3}#{1,6}\s+/, '')
  if (!/^\s{0,3}[-*+]\s+/.test(selected)) text = text.replace(/^\s{0,3}[-*+]\s+/, '')
  if (!/^\s{0,3}>\s+/.test(selected)) text = text.replace(/^\s{0,3}>\s+/, '')
  return text
}

export async function runAI(action, options = {}) {
  const doc = activeDoc()
  if (!doc) return
  const scope = options.scope === 'document'
    ? 'document'
    : (options.scope === 'append' ? 'append' : 'selection')
  const isDocument = scope === 'document'
  const isAppend = scope === 'append'
  const selection = doc.selection || { from: 0, to: 0, text: '' }
  if (scope === 'selection' && (!selection.text || selection.from === selection.to)) {
    toast(t('noSelection'), 'warn')
    return
  }
  if (scope === 'selection' && selection.from < 0) {
    toast(t('previewSelectionUnmapped'), 'warn', 4200)
    return
  }
  const instruction = options.instruction !== undefined ? options.instruction : state.ai.instruction
  const effectiveAction = action === 'custom' || String(instruction || '').trim() !== '' ? 'custom' : action
  if (effectiveAction === 'custom' && !String(instruction || '').trim()) {
    toast('请填写自定义修改要求。', 'warn')
    return
  }
  if (state.ai.loading) return
  const controller = new AbortController()
  const request = {
    action: effectiveAction,
    instruction,
    scope,
    docId: doc.id,
    from: isDocument ? 0 : (isAppend ? doc.content.length : selection.from),
    to: isDocument || isAppend ? doc.content.length : selection.to,
    before: isDocument ? doc.content : (isAppend ? '' : selection.text),
    documentText: doc.content,
    selectedText: isDocument || isAppend ? doc.content : selection.text,
    beforeContext: isDocument || isAppend ? '' : doc.content.slice(0, selection.from),
    afterContext: isDocument || isAppend ? '' : doc.content.slice(selection.to),
  }
  state.ai.loading = true
  state.ai.error = null
  state.ai.controller = controller
  state.ai.request = request
  state.ai.instruction = ''
  if (state.ai.action === 'custom') state.ai.action = 'polish'
  emit({})
  try {
    const result = await api('/ai', {
      action: effectiveAction,
      instruction: request.instruction,
      scope,
      documentText: request.documentText,
      selectedText: request.selectedText,
      before: request.beforeContext,
      after: request.afterContext,
    }, { signal: controller.signal })
    const after = scope === 'selection'
      ? normalizeSelectionOutput(request.before, result.text)
      : isAppend
        ? (request.documentText.trim() ? '\n\n---\n\n' : '') + result.text
        : result.text
    const change = {
      kind: 'single',
      autoApplied: true,
      id: 'h' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      at: Date.now(),
      docId: doc.id,
      from: request.from,
      to: request.to,
      before: request.before,
      after,
      beforeContent: request.documentText,
      afterContent: request.documentText.slice(0, request.from) + after + request.documentText.slice(request.to),
      action: effectiveAction,
      scope,
      request,
      baseContent: request.documentText,
      model: result.model,
      stats: lineDiff(request.before, after).stats,
    }
    if (!applySingleChange(change)) {
      state.ai.loading = false
      state.ai.controller = null
      emit({})
      return
    }
    state.ai.loading = false
    state.ai.controller = null
    state.ai.open = true
    pushHistory(change)
    state.review = change
    state.reviewOpen = false
    state.historyOpen = false
    emit({})
    toast(t('aiApplied'), 'success', 2800)
  } catch (error) {
    state.ai.loading = false
    state.ai.controller = null
    if (error.name === 'AbortError') {
      state.ai.error = null
      emit({})
      return
    }
    state.ai.error = error.message || t('aiError')
    toast(error.message || t('aiError'), 'error', 6000)
    emit({})
  }
}

export function cancelAI() {
  if (state.ai.controller) {
    state.ai.controller.abort()
    state.ai.controller = null
  }
  state.ai.loading = false
  emit({})
}

export function regenerate() {
  const request = state.ai.request
  if (!request) return
  state.review = null
  emit({})
  runAI(request.action, {
    scope: request.scope,
    instruction: request.instruction,
  })
}

function applySingleChange(change) {
  const doc = state.docs.find(item => item.id === change.docId)
  if (!doc) return false
  if (
    (change.baseContent !== undefined && doc.content !== change.baseContent) ||
    doc.content.slice(change.from, change.to) !== change.before
  ) {
    toast(t('selectionChanged'), 'warn', 5000)
    return false
  }
  if (state.editorBridge && state.editorBridge.docId === change.docId) {
    state.editorBridge.dispatchChange({ from: change.from, to: change.to, insert: change.after })
  } else {
    const content = change.afterContent !== undefined
      ? change.afterContent
      : doc.content.slice(0, change.from) + change.after + doc.content.slice(change.to)
    const updated = replaceDoc(change.docId, { content, cmState: null, dirty: content !== doc.savedContent })
    if (updated) emit({ docs: updated.docs })
  }
  return true
}

function contextScore(content, change, at) {
  const request = change.request || {}
  const beforeContext = typeof request.beforeContext === 'string' ? request.beforeContext : ''
  const afterContext = typeof request.afterContext === 'string' ? request.afterContext : ''
  const afterLength = String(change.after || '').length
  let score = 0
  if (beforeContext) {
    const tail = beforeContext.slice(-80)
    if (tail && content.slice(Math.max(0, at - tail.length), at) === tail) score += tail.length
  }
  if (afterContext) {
    const head = afterContext.slice(0, 80)
    if (head && content.slice(at + afterLength, at + afterLength + head.length) === head) score += head.length
  }
  return score - Math.min(1000, Math.abs(at - change.from)) / 1000
}

function locateChangeRange(content, change) {
  if (change.reverted || change.conflicted) return null
  if (change.scope === 'document' || change.kind !== 'single') {
    return content === change.afterContent ? { from: 0, to: content.length } : null
  }
  const after = String(change.after || '')
  if (after === '') return null
  let index = 0
  let best = null
  let bestScore = -Infinity
  while (index < content.length) {
    const at = content.indexOf(after, index)
    if (at === -1) break
    const score = contextScore(content, change, at)
    if (score > bestScore) {
      bestScore = score
      best = at
    }
    index = at + Math.max(1, after.length)
  }
  if (best === null) return null
  return { from: best, to: best + after.length }
}

export function revertHistory(id) {
  const change = state.history.find(item => item.id === id)
  if (!change) return
  if (change.reverted) {
    toast(t('alreadyReverted'), 'info', 2000)
    return
  }
  if (change.conflicted) {
    toast(t('independentRevertBlocked'), 'warn', 5000)
    return
  }
  const doc = state.docs.find(item => item.id === change.docId)
  if (!doc) return
  const range = locateChangeRange(doc.content, change)
  if (!range) {
    toast(t('independentRevertBlocked'), 'warn', 5200)
    return
  }
  const content = doc.content.slice(0, range.from) + String(change.before || '') + doc.content.slice(range.to)
  if (state.editorBridge && state.editorBridge.docId === doc.id) {
    state.editorBridge.dispatchChange({ from: range.from, to: range.to, insert: String(change.before || '') })
  } else {
    const updated = replaceDoc(doc.id, { content, cmState: null, dirty: content !== doc.savedContent })
    if (updated) emit({ docs: updated.docs })
  }
  change.reverted = true
  change.revertedAt = Date.now()
  state.review = null
  state.reviewOpen = false
  state.historyOpen = false
  state.ai.open = true
  emit({})
  toast(t('reverted'), 'success', 2000)
}

export function revertLastChange() {
  const change = state.review
  if (!change) return
  if (change.id && state.history.some(item => item.id === change.id)) {
    revertHistory(change.id)
    return
  }
  if (change.kind !== 'single') return
  const doc = state.docs.find(item => item.id === change.docId)
  if (!doc) return
  const from = change.from
  const to = change.from + String(change.after || '').length
  if (doc.content.slice(from, to) !== change.after) {
    toast(t('revertBlocked'), 'warn', 5000)
    return
  }
  if (state.editorBridge && state.editorBridge.docId === change.docId) {
    state.editorBridge.dispatchChange({ from, to, insert: change.before })
  } else {
    const content = doc.content.slice(0, from) + change.before + doc.content.slice(to)
    const updated = replaceDoc(change.docId, { content, cmState: null, dirty: content !== doc.savedContent })
    if (updated) emit({ docs: updated.docs })
  }
  state.review = null
  state.reviewOpen = false
  state.ai.open = true
  emit({})
  toast(t('reverted'), 'success', 1800)
}

export function applyReplacement(docId, from, to, insert) {
  const doc = state.docs.find(item => item.id === docId)
  if (!doc) return false
  const review = state.review
  if (review?.kind === 'single' && (
    doc.content !== review.baseContent ||
    doc.content.slice(from, to) !== review.before
  )) {
    toast(t('selectionChanged'), 'warn', 5000)
    return false
  }
  if (state.editorBridge && state.editorBridge.docId === docId) {
    state.editorBridge.dispatchChange({ from, to, insert })
  } else {
    const content = doc.content.slice(0, from) + insert + doc.content.slice(to)
    const updated = replaceDoc(docId, { content, cmState: null, dirty: content !== doc.savedContent })
    if (updated) emit({ docs: updated.docs })
  }
  emit({ review: null })
  return true
}

export function acceptReview() {
  const review = state.review
  if (review?.kind === 'single') {
    applyReplacement(review.docId, review.from, review.to, review.after)
  }
}

export function registerEditorBridge(bridge) {
  state.editorBridge = bridge
}

export function setInboxRev(rev) {
  state.inboxRev = rev
  try { localStorage.setItem(REV_KEY, String(rev)) } catch {}
}

export function setPreviewHtml(html) {
  state.previewHtml = html
  emit({})
}

export function wordCount(text) {
  const cjk = (text.match(/[\u3400-\u9fff\uf900-\ufaff]/g) || []).length
  const latin = (text.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || []).length
  return cjk + latin
}

export function openSettings() {
  emit({ settingsOpen: true, menu: null, contextMenu: null })
}

export function openAssociations() {
  emit({ associationOpen: true, menu: null, contextMenu: null })
}

export function openAbout() {
  emit({ aboutOpen: true, menu: null, contextMenu: null })
}

export async function copySelection() {
  const doc = activeDoc()
  const text = doc?.selection?.text
  if (!text) {
    toast(t('toastNothing'), 'warn', 1500)
    return
  }
  try {
    await navigator.clipboard.writeText(text)
    toast(t('toastCopied'), 'success', 1400)
  } catch {
    toast('无法访问剪贴板', 'error')
  }
}

export function bindEditorBridge(bridge) {
  state.editorBridge = bridge
}

export function clearEditorBridge() {
  state.editorBridge = null
}

export async function api(suffix, body, options = {}) {
  const response = await fetch('/api/ai-notepad' + suffix, {
    method: body === undefined ? 'GET' : 'POST',
    credentials: 'same-origin',
    headers: body === undefined ? undefined : { 'content-type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: options.signal,
  })
  let data = null
  try { data = await response.json() } catch {}
  if (!response.ok || !data || data.ok === false) {
    const error = new Error((data && data.error && data.error.message) || ('HTTP ' + response.status))
    error.code = data && data.error && data.error.code
    error.status = response.status
    throw error
  }
  return data
}

export async function refreshAssociation(extensions) {
  try {
    const result = await api('/associations', {
      action: 'status',
      extensions: extensions ? parseExtensions(extensions) : undefined,
    })
    setAssociation(result)
    return result
  } catch (error) {
    toast(error.message, 'error')
    return null
  }
}

export function parseExtensions(text) {
  if (Array.isArray(text)) return text
  const values = String(text || '')
    .split(/[\s,;，；]+/)
    .map(item => item.trim().replace(/^\*?\./, '').toLowerCase())
    .filter(Boolean)
  return values
}

export async function installAssociations(extensions) {
  setAssociationBusy(true)
  try {
    const result = await api('/associations', { action: 'install', extensions })
    setAssociation(result)
    toast('文件关联已注册到当前 Windows 用户。', 'success', 4000)
    return result
  } catch (error) {
    toast(error.message, 'error', 6000)
    return null
  } finally {
    setAssociationBusy(false)
  }
}

export async function removeAssociations() {
  setAssociationBusy(true)
  try {
    const result = await api('/associations', { action: 'uninstall' })
    setAssociation(null)
    toast(result.note || '已移除文件关联。', 'info', 8000)
    return result
  } catch (error) {
    toast(error.message, 'error', 6000)
    return null
  } finally {
    setAssociationBusy(false)
  }
}

export async function restoreAssociations() {
  setAssociationBusy(true)
  try {
    const result = await api('/associations', { action: 'restore' })
    setAssociation(null)
    toast(result.note || '已移除文件关联。', 'info', 8000)
    return result
  } catch (error) {
    toast(error.message, 'error', 6000)
    return null
  } finally {
    setAssociationBusy(false)
  }
}

export async function openDefaultApps() {
  try {
    await api('/associations', { action: 'default-apps' })
  } catch (error) {
    toast(error.message, 'error')
  }
}

let inboxTimer = null
export function startInboxPolling(getLayout) {
  if (inboxTimer) return
  let stopped = false
  const poll = async () => {
    if (stopped || state.inboxBusy) return
    state.inboxBusy = true
    try {
      const result = await api('/inbox?since=' + encodeURIComponent(state.inboxRev))
      if (Array.isArray(result.files) && result.files.length > 0) {
        const cursor = Number.isFinite(Number(result.cursor)) ? Number(result.cursor) : Date.now()
        const paths = result.files.map(item => item.path).filter(Boolean)
        if (paths.length > 0) {
          await openPaths(paths)
          const layout = typeof getLayout === 'function' ? getLayout() : getLayout
          if (layout && typeof layout.selectPanel === 'function') {
            try { layout.selectPanel('ai-notepad') } catch {}
          }
        }
        setInboxRev(cursor)
      } else if (Number.isFinite(Number(result.cursor)) && Number(result.cursor) > 0) {
        setInboxRev(Number(result.cursor))
      }
    } catch {
      // The Host may still be starting; the next tick retries.
    } finally {
      state.inboxBusy = false
    }
  }
  poll()
  inboxTimer = setInterval(poll, 1600)
  return () => {
    stopped = true
    if (inboxTimer) clearInterval(inboxTimer)
    inboxTimer = null
  }
}

export async function loadHostStatus() {
  try {
    const result = await api('/status')
    setHostStatus(result)
    setAssociation(result.associations)
    setModel(result.model)
    return result
  } catch {
    return null
  }
}

export async function loadAutosaves() {
  try {
    const result = await api('/autosave', { action: 'list' })
    state.autosaves = (Array.isArray(result.entries) ? result.entries : []).filter(item => Number(item.size) > 0)
    state.autosaveOpen = false
    emit({})
  } catch {
    return []
  }
  return state.autosaves
}

export function closeAutosave() {
  state.autosaveOpen = false
  emit({})
}

export async function restoreAutosave(id) {
  const entry = state.autosaves.find(item => item.id === id)
  if (!entry) return
  state.autosaveBusy = true
  emit({})
  try {
    const result = await api('/autosave', { action: 'read', id })
    const doc = newDoc(entry.name)
    const recovered = {
      ...doc,
      path: null,
      name: entry.name || doc.name,
      content: result.content || '',
      savedContent: '',
      dirty: true,
      encoding: entry.encoding || 'utf-8',
      bom: entry.bom === true,
      eol: entry.eol === '\r\n' ? '\r\n' : '\n',
      size: (result.content || '').length,
      preview: false,
      selection: { from: 0, to: 0, text: '', coords: null },
      cursor: { line: 1, column: 1 },
    }
    state.docs = state.docs.concat(recovered)
    state.activeId = recovered.id
    state.history = state.history.filter(item => item.docId !== recovered.id)
    state.autosaves = state.autosaves.filter(item => item.id !== id)
    state.autosaveOpen = state.autosaves.length > 0
    scheduleAutosave(recovered)
    emit({})
    api('/autosave', { action: 'drop', id }).catch(() => {})
    toast(t('autosaveRestored'), 'success', 2600)
  } catch (error) {
    toast(error.message || t('autosaveRestoreFailed'), 'error', 5000)
  } finally {
    state.autosaveBusy = false
    emit({})
  }
}

export async function discardAutosave(id) {
  state.autosaveBusy = true
  emit({})
  try {
    await api('/autosave', { action: 'drop', id })
    state.autosaves = state.autosaves.filter(item => item.id !== id)
    state.autosaveOpen = state.autosaves.length > 0
    emit({})
  } catch (error) {
    toast(error.message || t('autosaveDiscardFailed'), 'error', 4000)
  } finally {
    state.autosaveBusy = false
    emit({})
  }
}

export async function discardAllAutosaves() {
  if (state.autosaves.length === 0) return
  state.autosaveBusy = true
  emit({})
  try {
    await Promise.all(state.autosaves.map(item => api('/autosave', { action: 'drop', id: item.id }).catch(() => {})))
    state.autosaves = []
    state.autosaveOpen = false
    emit({})
  } finally {
    state.autosaveBusy = false
    emit({})
  }
}

export async function loadFonts(force = false) {
  if (state.fonts && state.fonts.length > 0 && !force) return state.fonts
  try {
    const result = await api('/fonts', {})
    setFonts(result.fonts || [])
    return result.fonts || []
  } catch {
    setFonts([])
    return []
  }
}
