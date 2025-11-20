# 🚀 快速启动指南

## 第一步：安装依赖

```bash
npm install
```

如果遇到权限问题，可以尝试：
```bash
npm install --legacy-peer-deps
```

## 第二步：启动开发服务器

```bash
npm run dev
```

浏览器会自动打开 `http://localhost:3000`

## 第三步：探索彩蛋 🥚

### 彩蛋 1: 图标连击
按顺序点击导航栏图标：**Home → Articles → Archive → About → Home**

### 彩蛋 2: Konami Code
在搜索框输入 `konami` 然后按回车

### 彩蛋 3: 爱心双击
双击页脚的 ❤️ 图标（切换黑白/彩色模式）

### 彩蛋 4: 英雄横幅
在首页双击 "BOOM!" 横幅

### 彩蛋收藏页
解锁任意彩蛋后，会自动跳转到隐藏的 `/secret-comics` 页面查看进度！

## 项目结构速览

```
src/
├── components/       # UI 组件（Header, Footer, ArticleCard 等）
├── pages/           # 页面组件（首页、列表页、详情页等）
├── contexts/        # React Context（彩蛋状态管理）
├── hooks/           # 自定义 Hooks（动画、双击检测等）
├── data/            # 模拟数据（文章、作者、分类）
└── types/           # TypeScript 类型定义
```

## 常用命令

```bash
# 开发
npm run dev

# 构建
npm run build

# 预览构建
npm run preview

# 代码检查
npm run lint

# 代码格式化
npm run format
```

## 技术栈

- ⚛️ React 18 + TypeScript
- ⚡ Vite 5.0
- 💫 Framer Motion（动画）
- 🎨 Tailwind CSS
- 🧭 React Router 6

## 浏览器支持

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ❌ IE（不支持）

## 特色功能

✨ **美国漫画风格设计**
- 粗黑描边 + 硬边阴影
- 高饱和度配色（红/蓝/黄/黑）
- 拟声词装饰（POW! BOOM! ZAP!）

🎬 **流畅动画体验**
- 60fps 滚动动画
- Hover 放大 + 旋转效果
- 页面切换动画

🎮 **隐藏彩蛋系统**
- 4 个可解锁的彩蛋
- 收集进度追踪
- 隐藏的彩蛋收藏页

📱 **响应式设计**
- 移动端、平板、桌面全适配
- 触摸友好的交互设计

## 下一步

查看 **README.md** 了解完整功能
查看 **TECHNICAL_DESIGN.md** 了解技术实现细节

---

**Have fun exploring! 💪 POW!** 💥

