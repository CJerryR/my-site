# Current Project State

## Current Task

整理项目文件夹，建立单一 Git 仓库工作流，并为后续个人网站开发固定操作规则。

## Active Source

- 网站源码：`docs/`
- 当前实验页：`docs/huashu-design/`
- 工作流文档：`project-docs/workflow.md`
- AI 操作规则：`AGENTS.md`

## Current Design Direction

`/huashu-design/` 后续应基于原版 `Volt Telemetry` 增强，而不是继续通用商业作品集方向。定位为“学生创作者个人网站”。

## Migration Status

- `workspace/site/` 已迁移到 `docs/`。
- 旧根目录 `index.html` 已归档。
- 旧 `CLAUDE.md` 已归档。
- 旧 `source/` 已迁移到 `materials/references/source/`。
- 旧 `_inbox/`、`_outbox/` 已迁移到 `materials/`。
- 旧 `_archive/` 已迁移到 `archive/2026-07-05-pre-migration/legacy-archive/`。
- 空的无效 `.git/` 已归档到 `archive/2026-07-05-pre-migration/invalid-empty-git-dir/`。
- 新 Git 仓库已初始化，当前分支为 `main`，尚未创建首次提交。

## Git Notes

当前全局 Git 身份中：

- `user.name` = `CJerryR`
- `user.email` 当前像是一个 GitHub URL，不适合作为提交邮箱。

因此本次整理没有自动创建 commit。首次提交前建议先设置本仓库本地身份：

```powershell
git config user.name "CJerryR"
git config user.email "你的邮箱"
```

## Privacy Notes

- `materials/` 和 `archive/` 已加入 `.gitignore`，默认不上传 GitHub。
- GitHub Pages 只发布 `docs/` 中的公开网站内容。
- 个人隐私资料、历史备份、原始截图、参考源码和中转材料留在本地。

## Next Suggested Work

1. 设置正确 Git 邮箱，并提交整理后的 Git 仓库。
2. 重建 `docs/huashu-design/`，让它成为原版增强版。
3. 用 `project-docs/content-checklist.md` 补真实项目、链接和个人素材。

## Verification Notes

迁移后已确认：

- `git status --short --branch` 可运行。
- `docs/index.html` 可本地预览。
- `docs/huashu-design/index.html` 可本地预览。
- `verification/` 不出现在 Git 待提交列表中。
