# Mu Wang 科研主页 · Agent 开发交接

维护一个中英双语、可离线阅读的个人科研主页。Astro 负责生成静态 HTML，Python 在构建前核对论文、结构和密度图，并生成英文 CV。预期部署目标是 `GiantFurosemide/GiantFurosemide.github.io`。

## 接手时先确认版本

1. 先读下方的进度表，再检查工作目录、分支和未提交改动。在 Git 检出中运行 `git status --short --branch` 和 `git log -1 --oneline`。保留用户已有的修改和未跟踪文件。
2. 找到包含 `package.json`（名称 `mu-wang-homepage`）、`src/pages/index.astro` 和 `scripts/sync.py` 的目录。以下路径和命令都相对此目录。工作区中若有 `website/`，优先读 `website/README.md`。
3. 如果仓库中只有旧版 `index.html` 和本文件，先定位已有的 Astro 工作副本。在维护者的 Mac 上可用 `find "$HOME/Documents" -maxdepth 5 -type f -path '*/website/astro.config.mjs'` 查找候选目录，核对项目名称和数据摘要。不要依据占位页重做新版。未找到源码时，说明缺失的工作副本，再向维护者索取。迁移与发布需要明确授权。

## 项目进展

最近核对日期为 **2026-12-28**。下表是当日快照。以当前检出、`src/data/catalog.json` 和实测结果更新判断。

| 范围 | 已完成 | 边界与待验证项 |
|---|---|---|
| 代码位置 | 本地 Astro 工程可构建并直接打开。GitHub 已设立本交接入口 | 新版源码尚未迁入公开仓库。维护文档不代表部署网站 |
| 页面 | Bauhaus 浅色、双语、6 个项目、完整论文列表、经历和联系方式 | Chrome 多视口已测。尚未在实体手机和 Safari 验证 |
| 文献与结构 | 13 篇论文、59 个 PDB、57 个 EMDB。13 个 DOI 均已核对出版社跳转 | 51 组直接配对、8 个仅有 PDB 的晶体结构、6 张仅有 EMDB 的图。按编号分别去重 |
| 公开 CV | 3 页英文 PDF，支持预览和下载。论文页与网站共用数据 | 履历及技能页来自经脱敏的模板，需单独维护 |
| 自动更新 | 本机每小时检查 Scholar，列表变化时全量核对。未变化时约每 24 小时复查数据库 | 已验证增量检查、重放、重复执行和失败保护。需通过日志确认定时任务实际运行 |
| GitHub Pages | 本地已配置工作流，手动发布和可选定时发布分开控制 | 远端构建、部署和定时运行均未验收 |

**下一步先检查最新同步日志与数据摘要。** 准备上线时，先审查旧仓库与新版工程的差异、公开文件清单及 CV 隐私，再按维护者指定的范围迁移。上线后分别验收页面、下载、外链及定时任务。

## 最近一次开发 · 论文区

- 2026-12-28，取消默认只显示四篇的限制。进入 Papers 或点击任一首页统计时展示全部题名，摘要和结构表均收起。排序、语言切换保留手动展开状态。四篇代表作仍有红色侧线。
- 新增按引用数降序排列，数字相同时按日期降序。当天 Scholar 显示 12 个数字，1 个空值。空值排在数值之后，不能推算为零。每小时检查也会单独处理被引数变化，不重置 24 小时数据库检查周期。
- 经 Europe PMC 核对 11 篇 PubMed 原文摘要。另两篇短文没有单列摘要，使用明确标注的双语概述。新论文无摘要时保留来源链接，不得编造。
- 本轮通过 `python3 tests/sync_checks.py`、`./site.sh build` 和本机 HTTP、文件版浏览器测试。已在独立副本验证仅引用数变化时更新网页，CV 与结构数据保持不变。尚未验证远端部署。

## 修改入口与约定

