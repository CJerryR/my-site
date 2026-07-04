# CJerryR_Page

陈家锐个人网站项目。当前仓库采用单一源码仓库结构，`docs/` 是网站源码和 GitHub Pages 发布目录。

## Quick Start

```powershell
cd docs
python -m http.server 8000
```

打开：

```text
http://127.0.0.1:8000/
```

实验页：

```text
http://127.0.0.1:8000/huashu-design/
```

## Structure

- `docs/`：正式网站源码，未来 GitHub Pages 从这里发布。
- `docs/huashu-design/`：个人站增强实验页。
- `project-docs/`：工作流、内容清单、设计手册、开发记录。
- `materials/`：外部素材、参考源码、收件箱/发件箱。
- `archive/`：历史版本和迁移前文件，只归档不删除。
- `verification/`：本地截图和验证输出，不进入 Git。

## Workflow

开始任何任务前先读：

- [AGENTS.md](AGENTS.md)
- [project-docs/workflow.md](project-docs/workflow.md)
- [project-docs/current.md](project-docs/current.md)

核心原则：Git 管版本历史，开发决策写入 devlog，历史材料进入 archive，不删除用户文件。
