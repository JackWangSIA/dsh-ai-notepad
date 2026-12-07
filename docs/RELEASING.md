# 版本发布清单

每次修改版本号，必须同时更新 GitHub 介绍和插件内的“关于”，不能只改代码。

## 1. 版本与变更记录

- [ ] 更新 `package.json` 的 `version`
- [ ] 同步 `lib/index.js` 中所有硬编码的 `version: 'x.y.z'`
- [ ] 在 `CHANGELOG.md` 增加当前版本段落
- [ ] 运行 `pnpm run check:release`，确认版本号一致

## 2. GitHub 介绍

- [ ] 更新 `README.md`：中文优先，功能与当前版本一致
- [ ] 更新 `README.en.md`：英文说明同步
- [ ] 保留顶部语言切换：`[中文](README.md) | [English](README.en.md)`
- [ ] 更新 `market/awesome-entry.yml` 的中文/英文描述
- [ ] 更新 GitHub 仓库 About 简介、Topics 和 Release Notes
- [ ] 确认 GitHub 默认 README 为中文，英文通过点击切换

## 3. 插件“关于”

- [ ] 更新 `src/store.js` 中：
  - `aboutUpdateCurrent`
  - `aboutUpdatePrev`
  - `featureDocumentDesc`
  - `featurePreviewDesc`
  - 需要时更新 `aboutIntro`、快捷键
- [ ] 确认“关于”显示的是构建版本，而不是旧版本
- [ ] 检查中文和英文两份文案

## 4. 构建与验证

- [ ] `pnpm run build`
- [ ] `pnpm test`
- [ ] `pnpm run check:release`
- [ ] 本地安装并打开“关于”检查
- [ ] 检查 README 在 GitHub 上的中文默认显示

## 5. 发布

- [ ] 用户确认后再推送 GitHub
- [ ] 创建与 `package.json` 同版本的 tag
- [ ] 确认 Release workflow 成功
- [ ] 如发布 npm，确认 `NPM_TOKEN` 和包版本

## 同步原则

GitHub 介绍、README、Release Notes、市场描述和插件“关于”必须描述同一个版本。任何一项没有更新，就不算完成版本发布。
