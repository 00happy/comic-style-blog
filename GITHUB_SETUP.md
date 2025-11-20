# 📤 推送项目到 GitHub 指南

## ✅ 已完成的步骤

```bash
✓ git init                    # 已初始化本地仓库
✓ git add .                   # 已添加所有文件
✓ git commit -m "..."         # 已提交到本地仓库
```

## 📝 接下来的步骤

### 方法一：使用 GitHub CLI（最简单）⭐ 推荐

#### 1. 安装 GitHub CLI（如果还没安装）

**macOS:**

```bash
brew install gh
```

**已有 Homebrew 用户直接运行上述命令即可**

#### 2. 登录 GitHub

```bash
gh auth login
```

按照提示选择：

- GitHub.com
- HTTPS
- Yes (authenticate Git with GitHub credentials)
- Login with a web browser

#### 3. 创建远程仓库并推送（一条命令搞定！）

```bash
gh repo create comic-style-blog --public --source=. --remote=origin --push
```

**参数说明：**

- `comic-style-blog` - 仓库名称（可自定义）
- `--public` - 公开仓库（如果想私有，改为 `--private`）
- `--source=.` - 使用当前目录
- `--remote=origin` - 设置远程仓库名为 origin
- `--push` - 立即推送代码

**完成！🎉 你的项目已经在 GitHub 上了！**

---

### 方法二：手动在 GitHub 网站创建仓库

#### 1. 在 GitHub 上创建新仓库

访问：https://github.com/new

填写信息：

- **Repository name**: `comic-style-blog` （或其他你喜欢的名字）
- **Description**: `🦸‍♂️ 美国漫画风格博客网站 - 含动画效果和彩蛋系统`
- **Public** 或 **Private**（根据需求选择）
- **不要**勾选 "Add a README file"
- **不要**添加 .gitignore
- **不要**选择 License

点击 **"Create repository"**

#### 2. 关联远程仓库

复制 GitHub 给你的 URL，然后执行：

```bash
# 如果你的 GitHub 用户名是 yourname
git remote add origin https://github.com/yourname/comic-style-blog.git

# 或者使用 SSH（需要提前配置 SSH key）
git remote add origin git@github.com:yourname/comic-style-blog.git
```

#### 3. 重命名分支为 main（推荐）

```bash
git branch -M main
```

#### 4. 推送代码

```bash
git push -u origin main
```

**首次推送可能需要输入 GitHub 用户名和密码/token**

---

### 方法三：使用 Visual Studio Code

#### 1. 打开 VS Code 的源代码管理面板

点击左侧的 Git 图标，或按 `Cmd+Shift+G`

#### 2. 点击 "发布分支" 或 "Publish to GitHub"

VS Code 会自动：

- 创建远程仓库
- 关联远程仓库
- 推送代码

#### 3. 选择仓库可见性

选择 **Public** 或 **Private**

**完成！🎉**

---

## 🔐 如果推送时需要身份验证

### 使用 Personal Access Token (推荐)

#### 1. 创建 Token

访问：https://github.com/settings/tokens

点击 **"Generate new token (classic)"**

勾选权限：

- ✅ `repo` (全部)
- ✅ `workflow`

点击 **"Generate token"**

**⚠️ 立即复制 Token，关闭页面后无法再次查看！**

#### 2. 使用 Token 推送

```bash
# 第一次推送时，在密码处输入 Token（不是 GitHub 密码）
git push -u origin main

# Username: 你的GitHub用户名
# Password: 粘贴刚才复制的Token
```

#### 3. 保存凭证（避免每次输入）

```bash
# macOS/Linux
git config --global credential.helper store

# 下次推送会自动保存
```

---

## 📋 推送后的仓库 URL

推送成功后，你的项目地址是：

```
https://github.com/你的用户名/comic-style-blog
```

## 🚀 后续操作

### 1. 添加仓库描述和标签

在 GitHub 仓库页面点击 ⚙️ 设置：

- **Topics**: `react`, `typescript`, `framer-motion`, `tailwindcss`, `comic-style`, `blog`
- **Website**: 可以部署到 Vercel 后填写

### 2. 启用 GitHub Pages（可选）

在仓库设置中，找到 **Pages** 选项：

- Source: `GitHub Actions`
- 或者部署到 Vercel/Netlify

### 3. 创建 README 徽章

在 README.md 顶部已经有了徽章：

```markdown
![React](https://img.shields.io/badge/React-18.3.1-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2.2-blue?style=for-the-badge&logo=typescript)
```

### 4. 设置仓库 Social Preview

上传一张项目截图作为预览图：

- 设置 → Social preview → Upload an image
- 推荐尺寸：1280 x 640 px

---

## 🔄 日常开发工作流

### 修改代码后推送

```bash
# 1. 查看修改
git status

# 2. 添加修改的文件
git add .

# 3. 提交
git commit -m "✨ Add new feature"

# 4. 推送
git push
```

### 查看远程仓库

```bash
git remote -v
```

### 拉取远程更新

```bash
git pull
```

---

## ⚠️ 常见问题

### 问题 1: 推送被拒绝 (rejected)

```bash
# 原因：远程有你本地没有的提交
# 解决：先拉取再推送
git pull origin main --rebase
git push
```

### 问题 2: 身份验证失败

```bash
# 原因：GitHub 不再支持密码验证
# 解决：使用 Personal Access Token（见上方步骤）
```

### 问题 3: 远程仓库已存在

```bash
# 如果远程仓库有 README 等文件
git pull origin main --allow-unrelated-histories
git push -u origin main
```

---

## 📦 推荐的仓库设置

### .gitattributes（可选）

创建 `.gitattributes` 文件，统一换行符：

```
* text=auto
*.ts text
*.tsx text
*.js text
*.json text
*.md text
```

### GitHub Actions（可选）

创建 `.github/workflows/deploy.yml` 自动部署：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

---

## 🎯 快速命令备忘

```bash
# 初始化（已完成）
git init
git add .
git commit -m "Initial commit"

# 关联远程仓库
git remote add origin <URL>

# 推送
git branch -M main
git push -u origin main

# 日常提交
git add .
git commit -m "message"
git push

# 查看状态
git status
git log --oneline

# 查看远程
git remote -v
```

---

## 🌟 推荐：部署到 Vercel

除了推送到 GitHub，还可以一键部署：

### 1. 访问 Vercel

https://vercel.com

### 2. 导入 GitHub 仓库

点击 **"New Project"** → 选择你的仓库

### 3. 配置项目

- Framework Preset: **Vite**
- Build Command: `npm run build`
- Output Directory: `dist`

### 4. 点击 Deploy

**几分钟后，你的项目就上线了！🚀**

---

需要帮助？查看 GitHub 官方文档：
https://docs.github.com/cn/get-started/quickstart
