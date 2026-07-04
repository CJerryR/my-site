# AGENTS.md - CJerryR_Page Operating Rules

本文件是本项目给 Codex/AI 助手使用的最高优先级项目规则。后续操作以这里为准；旧的 `CLAUDE.md` 已归档到 `archive/2026-07-05-pre-migration/CLAUDE.md`，不再作为当前流程依据。

## Core Rule

**Git 管代码历史，`project-docs/devlog/` 记录开发决策，`archive/` 只追加归档，不删除用户文件。**

## Current Structure

```text
CJerryR_Page/
├── docs/                         # GitHub Pages 发布目录，也是当前网站源码
│   ├── index.html
│   ├── on-track.html
│   ├── off-track.html
│   ├── calendar.html
│   ├── assets/
│   └── huashu-design/
├── project-docs/                 # 项目管理、设计说明、开发记录
│   ├── workflow.md
│   ├── current.md
│   ├── content-checklist.md
│   ├── design-manual.md
│   ├── deployment.md
│   └── devlog/
├── materials/                    # 外部材料、收件箱、参考源码/截图
│   ├── inbox/
│   ├── outbox/
│   └── references/
├── archive/                      # 归档区，只追加，不删除
└── verification/                 # 本地验证输出，默认不进 Git
```

## Directory Rules

- `docs/` 是唯一网站源码和 GitHub Pages 发布目录。修改网站时优先改这里。
- `docs/huashu-design/` 是当前个人站增强实验页。
- `project-docs/` 存放项目说明、内容清单、开发记录和迁移记录。
- `materials/` 存放外部输入、截图、参考文件、网页 Claude 中转材料。
- `archive/` 存放历史版本和迁移前文件。只能新增或移动进入，禁止删除。
- `verification/` 存放截图、Chrome profile、临时日志等验证输出，默认由 `.gitignore` 忽略。
- 根目录只保留仓库级文件：`README.md`、`AGENTS.md`、`.gitignore`、Git 配置相关文件。

## Safety Rules

- 不删除用户文件。需要“清理”时，改为移动到 `archive/YYYY-MM-DD-*/`。
- 不覆盖未备份文件。目标文件已存在时，先停止并说明冲突。
- 结构性移动前要确认源路径和目标路径都在当前工作区内。
- 未经用户明确说“push / 推送 / 同步到 GitHub”，不要执行 `git push`。
- 不直接编辑 `.git/` 内部文件；使用 `git` 命令管理仓库。
- 如果发现用户或外部工具产生的新改动，先读懂并保留，不要回滚。

## Standard Workflow

1. 开始任务前：
   - 阅读本文件。
   - 查看 `project-docs/current.md`。
   - 运行 `git status --short --branch`。
   - 如果 Git 报 `dubious ownership`，本工具环境使用临时参数：

```powershell
git -c safe.directory=E:/WorkSpace/CJerryR_Page status --short --branch
```
2. 开发时：
   - 网站源码改 `docs/`。
   - 实验页改 `docs/huashu-design/`。
   - 设计/内容决策记入 `project-docs/devlog/YYYY-MM-DD.md`。
   - 当前任务进展更新 `project-docs/current.md`。
3. 验证时：
   - 纯静态页面可直接打开。
   - 推荐用 HTTP 服务预览：

```powershell
cd docs
python -m http.server 8000
```

   - 浏览器访问 `http://127.0.0.1:8000/`。
   - 验证输出放 `verification/`。
4. 完成任务时：
   - 汇总改动。
   - 说明验证结果。
   - 如用户要求提交，再执行 `git add` / `git commit`。

## Git Model

- `main`：稳定可发布版本。
- `feature/<task-name>`：较大任务建议建功能分支。
- 当前 Codex 沙箱用户可能与 Windows 文件所有者不同；使用 `git -c safe.directory=E:/WorkSpace/CJerryR_Page ...` 进行本地检查，不要擅自修改用户全局 Git 配置。
- 首次仓库初始化后，建议提交：

```text
chore: initialize organized personal site repository
```

## Website Notes

- 当前站点是纯静态个人网站，无构建步骤。
- 视觉体系为 `Volt Telemetry`：荧光黄 `#D2FF00`、近黑墨绿、米白、大字排印、赛道隐喻。
- `/huashu-design/` 的方向是“原版增强”，不是通用商业作品集。
- 修改视觉时要检查桌面和移动端首屏、导航、按钮、卡片文字是否溢出或重叠。
- 动效要尊重 `prefers-reduced-motion`。

## Key References

- [project-docs/workflow.md](project-docs/workflow.md)
- [project-docs/current.md](project-docs/current.md)
- [project-docs/content-checklist.md](project-docs/content-checklist.md)
- [project-docs/design-manual.md](project-docs/design-manual.md)
