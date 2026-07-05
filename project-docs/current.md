# Current Project State

## Current Task

实施 `site v0.2.0`：在同一版本流中保留原站，并将 `docs/huashu-design/` 重建为原版 `Volt Telemetry` 的个人化增强实验页。

当前追加修正：替换细线框按钮体系，修复顶部 CJ 标志被 CSS 填充成黑块的问题，并统一顶部简历入口为 `RESUME`。

最新调整：首屏删除 `Next Race` 小卡，把“南开大学计算机科学与技术在读”简介下移；签名动画改为更慢的笔画流动式 reveal。

## Active Source

- 网站源码：`docs/`
- 当前实验页：`docs/huashu-design/`
- 当前版本：`0.2.0`
- 当前分支：`feature/v0.2.0-huashu-design`
- 工作流文档：`project-docs/workflow.md`
- AI 操作规则：`AGENTS.md`

## Current Design Direction

`/huashu-design/` 基于原版 `Volt Telemetry` 增强，而不是继续通用商业作品集方向。定位为“学生创作者个人网站”，强化 Now、Field Notes、Archive Strip、项目车库和终端彩蛋。

## Migration Status

- `workspace/site/` 已迁移到 `docs/`。
- 旧根目录 `index.html` 已归档。
- 旧 `CLAUDE.md` 已归档。
- 旧 `source/` 已迁移到 `materials/references/source/`。
- 旧 `_inbox/`、`_outbox/` 已迁移到 `materials/`。
- 旧 `_archive/` 已迁移到 `archive/2026-07-05-pre-migration/legacy-archive/`。
- 空的无效 `.git/` 已归档到 `archive/2026-07-05-pre-migration/invalid-empty-git-dir/`。
- 新 Git 仓库已初始化，`main` 已有 `v0.1.0` 基线标签。
- 当前开发在 `feature/v0.2.0-huashu-design` 分支，不推送 GitHub，等本地验证完成后再决定是否合并/发布。

## Git Notes

- `v0.1.0`：整理后的稳定基线。
- `v0.2.0`：`huashu-design` 原版增强实验版本，和原站共享同一版本号记录。
- 未经用户明确说“push / 推送 / 同步到 GitHub”，不执行 `git push`。

## Privacy Notes

- `materials/` 和 `archive/` 已加入 `.gitignore`，默认不上传 GitHub。
- GitHub Pages 只发布 `docs/` 中的公开网站内容。
- 个人隐私资料、历史备份、原始截图、参考源码和中转材料留在本地。

## Next Suggested Work

1. 验证 `docs/` 主要页面和 `docs/huashu-design/` 桌面/移动端布局。
2. 本地提交并打 `v0.2.0` 标签，不推送。
3. 用户填写 `materials/inbox/personal-info-template.md` 后，再把标记为公开的信息同步进页面。

## Verification Notes

迁移后已确认：

- `git status --short --branch` 可运行。
- `docs/index.html` 可本地预览。
- `docs/huashu-design/index.html` 可本地预览。
- `verification/` 不出现在 Git 待提交列表中。
- v0.2.0 已通过本地 HTTP 访问检查；最终移动端截图输出在 `verification/v0.2.0-final/`。
