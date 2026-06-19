# 张禹喆的学术主页 | Yuze Zhang's Academic Homepage

基于 [Academic Pages](https://github.com/academicpages/academicpages.github.io) 模板构建的个人学术主页。

## 🚀 快速部署到 GitHub Pages

### Step 1 — 在 GitHub 创建仓库

在 GitHub 创建一个新仓库，命名为：
```
yourusername.github.io
```

### Step 2 — 上传所有文件

```bash
cd /Users/zhangyuzhe/个人主页
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/yourusername.github.io.git
git push -u origin main
```

### Step 3 — 启用 GitHub Pages

进入仓库 **Settings → Pages**，Source 选择 `Deploy from a branch`，Branch 选择 `main`，保存。

约 2 分钟后访问：`https://yourusername.github.io`

---

## 📸 添加头像

将你的照片命名为 `profile.jpg`，放入 `images/` 目录：
```bash
cp /path/to/your/photo.jpg /Users/zhangyuzhe/个人主页/images/profile.jpg
```
建议尺寸：**400×400 像素**，正方形，JPG 格式。

---

## 📝 主要修改位置

| 文件 | 说明 |
|------|------|
| `_config.yml` | 姓名、简介、GitHub 用户名、邮箱、Google Scholar 链接 |
| `_pages/about.md` | 首页内容（关于我、新闻、论文列表、实习、教育） |
| `_pages/cv.md` | CV 页面内容 |
| `_publications/*.md` | 每篇论文一个文件 |
| `images/profile.jpg` | 个人头像 |

---

## 🔗 论文 arXiv 链接

| 论文 | 链接 |
|------|------|
| VeriGUI (ACL 2026) | https://arxiv.org/abs/2604.05477 |
| SILO-BENCH (ACL 2026) | https://arxiv.org/abs/2603.01045 |
| ExpThink (NeurIPS 2026) | https://arxiv.org/abs/2605.07501 |
| HolmesEye (MM 2025) | https://arxiv.org/abs/2505.19139 |

---

## 🏠 本地预览

需要先安装 Jekyll：

```bash
# macOS
brew install ruby
gem install bundler jekyll

# 在项目目录中
cd /Users/zhangyuzhe/个人主页
bundle install
bundle exec jekyll serve -l -H localhost
# 访问 http://localhost:4000
```
