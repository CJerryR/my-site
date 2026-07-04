# 2026-07-05 迁移清单

本次迁移原则：只移动和归档，不删除用户文件。

| 旧位置 | 新位置 |
| --- | --- |
| `workspace/site/*` | `docs/*` |
| `workspace/site/huashu-design/` | `docs/huashu-design/` |
| `workspace/site/huashu-design/content-checklist.md` | `project-docs/content-checklist.md` |
| `workspace/部署方案.md` | `project-docs/deployment.md` |
| `manual.md` | `project-docs/design-manual.md` |
| `2026-07-05-personal-site-dev-log.md` | `project-docs/devlog/2026-07-05.md` |
| `_inbox/` | `materials/inbox/` |
| `_outbox/` | `materials/outbox/` |
| `source/` | `materials/references/source/` |
| `_archive/` | `archive/2026-07-05-pre-migration/legacy-archive/` |
| 根目录旧 `index.html` | `archive/2026-07-05-pre-migration/root-index.html` |
| 旧 `CLAUDE.md` | `archive/2026-07-05-pre-migration/CLAUDE.md` |
| 旧 `repo/` | `archive/2026-07-05-pre-migration/repo/` |
| 旧 `workspace/` 空目录 | `archive/2026-07-05-pre-migration/workspace-empty/` |
| 迁移前 `AGENTS.md` 备份 | `archive/2026-07-05-pre-migration/AGENTS.before-migration.md` |

## 保留在根目录

- `AGENTS.md`
- `README.md`
- `.gitignore`
- `.git/`
- `docs/`
- `project-docs/`
- `materials/`
- `archive/`
- `verification/`

## 未纳入 Git 的本地输出

- `verification/`
- Chrome profile
- 临时日志
