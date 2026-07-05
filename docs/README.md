# 陈家锐个人站 · 本地部署方案

> 设计体系「Volt Telemetry」：荧光黄 `#D2FF00` × 近黑墨绿 × 米白，明暗双主题（场上/场下），
> 全站 1728 流体缩放，Three.js 发光赛道。纯静态站点，无需构建步骤。

---

## 一、目录结构

```
site/
├── index.html          首页（亮色 hero · ON/OFF 双联 · 3D 赛道 · 项目名人堂 · jiarui.exe 终端）
├── on-track.html       场上 · 学业（GPA 巨字 · 学年战绩 · 期末倒计时）
├── off-track.html      场下 · 生活（衬线亮色主题 · 四个爱好板块）
├── calendar.html       赛历（赛历面板 + 内嵌 3D 赛道 · 历年战绩折叠）
├── README.md           本文件
└── assets/
    ├── css/main.css    全站设计系统（双主题 / 流体缩放 / 全部组件）
    └── js/
        ├── main.js     菜单 · 入场编排 · 倒计时 · 禁缩放 · 终端 · 折叠
        └── track3d.js  Three.js 赛道「NK-26」（Bloom 辉光 / 视差 / 自动降级）
```

## 二、快速启动（三选一）

ES Module 与 importmap **不能用 `file://` 双击打开**，必须经 HTTP 服务访问：

```bash
# 方式 A：Python（任何装了 Python 的电脑都行）
cd site
python3 -m http.server 8000        # Windows: python -m http.server 8000
# 浏览器打开 http://localhost:8000

# 方式 B：Node
npx serve site                      # 或 npx http-server site -p 8000

# 方式 C：VS Code
# 安装 Live Server 插件 → 右键 index.html → Open with Live Server
```

## 三、联网依赖与离线化

站点本身零依赖，但运行时从 CDN 拉取三类资源：

| 资源 | 来源 | 作用 | 缺失时的表现 |
|---|---|---|---|
| Google Fonts | fonts.googleapis.com | Anton / Archivo / Instrument Serif / Caveat / JetBrains Mono / 思源黑宋 | 回退系统字体，排版气质打折但可用 |
| three.js 0.160 | cdn.jsdelivr.net | 3D 发光赛道 | 自动回退为内嵌 SVG 发光赛道（含巡航光点动画） |
| Lenis 1.1 | cdn.jsdelivr.net | 平滑滚动 | 自动回退原生滚动 |

**国内网络优化**（直接替换 4 个 HTML 头部里的域名即可）：

```
fonts.googleapis.com  →  fonts.loli.net
fonts.gstatic.com     →  gstatic.loli.net
cdn.jsdelivr.net      →  fastly.jsdelivr.net   （或 npmmirror：registry.npmmirror.com）
```

**完全离线**：

```bash
mkdir -p assets/vendor
curl -Lo assets/vendor/lenis.min.js  https://cdn.jsdelivr.net/npm/lenis@1.1.14/dist/lenis.min.js
curl -Lo assets/vendor/three.module.js https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js
# 再把 examples/jsm/postprocessing 与 shaders 目录按相同路径下载到 vendor/，
# 并把 HTML 中 importmap 与 <script src> 指向 assets/vendor/。
# 字体可用 google-webfonts-helper 下载 woff2 后自托管。
```

## 四、内容自定义索引（改哪儿）

| 想改什么 | 位置 |
|---|---|
| 姓名 / 顶栏 Logo / 页脚大名 | 各 HTML 内 `class="logo"` 与 `class="foot-name"` |
| 期末倒计时目标时间 | `on-track.html` 中 `data-deadline="2026-06-24T09:00:00+08:00"` |
| 考程表（科目/日期/时间） | `calendar.html` 中 `.sched-row`，给最重要一行加 `class="sched-row hl"` |
| 历年战绩 | `calendar.html` 中 `.yr-block`，默认展开加 `openy` |
| 项目名人堂卡片 | `index.html` 中 `.card`（SVG 图标可换成你的截图 `<img>`） |
| 爱好四板块 | `off-track.html` 中四个 `.hob` |
| GPA / 统计数字 | `on-track.html` `.giant-stats` 与 `.gs-grid` |
| 社交链接 / 邮箱 | 全部 `href="#"` 与 `mailto:`（菜单、社交区、页脚共三处） |
| 终端彩蛋文案 | `assets/js/main.js` 中 `FILES` 对象 |
| 主题色 | `assets/css/main.css` 顶部 `:root` 变量（改 `--volt` 一键换主色） |
| 3D 赛道形状 | `assets/js/track3d.js` 顶部 `PTS` 控制点数组（XZ 坐标） |
| 页脚公开说明 | 各页页脚 `PUBLIC PROFILE DRAFT` |

## 五、关于"禁止滚轮缩放 + 适配窗口宽度"

- `main.js` 拦截 `Ctrl/⌘ + 滚轮` 与触控板捏合（`gesturestart/gesturechange`），阻止页面缩放；
- 布局采用 `html{font-size:clamp(9px, 100vw/108, 17.8px)}` 的 1728 流体体系：
  全站尺寸以 rem 编写（设计稿 px ÷ 16），**窗口多宽，版面就等比铺多宽**，900px 以下切换移动布局；
- 浏览器菜单里的全局缩放（⌘+/-）属系统能力无法、也不应被网页禁用，但因布局全程流体，缩放后亦不会破版。

## 六、上线部署（可选）

```bash
# GitHub Pages：仓库根目录放入 site 内全部文件 → Settings → Pages → main 分支
# Vercel / Netlify：拖入 site 文件夹即可，无需任何构建配置
```

Nginx 片段：

```nginx
server {
    listen 80;
    server_name site.local;
    root /var/www/chenjiarui-site;
    index index.html;
    location ~* \.(css|js|woff2)$ { expires 30d; }
}
```

## 七、降级与无障碍

- WebGL 不可用 → 自动显示 SVG 发光赛道；JS 关闭 → SVG 仍可见，内容完整可读；
- `prefers-reduced-motion` → 关闭入场/签名/巡航动画，3D 渲染数帧后停帧；
- 菜单含 `aria-expanded / aria-modal`，Esc 可关闭，焦点样式为荧光描边。
