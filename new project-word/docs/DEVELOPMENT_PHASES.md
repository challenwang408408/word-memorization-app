# 分阶段开发计划

## 概述

项目分为 5 个阶段，每个阶段有明确的目标、任务和验收标准。遵循 PRD 中的 MVP 原则：

> MVP 的完成标准只有一个："在连续数周使用后，系统没有出现需要推倒重来的设计错误。"

## 阶段总览

```
┌─────────────────────────────────────────────────────────────────┐
│  阶段一          阶段二          阶段三         阶段四    阶段五  │
│  项目初始化      首页与统计      学习流程       差异化    数据管理 │
│  数据层          真实数据        完整体验       呈现      导出导入 │
│                                                                  │
│  ████████        ██████████      ████████████   ████████  ████   │
│   2天              2.5天            3天           2天      1天    │
│                                                                  │
│  ◄─────────────────── MVP 核心 ──────────────────►              │
└─────────────────────────────────────────────────────────────────┘
                        总计：约 10.5 个工作日
```

---

## 阶段一：项目初始化与数据层（2天）

### 目标
搭建项目脚手架，建立稳固的数据基础。

### 任务清单

#### Day 1: 项目初始化

- [ ] **1.1 创建 Vite + React + TypeScript 项目**
  ```bash
  npm create vite@latest memo-word -- --template react-ts
  ```

- [ ] **1.2 安装并配置依赖**
  - 安装所有 dependencies 和 devDependencies
  - 配置 Tailwind CSS
  - 配置 ESLint + TypeScript
  - 配置 PWA 插件

- [ ] **1.3 建立目录结构**
  ```
  src/
  ├── components/ui/
  ├── components/layout/
  ├── components/design/  # 新增：设计系统基础组件
  ├── features/
  ├── hooks/
  ├── services/
  ├── db/
  ├── store/
  ├── types/
  └── utils/
  ```

- [ ] **1.4 实现类型定义**
  - `types/profile.ts`
  - `types/word.ts`
  - `types/card.ts`
  - `types/review.ts`
  - `types/index.ts`（统一导出）

#### Day 2: 数据库与初始数据

- [ ] **1.5 实现数据库 Schema**
  - `db/schema.ts` - Dexie 数据库定义
  - `db/index.ts` - 数据库实例导出

- [ ] **1.6 实现初始数据加载**
  - `db/seed.ts` - 从 JSON 加载词库
  - 加载 `data/words.json` 到 IndexedDB

- [ ] **1.7 实现 Profile 状态管理**
  - `store/useProfileStore.ts` - Zustand store
  - 支持 Profile 的 CRUD 操作

- [ ] **1.8 编写数据层单元测试**
  - 测试数据库查询
  - 测试 Profile 创建和切换

### 交付物
- 可运行的项目脚手架
- 完整的类型定义
- IndexedDB 数据库结构
- 加载了词库数据

### 验收标准
- [ ] `npm run dev` 能正常启动
- [ ] 在 DevTools IndexedDB 中能看到 4 个表
- [ ] words 表中有至少 50 个单词
- [ ] 单元测试全部通过

---

## 阶段二：首页与真实统计（2.5天）

### 目标
实现 Design System，并构建展示真实统计数据的首页。

### 任务清单

#### Day 2.5: Design System 落地 (新增)

- [ ] **2.0 配置色彩与排版系统**
  - 配置 `tailwind.config.js` 以匹配 `DESIGN_SYSTEM.md`
  - 定义 CSS 变量以支持 Dark Mode

- [ ] **2.1 实现核心原子组件**
  - `components/design/Typography.tsx` (Title, Body, Caption)
  - `components/design/Button.tsx` (支持弹性动画)
  - `components/design/Card.tsx` (磨砂玻璃与阴影)
  - `components/design/MotionWrapper.tsx` (页面转场容器)

#### Day 3: 统计服务与 Hooks

- [ ] **2.2 实现 StatsService**
  - `services/stats.ts`
  - `getDueCount(profileId)` - 今日待复习数
  - `getNewCount(profileId)` - 可学习的新词数
  - `getRetentionRate(profileId, days)` - 记忆率
  - `getTodayLearned(profileId)` - 今日已学数

