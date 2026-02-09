# MemoWord 设计规范 (Design System)

> 基于 Apple Human Interface Guidelines 的极简原生风格设计系统。
> 核心理念：内容优先、材质感、流畅动效。

## 一、设计价值观

1.  **Deference (顺从)**：UI 应退居幕后，让内容（单词）成为绝对主角。
2.  **Clarity (清晰)**：文字在任何尺寸下都清晰易读，图标表意精确。
3.  **Depth (纵深)**：利用层级和动态阴影构建空间感，而非扁平化堆砌。

---

## 二、色彩系统 (Color System)

采用语义化命名，支持 Light/Dark 自动切换。

### 2.1 基础色板 (Base Palette)

| 语义 | Tailwind 类名 | Light Mode | Dark Mode | 用途 |
|------|--------------|------------|-----------|------|
| **Canvas** | `bg-background` | `#F2F2F7` (系统灰) | `#000000` | 应用底层背景 |
| **Surface** | `bg-surface` | `#FFFFFF` | `#1C1C1E` | 卡片、弹窗背景 |
| **Primary** | `text-primary` | `#000000` | `#FFFFFF` | 核心标题、正文 |
| **Secondary** | `text-secondary` | `#3C3C43` (60%) | `#EBEBF5` (60%) | 次要信息、标签 |
| **Tertiary** | `text-tertiary` | `#3C3C43` (30%) | `#EBEBF5` (30%) | 占位符、辅助图标 |

### 2.2 品牌与功能色 (Brand & Functional)

| 语义 | Tailwind 类名 | Hex (通用) | 用途 |
|------|--------------|------------|------|
| **Brand** | `text-blue-500` | `#007AFF` | iOS 蓝，用于可点击链接、主要按钮 |
| **Success** | `text-green-500` | `#34C759` | 记忆良好、完成 |
| **Warning** | `text-orange-500` | `#FF9500` | 困难、模糊 |
| **Error** | `text-red-500` | `#FF3B30` | 忘记、失败、危险操作 |

### 2.3 材质与透明度 (Materials)

使用 Backdrop Filter 实现磨砂玻璃效果（仅在支持的设备上）。

- **Glass Regular**: `bg-white/70 backdrop-blur-xl` (用于顶部导航栏)
- **Glass Thick**: `bg-white/90 backdrop-blur-2xl` (用于浮动控制面板)

---

## 三、排版系统 (Typography)

使用系统默认字体栈 (San Francisco / PingFang SC)，确保最佳可读性。

| 组件层级 | 样式描述 | Tailwind 类 | 适用场景 |
|---------|---------|-------------|---------|
| **Large Title** | 34pt, Bold | `text-3xl font-bold tracking-tight` | 首页问候、单词拼写(儿童) |
| **Title 1** | 28pt, Bold | `text-2xl font-bold` | 单词拼写(成人)、页面标题 |
| **Title 2** | 22pt, Semibold | `text-xl font-semibold` | 单词释义(重点) |
| **Headline** | 17pt, Semibold | `text-base font-semibold` | 按钮文字、卡片标题 |
| **Body** | 17pt, Regular | `text-base font-normal leading-relaxed` | 例句、长文本 |
| **Caption 1** | 12pt, Regular | `text-xs text-secondary` | 音标、辅助标签 |

---

## 四、核心组件规范

### 4.1 单词卡片 (The Card)

核心容器，承载所有学习内容。

- **形状**：
    - 圆角：`rounded-3xl` (24px)
    - 阴影：`shadow-xl` (弥散阴影，低透明度)
- **交互**：
    - **Default**: 静态展示
    - **Active (Press)**: 缩放至 95% (`scale-95`)
    - **Flipped**: Y轴旋转 180度
- **布局**：
    - 内容垂直居中，留白充足 (`p-8`)

### 4.2 按钮 (Buttons)

- **Primary Button** (主要操作)：
    - 背景：Brand Color (`bg-blue-500`)
    - 文字：White
    - 形状：全圆角 (`rounded-full`)
    - 高度：50px (成人) / 60px (儿童)
- **Secondary Button** (次要操作)：
    - 背景：Surface Color + 50% opacity
    - 文字：Brand Color
    - 形状：`rounded-full`
- **Icon Button** (发音/设置)：
    - 纯图标，点击时背景出现淡灰色圆形高亮

### 4.3 评分栏 (Rating Bar)

- 位于屏幕底部，悬浮于内容之上。
- 采用 **Glass Thick** 材质。
- 按钮尺寸应极大，方便盲操。

---

## 五、动效规范 (Motion)

动效不是装饰，而是导航的向导。使用物理模拟的 Spring 动画。

### 5.1 交互反馈

- **Tap**: `scale: 0.95`, `duration: 100ms` (所有可点击元素必须有此反馈)
- **Success**: 图标轻微跳动 (Bounce)

### 5.2 转场

- **Card Flip**: 类似真实纸片翻转，透视感强。
- **Page Push**: 新页面从右侧滑入，旧页面向左视差移动。

### 5.3 动画参数参考 (Framer Motion)

```javascript
const springConfig = {
  type: "spring",
  stiffness: 300,
  damping: 30
};
```

---

## 六、差异化体验 (Profile Adaptation)

### 6.1 成人模式 (Adult Profile)

- **关键词**：效率、精致、沉浸
- **UI 特征**：
    - 使用标准字体大小 (`text-base`)
    - 允许在一个屏幕内展示多行例句
    - 按钮使用精细的线框或低饱和度背景
    - 强调“进度感”（细进度条）

### 6.2 儿童模式 (Child Profile)

- **关键词**：直观、趣味、容错
- **UI 特征**：
    - **字号加大**：所有文本字号 +2px 至 +4px
    - **热区夸张**：按钮高度至少 60px，间距加倍
    - **隐藏干扰**：隐藏顶部状态栏、设置入口等非必要元素
    - **色彩引导**：评分按钮使用明确的红(忘)/绿(记)色块，而非文字
    - **反馈增强**：操作成功时伴随更明显的弹跳动画

---

## 七、实现建议

1.  引入 `framer-motion` 库处理复杂交互。
2.  使用 `clsx` 和 `cva` (Class Variance Authority) 管理组件变体。
3.  确保 Dark Mode 是第一公民，所有颜色必须适配。

