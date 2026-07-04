# 项目工作流

## 1. 核心原则

- `docs/` 是唯一网站源码和 GitHub Pages 发布目录。
- Git 用来记录代码历史，不再维护 `workspace/` 和 `repo/` 两套代码。
- `project-docs/devlog/` 记录每天的开发决策。
- `archive/` 只追加归档，不删除。
- `verification/` 只放本地验证输出，默认不提交。

## 2. 每次任务开始

1. 阅读根目录 `AGENTS.md`。
2. 查看 `project-docs/current.md`。
3. 运行：

```powershell
git status --short --branch
```

如果在 Codex/沙箱环境中出现 `dubious ownership`，使用临时参数检查：

```powershell
git -c safe.directory=E:/WorkSpace/CJerryR_Page status --short --branch
```

不要为了工具方便擅自修改用户全局 Git 配置。

4. 明确本次任务要改的文件和验证方式。

## 3. 文件放置规则

| 类型 | 放置位置 |
| --- | --- |
| 正式网页源码 | `docs/` |
| 实验页面 | `docs/<experiment-name>/` |
| 当前任务状态 | `project-docs/current.md` |
| 每日开发记录 | `project-docs/devlog/YYYY-MM-DD.md` |
| 设计体系说明 | `project-docs/design-manual.md` |
| 内容填充清单 | `project-docs/content-checklist.md` |
| 外部参考材料 | `materials/references/` |
| 收到的新材料 | `materials/inbox/` |
| 发给外部或 AI 的材料 | `materials/outbox/` |
| 历史版本/迁移前文件 | `archive/YYYY-MM-DD-*/` |
| 截图、Chrome profile、临时日志 | `verification/` |

## 4. 修改和归档规则

- 不删除用户文件；需要清理时移动到 `archive/`。
- 不覆盖已有文件；目标存在时先停止并说明。
- 结构性迁移前写清楚旧路径和新路径。
- `materials/` 和 `archive/` 只保存在本地，默认不提交到 GitHub。
- `archive/` 中的文件不做二次清理。
- 没有用户明确授权，不执行 `git push`。

## 4.1 隐私发布规则

GitHub Pages 只展示公开网站，不是个人资料库。能被陌生人看到也没关系的内容，才允许进入 GitHub。

默认不上传：

- 原始资料、参考源码、聊天材料、网页 Claude 中转文件。
- 历史压缩包、旧版本、截图原件、迁移前备份。
- 身份证、手机号、家庭住址、微信二维码、学号、成绩单原件、简历 PDF 原件。
- 未公开项目材料、私密行程、家庭信息、任何账号密钥。

默认可以上传：

- `docs/` 中确定要公开展示的网站文件。
- 根目录 `README.md`、`AGENTS.md`、`.gitignore`。
- `project-docs/workflow.md`、`project-docs/content-checklist.md` 等不含隐私的流程文档。

## 5. Git 工作流

- `main` 保存稳定版本。
- 大任务使用 `feature/<task-name>` 分支。
- 提交前检查：

```powershell
git status --short
git diff --stat
```

- 推荐提交信息格式：

```text
type: short summary
```

常用类型：

- `chore`：整理、配置、迁移
- `feat`：新增功能或页面
- `fix`：修复问题
- `docs`：文档
- `style`：视觉样式调整

## 6. 预览和验证

静态预览：

```powershell
cd docs
python -m http.server 8000
```

访问：

```text
http://127.0.0.1:8000/
http://127.0.0.1:8000/huashu-design/
```

视觉改动至少检查：

- 桌面首屏。
- 移动端首屏。
- 顶部导航。
- 全屏菜单。
- 按钮文字是否溢出。
- 卡片/面板是否重叠。

脚本改动至少检查：

- 浏览器控制台无明显错误。
- 交互可触发。
- `prefers-reduced-motion` 下内容仍可读。

## 7. GitHub Pages 计划

未来 GitHub Pages 使用 `/docs` 作为发布源。仓库推送到 GitHub 后，在 Pages 设置中选择：

- Branch: `main`
- Folder: `/docs`

这样不需要构建工具，也不需要 GitHub Actions。