| 要改的内容 | 源文件与约定 |
|---|---|
| 首页、导航、双语文案 | `src/pages/index.astro`、`src/data/profile.json`、`src/data/ui.json`、`public/site.js`。首次打开默认英文。切换语言保留阅读位置和展开状态 |
| 版式与肖像 | `public/styles.css`、`public/mu-wang.jpg`。桌面和手机使用同一张 1:1 肖像。字体和资源本地加载，保留主题与字体许可 |
| 研究项目 | `src/data/projects.json`、`src/components/Research.astro`。每项只有一个状态标签。用稳定的 `paper` ID 关联已发表工作 |
| 论文与结构 | `src/components/Papers.astro`、`src/data/papers.json`、`src/data/structures.json`。默认按卷期年月倒序，可切换引用数倒序。保留共同一作标记。只突出 Wang M，不混同 Wang MW |
| 摘要与引用 | `scripts/publication_info.py` 核对 DOI、PMID 和卷期，解析 Scholar 计数。`src/data/publicationInfo.json` 为自动快照，人工双语概述在 `src/data/letterSummaries.json` |
| 采集与核验 | `scripts/sync.py` 调度，`scripts/catalog.py` 匹配与配对，`scripts/records.py` 查询数据库。人工核准的题名、作者标记与体系名见 `scripts/overrides.json` 和 `scripts/labels.json` |
| 英文 CV | `src/pages/cv.astro`、`src/assets/cv-base.pdf`、`scripts/cv.py`。首屏三个按钮依次为 Explore research、CV、Email me。中间按钮打开预览页，侧栏 CV 跳至经历 |

## 数据与隐私

- 以公开 Google Scholar 个人页确定论文范围。用 Crossref 匹配 DOI 和作者，按论文主引文检索 RCSB，经 Europe PMC 或已核验的 PDB 记录取得 PMID，再独立检索 EMDB。作者贡献需有依据，不能从署名顺序推断。
- 统计的是论文关联的公开条目，不据此声称个人完成所有提交。允许结构表中的一端为空。保留没有单独模型的地图。8JD6 单列为 mGlu4–Gᵢ₁，不计入 12 个异源二聚体结构。
- 论文题名、作者行、期刊及已发表项目按钮跳转到 DOI。摘要或主要发现与结构表在站内分别展开。查错先看 `audit/publications.tsv` 与 `audit/structures.tsv`，不要手填首页统计或直接改 `dist/`。
- 访问受限、只拿到部分清单、作者或 DOI 有歧义、已有条目消失时，保留上次完整版本，记录待核事实。当前读取单页完整列表，上限 100 条。检查 `.sync/sync.log`、`.sync/success.json` 和 `.sync/snapshots/`。
- 发布目录仅为 `dist/`。原始简历、手机号、私有文档地址、提示词、凭据、缓存和本机路径不得进入公开文件。检查 PDF 的可提取文本、链接及渲染图。网站内容、仓库文档与部署权限分别处理。

## 开发与验收

使用 Node.js 24。新检出在源码目录运行 `npm ci`。同步还需要 Python 3.13、curl 和 `requirements-sync.txt` 中的依赖。本机可用 `./site.sh` 选择项目所需的 Node 版本。安装和预览细节见源码中的 `README.md`。

```bash
python3 tests/sync_checks.py
./site.sh build
./site.sh test
```

- 界面改动检查 390、768、1440 px 和中英文浏览器设置。测试锚点、长标题、状态标签、切换语言、论文展开及断开外部服务后的可读性。
- 下载或路由改动需再测 HTTP。一个终端运行 `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`，另一个运行 `./site.sh test --url http://127.0.0.1:4173/`。核对下载文件与站内 PDF 一致。
- 数据变更先用 `python3 scripts/sync.py --full` 只检查。需要应用时用 `./site.sh sync --full`。模板或人工核准数据变化后用 `./site.sh sync --rebuild` 重建 PDF 和站点。检查失败后原站是否仍可用。
- `.github/workflows/pages.yml` 中的手动工作流会部署。仅在维护者要求开启远端自动发布后才设置 `SCHOLAR_AUTO_DEPLOY=true`。本机定时任务不会随 Git 迁移。

## 每次开发结束时

更新本文件的日期、进度表和下一步。记录有实际意义的变化、涉及文件、验证命令与结果、未验证环境及阻塞项。区分本地实现、远端提交和已发布版本。一次例行同步无变化时无需改写交接文档。若工程仍在独立工作区，提交前先比对两份交接文档，避免覆盖其他 Agent 的更新。