- [ ] **2.3 实现 useStudyStats Hook**
  - `hooks/useStudyStats.ts`
  - 封装统计查询
  - 返回加载状态

#### Day 4: 首页实现

- [ ] **2.4 实现 ProfileSelector 组件**
  - `features/dashboard/ProfileSelector.tsx`
  - 适配 Design System 的卡片样式
  - 创建新 Profile 表单

- [ ] **2.5 实现 DashboardPage**
  - `features/dashboard/DashboardPage.tsx`
  - 使用 `MotionWrapper` 实现进场动画
  - 使用 `Typography` 组件构建层级
  - 进度环反映完成比例

- [ ] **2.6 实现路由配置**
  - `/` - 首页 (DashboardPage)
  - `/study` - 学习页（占位）
  - `/settings` - 设置页（占位）

### 交付物
- 完整的 UI 组件库
- 完整的首页界面
- Profile 选择和创建功能
- 真实的统计数据显示

### 验收标准
- [ ] 按钮点击有缩放动画反馈
- [ ] Dark Mode 下颜色显示正常
- [ ] 首页显示真实的待复习数量
- [ ] 创建新 Profile 后，数据独立
- [ ] 切换 Profile 后，统计数据更新

---

## 阶段三：核心学习流程（3天）

### 目标
实现完整的学习会话，包括卡片展示、评分和结算。

### 任务清单

#### Day 5: FSRS 服务与会话 Hook

- [ ] **3.1 实现 FSRSService**
  - `services/fsrs.ts`
  - 封装 ts-fsrs 的调度逻辑
  - `createEmptyCard()` - 创建新卡片
  - `schedule(card)` - 计算各评分的下次复习时间
  - `gradeCard(card, rating)` - 评分并返回更新后的卡片

- [ ] **3.2 实现 useStudySession Hook**
  - `hooks/useStudySession.ts`
  - 记录会话开始时间
  - 管理卡片队列（待复习 + 新卡片）
  - 记录每张卡片的翻面时间
  - 处理评分逻辑
  - 检测会话结束条件（数量/时间上限）

#### Day 6: 学习页面

- [ ] **3.3 实现 Flashcard 组件**
  - `features/study/Flashcard.tsx`
  - 实现 `DESIGN_SYSTEM.md` 中的卡片翻转动效
  - 正面：单词 + 音标 + 发音按钮
  - 背面：释义 + 例句

- [ ] **3.4 实现 RatingButtons 组件**
  - `features/study/RatingButtons.tsx`
  - 使用 Glass Thick 材质背景
  - 四个评分按钮：忘记/困难/良好/简单

- [ ] **3.5 实现 StudyPage**
  - `features/study/StudyPage.tsx`
  - 头部进度指示（1/20）
  - 卡片区域
  - 评分区域
  - 关闭会话按钮

#### Day 7: 结算页面

- [ ] **3.6 实现 SummaryPage**
  - `features/summary/SummaryPage.tsx`
  - 本次学习时长（分:秒）
  - 处理单词数（新学 X 个，复习 Y 个）
  - 评分分布（饼图或柱状图）
  - 返回首页按钮

- [ ] **3.7 完善数据持久化**
  - 评分后保存 Card 更新
  - 保存 ReviewLog 记录
  - 更新统计数据

- [ ] **3.8 编写学习流程测试**
  - 测试 FSRS 调度
  - 测试评分后的状态变化

### 交付物
- 完整的学习会话流程
- 卡片翻转交互
- 结算统计页面

### 验收标准
- [ ] 只有点击卡片后才有翻转动画（无延迟）
- [ ] 卡片正面只显示单词和音标
- [ ] 点击卡片翻转显示释义
- [ ] 评分后自动进入下一张
- [ ] 完成后显示结算页面
- [ ] 结算页显示正确的学习时长
- [ ] 返回首页后统计数据已更新

---

## 阶段四：Profile 差异化呈现（2天）

### 目标
成人和儿童 Profile 有明显不同的学习体验。

