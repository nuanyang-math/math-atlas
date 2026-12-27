# 数学图志 · Math Atlas

[在线阅读](https://nuanyang-math.github.io/math-atlas/) · [三维数学星图](https://nuanyang-math.github.io/math-atlas/universe.html) · [互动实验室](https://nuanyang-math.github.io/math-atlas/labs.html) · [非商业共享许可](LICENSE.txt)

从一道问题出发，动手改变图形、检验猜想，再对照定义和反例。数学图志是一套中文互动数学图册，涵盖小学、初中、高中和本科，收录 5,544 节课、37 个实验和 21 条数学思想路径。三维星图连接了 12,149 个知识节点，部分研究方向只提供简介和学习线索。

**源码公开，限非商业使用。** 欢迎个人学习、非商业教学、修改和分享。未经相关权利人事先书面授权，原版、修改版和衍生作品均不得商用。分享时请保留署名、原项目链接、许可全文和第三方声明，并注明对原版的修改。详见 [许可条款](LICENSE.txt) 和 [第三方声明](NOTICE.txt)。随附的 MathJax 保留其 [Apache 2.0 许可](vendor/mathjax/LICENSE)。

## 从哪里开始

- 按学段阅读 [小学](https://nuanyang-math.github.io/math-atlas/courses.html?level=primary)、[初中](https://nuanyang-math.github.io/math-atlas/courses.html?level=junior)、[高中](https://nuanyang-math.github.io/math-atlas/courses.html?level=senior) 和 [本科](https://nuanyang-math.github.io/math-atlas/courses.html) 课程。展开章节即可查看本章核心规律或定理。
- 在 [平行四边形](https://nuanyang-math.github.io/math-atlas/topic.html?book=j8b&id=parallelogram) 中比较性质与判定，或沿 [思想路径](https://nuanyang-math.github.io/math-atlas/explore.html) 跨学段探索。
- 在星图中选择知识点，查看相邻概念和课页。三维视图需要支持 WebGL 2 的浏览器。

全站无需注册。[我的书架](https://nuanyang-math.github.io/math-atlas/app.html) 使用当前浏览器的本地存储记录收藏、笔记和实验状态。数据不会自动同步到其他设备或域名，清除站点数据也会清除这些记录。

## 在本地运行

仓库提供可直接运行的静态源码。安装 Python 3 后执行以下命令。

```sh
git clone https://github.com/nuanyang-math/math-atlas.git
cd math-atlas
python serve_preview.py
```

打开 [本地预览](http://127.0.0.1:8744/)。页面需要通过 HTTP 加载课页索引和星图数据。

## 修改与检查

- `library/textbooks/` 保存课程条目，`library/books.js` 解析教材数据。修改既有内容时请保留条目 ID 和引用它的链接。
- `library/` 包含课程目录、课页、实验模型与星图逻辑。修改知识节点或关联后运行 `npm run build:sky`，再运行 `npm run build:data` 更新搜索和引用索引。
- 使用 Node.js 24 即可完成以下检查与构建，无需安装前端依赖。

```sh
npm run check
npm run build
npm run check:public
```

浏览器回归脚本位于 `.atlas-book-check/`，需要 Python、Playwright 和 Chrome。例如启动本地预览后，运行 `python .atlas-book-check/public-site-browser.py` 验证桌面端与手机宽度下的收藏和回访。

## 发布与反馈

`main` 为发布分支。建议从最新的 `main` 创建主题分支，在拉取请求中说明修改和验证结果。[GitHub Actions](.github/workflows/pages.yml) 会在拉取请求中校验教材、实验、星图和静态页面。只有 `main` 通过校验后才会发布到 GitHub Pages。

`dist/` 为构建产物，本地教学资料和测试截图不提交到仓库。自建站点时请将 `SITE_ORIGIN` 设为包含项目子路径的完整网址，构建与校验使用同一地址。

发现公式、条件或交互错误时，欢迎[提交问题](https://github.com/nuanyang-math/math-atlas/issues)，附上课页链接、复现步骤、预期结论和反例。请仅提交有权公开分享的内容。
