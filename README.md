简体中文 | [English](./README.en.md)

# MindIE SD 官方网站与工程技术博客

本仓库是 **MindIE SD**（Mind Inference Engine Stable Diffusion）的独立官方展示网站与 Markdown 工程技术博客仓库，与核心 Python / AscendC 代码主仓（[`Ascend/MindIE-SD`](https://gitcode.com/Ascend/MindIE-SD)）彻底解耦。

- **在线官网**：https://sirius2alpha.github.io/mindie-sd-site/
- **工程技术博客**：https://sirius2alpha.github.io/mindie-sd-site/#/blog
- **RSS 订阅源**：https://sirius2alpha.github.io/mindie-sd-site/rss.xml
- **API 文档（Read the Docs / Sphinx）**：https://mindie-sd.readthedocs.io/

---

## 1. 仓库目录结构

```text
.
├── .github/
│   ├── workflows/deploy.yml       # PR 自动校验门禁 + 合并 main 自动部署 GitHub Pages
│   └── PULL_REQUEST_TEMPLATE.md   # 发版更新 / 博客投稿 PR 检查清单
├── AGENTS.md                      # AI Agent 入口引导
├── SKILL.md                       # AI Agent 网站维护与发版 SOP 技能（含 .agents/ 镜像）
├── scripts/
│   ├── check_content.mjs          # 博客 frontmatter、slug、断链与资源体积自动校验
│   └── generate_feeds.mjs         # 构建后自动生成 dist/rss.xml 与 dist/sitemap.xml
├── public/
│   ├── assets/                    # 架构图与轻量对比动图（建议单图 ≤ 2 MB）
│   ├── 404.html                   # GitHub Pages 路由兜底跳转
│   └── .nojekyll                  # 关闭 GitHub Jekyll 过滤
└── src/
    ├── content/blog/
    │   ├── _TEMPLATE.md           # 博客投稿标准模板（下划线前缀，构建器自动忽略）
    │   └── *.md                   # 正式发布的 Markdown 博客（Vite 自动扫描注册）
    ├── data/
    │   ├── releaseConfig.ts       # ★ 版本号兜底真源与配套栈版本（左上角徽章实时拉取 PyPI 最新版）
    │   ├── showcaseConfig.ts      # ★ MiniMax-H3 对比视频配置、33B 实测基准与 Ascend/FlashGen 链接
    │   ├── siteData.ts            # 论文/BibTeX、版本动态、启动命令配置
    │   └── models.ts              # 31+ 已适配模型支持矩阵
    ├── utils/usePypiVersion.ts    # 实时拉取 PyPI 最新版本号并自动链接至 pypi.org/project/mindiesd/
    ├── components/                # React 页面与交互组件（含独立姐妹仓推荐卡 FlashGenPromo.tsx）
    └── styles/theme.css           # 全站样式系统（明暗主题与响应式布局）
```

---

## 2. 本地开发与构建校验

需提前安装 **Node.js 20+**。

```bash
npm ci
npm run dev       # 本地热更新开发预览
npm run check     # 仅运行内容与素材校验（frontmatter、slug、断链、文件大小）
npm run build     # 完整流程：内容校验 + TypeScript 检查 + Vite 构建 + 生成 RSS/Sitemap
npm run preview   # 本地预览构建后的静态产物 dist/
```

---

## 3. 如何发布一篇新的技术博客 / 论文解读

发布新博客**不需要修改任何 React 或 TypeScript 代码**；即使本地没有安装 Node.js，也可以直接在 GitHub 网页端上传 Markdown 并提 PR，合并后自动部署上线。

### 操作步骤
1. 复制 [`src/content/blog/_TEMPLATE.md`](src/content/blog/_TEMPLATE.md) 并重命名为 `src/content/blog/<slug>.md`（**去掉开头的下划线 `_`**，使用小写英文短横线命名，如 `wan22-mxfp4-optimization.md`）。
2. 按模板补全顶部 YAML frontmatter 必填字段：
   - `slug`：全局唯一 URL 标识（仅允许 `a-z`、`0-9`、`-`）
   - `title` 与 `titleZh`：英文与中文标题
   - `date`：发布日期，格式必须为 `YYYY-MM-DD`
   - `author`、`authorRole`、`authorInitials`（可选 `sourceDoc`）：作者署名、团队/论文归属与头像缩写
   - `category`：限以下 8 个枚举值：`Release`、`Quantization`、`Sparse Attention`、`Compiler`、`Distributed`、`Agent-Native`、`Case Study`、`Engineering`
   - `summary` 与 `summaryZh`：英文与中文摘要（用于首页/列表卡片及 RSS）
   - `featured`：设为 `true` 会置顶为博客页头图大卡，**全站建议仅保留 1 篇 `featured: true`**
3. **配图与大视频规范**：
   - 普通插图放进 `public/assets/`，正文中使用相对路径 `./assets/<文件名>` 引用（不要写绝对路径 `/assets/`）；
   - **体积红线**：单张 PNG/JPG 建议 `< 2 MB`，GIF 建议 `< 4 MB`，门禁脚本会在 `> 8 MB` 时直接报错拦截；
   - 如需展示高清 `.mp4` 对比视频（`> 4 MB`），请上传至本仓库的 **GitHub Releases** 作为附件并引用外链 URL，避免撑爆 Git 历史。
4. **排版说明**：
   - 使用标准 `##` / `###` 标题（页面会自动生成左侧吸顶目录 Sticky TOC）；
   - 使用带语言标记的代码块（`python`、`bash`、`json`、`cpp`）；
   - 公式请使用清晰可读的 Unicode / 行内代码（如 `Q_max = 7.25`、`O(N²)`），避免裸写 `$$` LaTeX 块。
5. **提交 PR**：向 `main` 分支提 PR，GitHub Actions 会自动运行 `npm run build` 检查格式与断链；审核合并后约 1 分钟内线上页面与 `rss.xml` 自动刷新。

---

## 4. 新版本发布（如 `3.3.0`）如何维护更新网站

每当 [`Ascend/MindIE-SD`](https://gitcode.com/Ascend/MindIE-SD) 发布新版本（对照主仓 `docs/zh/release_note.md`、`docs/zh/features/supported_matrix.md`、`README.md` 与 `examples/`），建议在**同一个 PR** 中按以下 6 步完成官网同步：

1. **统一更新版本号兜底真源**：修改 [`src/data/releaseConfig.ts`](src/data/releaseConfig.ts)（`version`、`shortVersion`、`releaseDate`、配套 `cannVersion` / `torchNpuVersion` / `mindClusterVersion`）并同步 `package.json` 中的 `version`。左上角导航栏、Hero 徽章、页脚与命令注释会通过 `src/utils/usePypiVersion.ts` 实时向 PyPI 拉取最新版本并直链 PyPI 页面；`releaseConfig.ts` 负责离线/首屏兜底与配套栈展示。
2. **更新旗舰对比视频与实测表**：在 [`src/data/showcaseConfig.ts`](src/data/showcaseConfig.ts) 中替换 MiniMax-H3 左右滑动对比视频（`baselineVideoUrl` 与 `optimizedVideoUrl`，本地 `public/assets/*.mp4` 门禁上限 16 MB，可直走 GitHub Pages CDN 以保证 Safari/iOS 正常播放）及 `MINIMAX_H3_BENCHMARKS`。姐妹开源仓推荐卡位于 [`src/components/FlashGenPromo.tsx`](src/components/FlashGenPromo.tsx)。
2. **同步模型与硬件支持矩阵**：更新 [`src/data/models.ts`](src/data/models.ts)，补充新适配的模型、框架与芯片列，把主推的 Top 8 旗舰模型排在最前（默认展示在折叠前）。
3. **更新论文、里程碑、实测基准与启动命令**：在 [`src/data/siteData.ts`](src/data/siteData.ts) 中：
   - 向 `NEWS_TIMELINE` 顶部插入新版本动态；
   - 向 `PAPERS` 补充新中稿/投稿论文与标准 BibTeX；
   - 如有新实测基准或新旗舰模型启动命令，同步更新 `WAN_MULTI_NPU_BENCHMARKS` 与 `buildComposerRecipe()`。
4. **按需更新首页核心指标与架构卡片**：仅当新版本刷新了核心端到端加速比或新增重量级架构特性时，同步更新 `src/components/HomePage.tsx`（4 张核心指标卡）与 `src/components/TechBento.tsx`（架构 Bento 卡片）。
5. **发布版本介绍博客**：新增 `src/content/blog/mindie-sd-3-3-release.md` 并设为 `featured: true`，同时将上一版本发版博客（如 `mindie-sd-3-2-full-stack-ascend.md`）的 `featured` 改为 `false`。
6. **本地构建与视觉核验**：运行 `npm run build` 确认 0 报错，修改了组件时通过 `npm run preview` 核查深色/浅色主题、中英切换及移动端（`390px`）排版，合并到 `main` 即自动上线。

> **AI Agent 一键辅助维护**：本仓库根目录已内置 [`SKILL.md`](SKILL.md) 与 [`AGENTS.md`](AGENTS.md)。发新版本时只需把上游 `release_note.md` 提供给 AI 编程助手并让它按 `SKILL.md` 执行，即可自动完成数据更新、发版博客起草与构建校验。

---

## 5. 自动部署、迁移官方组织与自定义域名

### GitHub Actions 自动化流水线（[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)）
- **Pull Request 阶段**：自动运行 `npm ci && npm run build`（含内容校验、TS 检查、构建与 RSS/Sitemap 生成），建议在仓库 **Settings → Branches** 为 `main` 开启分支保护并强制要求 `build` 检查通过。
- **Push 到 `main`（或手动触发 `workflow_dispatch`）**：自动构建并将 `dist/` 发布到 GitHub Pages。

### 后续迁移至官方组织 / 绑定自定义域名
由于构建全程采用相对路径（`base: './'`）与 Hash 路由（`#/blog/...`），迁移仓库（如迁至 `Ascend/mindie-sd-site` 或 `mindie-sd.github.io`）**无需修改前端业务代码**：
1. 将本仓库 Transfer 或推送至目标 GitHub 组织；
2. 在目标仓库 **Settings → Pages → Build and deployment** 中将 Source 设为 **GitHub Actions**；
3. 将 `src/data/releaseConfig.ts` 中的 `siteUrl` 更新为新域名（确保 `rss.xml` 与 `sitemap.xml` 链接准确）；
4. **自定义域名**（如 `mindiesd.ai`）：新增 `public/CNAME` 写入域名，DNS 配置 `CNAME` 指向 `<org>.github.io`，并在 Pages 设置勾选 **Enforce HTTPS**；
5. **国内访问加速（可选）**：可直接将同一 GitHub 仓库再接入 Cloudflare Pages（构建命令 `npm run build`，输出目录 `dist`）作为并行镜像。

---

## 6. 内容合规与发布红线

- 站内所有模型名称、接口签名、硬件规格、论文引用与加速比数据，必须严格来源于已公开的 `Ascend/MindIE-SD` 仓库文档或公开 arXiv/会议论文。
- 严禁写入未公开发布的内部芯片代号、内部服务器地址/凭据或未经验收的探索性测试数字。
- 保持务实、克制的系统工程表达风格，避免夸大式广告口号。
- 本仓库遵循 **木兰宽松许可证（Mulan PSL v2）**，详见 [`LICENSE.md`](LICENSE.md)。
