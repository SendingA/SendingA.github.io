# 网站样式与中英文内容维护

英文网站保持原有路径 `/`，中文网站位于 `/zh/`。导航栏中的 `EN` 或 `中文` 可切换当前页面的语言；首页切换时保留正在浏览的区块。没有对应译文的页面会链接到目标语言首页。

## 内容

- 首页模板为 `layouts/landing/home.html`。各区块按首页配置的顺序渲染，保留了 `#about`、`#news`、`#featured`、`#experience`、`#projects` 和 `#contact`。相册的锚点是 `#gallery`。
- 中文页面与英文页面放在同一目录，在文件名中加入 `.zh`：例如 `index.md` 对应 `index.zh.md`，`_index.md` 对应 `_index.zh.md`。
- 首页区块配置在 `content/_index.md` 和 `content/_index.zh.md`；个人简介在 `content/authors/admin/`。
- 首页精选项目按 `config/_default/params.yaml` 中的 `selected_projects` 顺序显示。填写 `content/project/` 下的目录名即可同步两种语言。项目可用 `card_title` 和 `card_summary` 单独设置首页短标题和简介，全部项目页仍按日期展示完整列表。
- 个人档案页位于 `/profile/` 和 `/zh/profile/`。页面标题配置在 `content/profile/`，个人链接、研究兴趣、教育经历与技能读取对应语言的 `content/authors/admin/`。
- 档案页的「科研之外」区块锚点为 `#favorites`。在 `data/favorites.yaml` 中维护中英文名称、歌手和作品链接、酷狗主页链接 `kugou_url` 以及可复制的 `kugou_ids`。ID 用引号包裹，按原文显示和复制。
- 新增动态、项目或论文时，同时添加对应的中文文件，并保持两份文件的日期、链接、作者、DOI 等事实信息一致。
- 论文正式英文题名、作者姓名、引用资料和示例代码保留原文；说明、摘要及界面文本已翻译。
- 论文的 `tags` 按重要性排序。首页和论文列表展示前三个研究主题，点击后可浏览同一主题的其他工作。论文详情页保留全部标签。中英文文件的标签顺序应对应。
- 首页和论文列表默认按日期倒序排列。若某篇论文需要紧跟另一篇，在中英文文件中都添加 `list_after: /publication/ghostprefix-2026` 这样的目标路径即可，论文日期保持不变。
- 综述使用 `publication_types: ['survey']`。在审稿在 `publication_short`、`subtitle`、`publication` 和 `cite.bib` 中注明审稿状态。将可公开下载的 PDF 放在论文目录内并用目录名命名，中英文页面会自动生成 PDF 按钮。
- 中英文共享照片、项目图片、简历与其他附件，无需重复上传。首页照片下方的邮箱取自首页联系区块，个人档案的邮箱仍取自作者资料。
- 首页和归档页共用 `layouts/partials/blocks/papers.html` 和 `layouts/partials/views/paper.html`。论文类型取自 `publication_types` 的第一项。将论文原图以 `featured.png` 或 `featured.jpg` 保存在对应的 `content/publication/<论文目录>/`，并在两份语言文件中填写 `image.alt_text`。列表会自动生成可点击放大的 WebP 缩略图。论文详情页复用同一张图，设置 `image.preview_only: true` 可仅在列表展示。没有配图的论文仍会显示。
- 界面短文本在 `i18n/en.yaml` 和 `i18n/zh.yaml`，导航配置在 `config/_default/menus.yaml` 和 `config/_default/languages.yaml`。
- 顶部导航暂时隐藏仍为示例内容的文章、演讲和朋友入口，页面文件继续保留。完成内容后，在上述两份导航配置中取消对应条目的注释即可恢复。

使用 Hugo 的[按文件名组织译文机制](https://gohugo.io/content-management/multilingual/#translation-by-file-name)，页面由 Hugo 直接生成；不依赖浏览器翻译服务。新增内容后需要重新构建，两种语言不会自动互译。

## 样式与交互

- 统一样式：`assets/css/site.css`。文件顶部的 CSS 变量控制背景、文字、边框与重点色；`body.dark` 定义深色模式。
- 朋友页面的基础样式：`assets/css/friends.css`。
- 语言切换、邮箱复制、论文筛选、动态分页、日期筛选和相册操作：`assets/js/site.js`。
- 纸飞机与手形光标取自[原模板](https://github.com/w-r-s/w-r-s.github.io/tree/main/images/icon)，存放在 `static/cursors/`。跟随圆圈与点击波纹由 `assets/js/site.js` 和 `assets/css/site.css` 控制，触摸操作或启用减少动态效果时不会显示。
- 自定义模板放在 `layouts/`，无需修改 `modules/` 中的主题源码。
- 动态在服务器生成，分页只是浏览器增强；禁用 JavaScript 时仍可浏览全部动态和切换语言。

页面布局参考了 [王荣胜的学术主页](https://w-r-s.github.io/)。`assets/js/ocean.js` 中的字符鲸鱼和点阵莫比乌斯环改编自[原模板](https://github.com/w-r-s/w-r-s.github.io)的 `ascii-ocean.js` 和 `academic-glass.js`。启用系统的减少动态效果选项时会显示静态图案。本站使用该项目提供的 Outfit 拉丁字形文件，授权说明在 `static/fonts/Outfit-OFL.txt`。

页脚的模板来源链接由 `i18n/` 中的 `published_with` 维护，小游戏入口放在 `layouts/partials/hooks/footer-start/ocean.html`。点击 “Destroy this website” 会在新标签页打开 Sprite Fusion，目标为当前语言的公开首页。本地预览也使用线上地址，换域名时请同步更新模板中的地址。

## 本地预览与构建

继续使用部署流程中的 **Hugo Extended 0.124.1**，并安装 Go 以解析主题依赖。

```powershell
hugo server --bind 127.0.0.1 --baseURL http://localhost:1313/
```

预览地址：英文 `http://localhost:1313/`，中文 `http://localhost:1313/zh/`。

```powershell
hugo --minify --baseURL https://sendinga.github.io/
```

生成结果在 `public/`。现有 GitHub Pages 工作流会在推送 `main` 后构建并发布两种语言。
