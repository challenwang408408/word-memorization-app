# 快速参考指南

## 核心命令

```bash
# 创建项目
npm create vite@latest memo-word -- --template react-ts

# 安装依赖
npm install

# 启动开发
npm run dev

# 构建生产版本
npm run build

# 运行测试
npm run test

# 代码检查
npm run lint
```

## 关键依赖安装

```bash
# 核心依赖
npm install react-router-dom dexie zustand ts-fsrs

# 工具库
npm install date-fns uuid lucide-react clsx tailwind-merge

# 开发依赖
npm install -D tailwindcss postcss autoprefixer
npm install -D vite-plugin-pwa
npm install -D vitest @testing-library/react
```

## 目录结构速览

```
src/
├── components/       # UI 组件
├── features/         # 页面功能模块
│   ├── dashboard/    #   首页
│   ├── study/        #   学习页
│   ├── summary/      #   结算页
│   └── settings/     #   设置页
├── hooks/            # 自定义 Hooks
├── services/         # 业务服务
├── db/               # 数据库
├── store/            # 状态管理
├── types/            # 类型定义
└── utils/            # 工具函数
```

## 数据表结构

| 表名 | 主键 | 核心字段 |
|------|------|----------|
| profiles | id (UUID) | name, type, fsrsParams, displaySettings |
| words | id (UUID) | spelling, phonetic, definitions, examples |
| cards | id (auto) | wordId, profileId, state, due, stability |
| reviewLogs | id (auto) | cardId, profileId, rating, behaviorSignals |

## Profile 类型对照

| 设置项 | 成人 | 儿童 |
|--------|------|------|
| 单次最大单词 | 30 | 10 |
| 单次最大分钟 | 30 | 10 |
| 每日新词上限 | 20 | 5 |
| 显示音标 | ✅ | ✅ |
| 最大释义数 | 3 | 1 |
| 英文释义 | ✅ | ❌ |
| 高亮例句单词 | ✅ | ❌ |
| 字体大小级别 | 1 | 3 |

## FSRS 评分含义

| 评分 | 中文 | 含义 | 效果 |
|------|------|------|------|
| Again (1) | 忘记 | 完全不记得 | 立即重新学习 |
| Hard (2) | 困难 | 勉强想起 | 较短间隔复习 |
| Good (3) | 良好 | 正常记住 | 标准间隔复习 |
| Easy (4) | 简单 | 轻松想起 | 较长间隔复习 |

## 卡片状态流转

```
New ──────────────────────────────────────┐
 │                                        │
 ▼                                        │
Learning ─────────► Review ◄──────────────┤
 │                    │                   │
 │                    │ (lapse)           │
 │                    ▼                   │
 └───────────────► Relearning ────────────┘
```

## 开发阶段检查点

| 阶段 | 天数 | 核心交付 | 验收要点 |
|------|------|----------|----------|
| 一 | 2 | 数据层 | IndexedDB 有数据 |
| 二 | 2 | 首页 | 显示真实统计 |
| 三 | 3 | 学习流程 | 完整会话体验 |
| 四 | 2 | 差异化 | 成人/儿童不同 |
| 五 | 1 | 数据管理 | 可导出导入 |

## 常用类型导入

```typescript
// 类型
import type { Profile, Word, Card, ReviewLog } from '@/types';
import type { DisplaySettings, BehaviorSignals } from '@/types';

// FSRS
import { Rating, State } from 'ts-fsrs';

// 数据库
import { db } from '@/db';

// Store
import { useProfileStore } from '@/store/useProfileStore';
```

## UI 组件使用

```tsx
// Button
<Button variant="primary" size="lg" onClick={handler}>
  开始学习
</Button>

// ProgressRing
<ProgressRing progress={0.75} size={192} strokeWidth={12} />

// Card
<Card className="p-4" interactive>
  内容
</Card>
```

## 常见问题

### Q: 如何重置测试数据？
```typescript
await db.delete();
await db.open();
await seedDatabase();
```

### Q: 如何调试 IndexedDB？
DevTools → Application → Storage → IndexedDB → MemoWordDB

### Q: 如何模拟儿童模式？
切换到儿童 Profile，或修改 displaySettings

### Q: 如何测试 FSRS 调度？
```typescript
import { FSRSService } from '@/services/fsrs';
const fsrs = new FSRSService(profile);
const schedule = fsrs.schedule(card);
console.log(schedule);
```