### 任务清单

#### Day 8: 呈现策略实现

- [ ] **4.1 实现呈现策略服务**
  - `services/display.ts`
  - `getCardDisplay(word, profile)` - 根据 Profile 返回卡片显示内容
  - 控制音标显示、释义数量、字体大小等

- [ ] **4.2 更新 Flashcard 组件**
  - 根据 displaySettings 调整显示
  - 成人：显示音标、多个释义、英文释义、高亮单词
  - 儿童：大字体、只显示中文释义、简化例句

- [ ] **4.3 实现行为信号采集**
  - 记录翻面后查看时间
  - 记录播放发音次数
  - 保存到 ReviewLog.behaviorSignals

#### Day 9: 学习上限与设置

- [ ] **4.4 实现学习上限控制**
  - 在 useStudySession 中检测上限
  - 儿童：10 词或 10 分钟
  - 成人：30 词或 30 分钟
  - 达到上限时显示友好提示并结束

- [ ] **4.5 实现 SettingsPage**
  - `features/settings/SettingsPage.tsx`
  - Profile 设置编辑
  - 修改单次学习上限
  - 修改每日新词上限

- [ ] **4.6 Profile 切换优化**
  - 点击首页头部 Profile 名称弹出选择器
  - 切换动画

### 交付物
- 差异化的卡片呈现
- 行为信号记录
- 学习上限控制
- 设置页面

### 验收标准
- [ ] 切换到儿童 Profile 后，卡片字体变大
- [ ] 儿童模式不显示英文释义
- [ ] 儿童学习 10 词或 10 分钟后自动结束
- [ ] ReviewLog 中有 behaviorSignals 数据
- [ ] 设置页可以修改学习上限

---

## 阶段五：数据管理（1天）

### 目标
支持数据的导出与导入，满足"数据可迁移"的 PRD 要求。

### 任务清单

#### Day 10: 导出导入功能

- [ ] **5.1 实现 ExportService**
  - `services/export.ts`
  - `exportProfile(profileId)` - 导出单个 Profile 的所有数据
  - `exportAll()` - 导出全部数据
  - 生成 JSON 文件，包含 Profile、Cards、ReviewLogs

- [ ] **5.2 实现导入功能**
  - `importData(jsonFile)` - 导入数据
  - 校验 JSON 格式
  - 处理 ID 冲突（生成新 ID）
  - 显示导入进度

- [ ] **5.3 更新 SettingsPage**
  - 添加"导出数据"按钮
  - 添加"导入数据"按钮（文件选择）
  - 添加"清除数据"按钮（需二次确认）

- [ ] **5.4 最终测试与修复**
  - 端到端测试完整流程
  - 修复发现的问题
  - 性能优化

### 交付物
- 数据导出功能
- 数据导入功能
- 完整的设置页面

### 验收标准
- [ ] 点击导出生成 JSON 文件
- [ ] 文件名包含日期和 Profile 名称
- [ ] 在新浏览器中导入后数据完整
- [ ] 学习进度保留
- [ ] 清除数据后 IndexedDB 为空

---

## 后续迭代（不在 MVP 范围）

以下功能在 MVP 验证成功后再实现：

### P1 优先级
- AI Assist 释义重写
- 词库管理（自定义词库导入）

### P2 优先级
- 学习报告（周/月统计图表）
- 发音功能（Web Speech API）

### P3 优先级
- 深色模式
- 快捷键支持
- 更多语言支持

---

## 里程碑检查点

| 检查点 | 时间 | 交付物 | 通过标准 |
|--------|------|--------|----------|
| M1 | Day 2 | 数据层完成 | IndexedDB 有数据，类型正确 |
| M2 | Day 4.5 | 首页完成 | UI 符合 Design System，Profile 可切换 |
| M3 | Day 7.5 | 学习流程完成 | 卡片动效流畅，能完成一次完整学习会话 |
| M4 | Day 9.5 | 差异化完成 | 成人/儿童体验明显不同 |
| M5 | Day 10.5 | MVP 完成 | 数据可导出导入，功能完整 |
