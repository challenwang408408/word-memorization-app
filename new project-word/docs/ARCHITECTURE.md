# 系统架构设计

## 整体架构

系统采用分层架构，各层职责清晰、相互解耦。

```
┌─────────────────────────────────────────────────────────────────┐
│                         UI Layer                                │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐        │
│  │Dashboard │  │  Study   │  │ Summary  │  │ Settings │        │
│  │   Page   │  │   Page   │  │   Page   │  │   Page   │        │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘        │
└───────┼─────────────┼─────────────┼─────────────┼──────────────┘
        │             │             │             │
┌───────▼─────────────▼─────────────▼─────────────▼──────────────┐
│                        Hooks Layer                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │ useProfile   │  │useStudyStats │  │useStudySession│          │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘          │
└─────────┼─────────────────┼─────────────────┼──────────────────┘
          │                 │                 │
┌─────────▼─────────────────▼─────────────────▼──────────────────┐
│                       Service Layer                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │ProfileService│  │ StatsService │  │ FSRSService  │          │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘          │
│         │                 │                 │                   │
│  ┌──────▼─────────────────▼─────────────────▼───────┐          │
│  │                  ExportService                    │          │
│  └──────────────────────┬────────────────────────────┘          │
└─────────────────────────┼──────────────────────────────────────┘
                          │
┌─────────────────────────▼──────────────────────────────────────┐
│                        Data Layer                               │
│  ┌──────────────┐  ┌───────────────────────────────────────┐   │
│  │ProfileStore  │  │              IndexedDB                 │   │
│  │  (Zustand)   │  │  ┌─────────┐ ┌─────────┐ ┌─────────┐  │   │
│  └──────────────┘  │  │Profiles │ │  Words  │ │  Cards  │  │   │
│                    │  └─────────┘ └─────────┘ └─────────┘  │   │
│                    │  ┌─────────────────────────────────┐  │   │
│                    │  │          ReviewLogs             │  │   │
│                    │  └─────────────────────────────────┘  │   │
│                    └───────────────────────────────────────┘   │
└────────────────────────────────────────────────────────────────┘
```

## 四层系统模型（对应 PRD）

### 1. Word 层（词汇事实层）

描述词汇的客观属性，与任何学习者无关。

```typescript
// 职责：词汇数据的存储与查询
// 不依赖其他层

interface WordLayer {
  // 查询
  getWord(id: string): Promise<Word | undefined>;
  getWordsByTag(tag: string): Promise<Word[]>;
  searchWords(query: string): Promise<Word[]>;
  
  // 词库管理
  importWords(words: Word[]): Promise<void>;
  getWordCount(): Promise<number>;
}
```

### 2. Profile 层（学习人格层）

管理学习者的配置与偏好，决定呈现策略。

```typescript
// 职责：用户档案管理、呈现策略决策
// 依赖：Word 层

interface ProfileLayer {
  // Profile 管理
  createProfile(name: string, type: ProfileType): Promise<Profile>;
  getProfile(id: string): Promise<Profile | undefined>;
  updateProfile(id: string, updates: Partial<Profile>): Promise<void>;
  deleteProfile(id: string): Promise<void>;
  
  // 呈现策略
  getDisplaySettings(profile: Profile): DisplaySettings;
  getSessionLimits(profile: Profile): SessionLimits;
}
```

### 3. Memory 层（记忆演化层）

管理记忆状态的演化，基于 FSRS 算法。

```typescript
// 职责：记忆调度、评分处理、状态更新
// 依赖：Profile 层、Word 层

interface MemoryLayer {
  // 卡片管理
  getCard(wordId: string, profileId: string): Promise<Card | undefined>;
  getDueCards(profileId: string, limit: number): Promise<Card[]>;
  getNewCards(profileId: string, limit: number): Promise<Card[]>;
  
  // 评分与调度
  gradeCard(card: Card, rating: Rating, signals?: BehaviorSignals): Promise<Card>;
  scheduleNext(card: Card): Date;
  
  // 统计
  getRetentionRate(profileId: string, days: number): Promise<number>;
}
```

### 4. AI Assist 层（认知增强层）— 后续实现

```typescript
// 职责：释义重写、记忆角度生成
// 依赖：Profile 层、Word 层
// 原则：仅在用户主动触发时介入

interface AIAssistLayer {
  rewriteDefinition(word: Word, profile: Profile): Promise<string>;
  generateMemoryTip(word: Word, profile: Profile): Promise<string>;
}
```

## 目录结构

```
src/
├── components/              # 通用 UI 组件
│   ├── ui/                  # 基础组件（Button, Card, Input...）
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── ProgressRing.tsx
│   │   └── index.ts
│   └── layout/              # 布局组件
│       ├── PageLayout.tsx
│       ├── Header.tsx
│       └── index.ts
│
├── features/                # 功能模块（按页面组织）
│   ├── dashboard/
│   │   ├── DashboardPage.tsx
│   │   ├── StatsCard.tsx
│   │   ├── ProfileSelector.tsx
│   │   └── index.ts
│   ├── study/
│   │   ├── StudyPage.tsx
│   │   ├── Flashcard.tsx
│   │   ├── FlashcardFront.tsx
│   │   ├── FlashcardBack.tsx
│   │   ├── RatingButtons.tsx
│   │   └── index.ts
│   ├── summary/
│   │   ├── SummaryPage.tsx
│   │   ├── SessionStats.tsx
│   │   └── index.ts
│   └── settings/
│       ├── SettingsPage.tsx
│       ├── ProfileSettings.tsx
│       ├── DataManagement.tsx
│       └── index.ts
│
├── hooks/                   # 自定义 Hooks
│   ├── useProfile.ts        # Profile 相关
│   ├── useStudyStats.ts     # 学习统计
│   ├── useStudySession.ts   # 学习会话
│   └── index.ts
│
├── services/                # 业务服务
│   ├── fsrs.ts              # FSRS 算法封装
│   ├── stats.ts             # 统计计算
│   ├── export.ts            # 数据导出导入
│   └── index.ts
│
├── db/                      # 数据库
│   ├── index.ts             # Dexie 实例
│   ├── schema.ts            # 表结构定义
│   └── seed.ts              # 初始数据
│
├── store/                   # 全局状态
│   └── useProfileStore.ts   # Profile 状态管理
│
├── types/                   # 类型定义
│   ├── profile.ts
│   ├── word.ts
│   ├── card.ts
│   ├── review.ts
│   └── index.ts
│
├── utils/                   # 工具函数
│   ├── cn.ts                # 类名合并
│   ├── format.ts            # 格式化
│   └── index.ts
│
├── App.tsx                  # 应用入口
├── main.tsx                 # 渲染入口
└── index.css                # 全局样式
```

## 数据流

### 学习会话流程

```
用户点击"开始学习"
        │
        ▼
┌───────────────────┐
│ useStudySession   │
│ 初始化会话        │
└────────┬──────────┘
         │
         ▼
┌───────────────────┐     ┌───────────────────┐
│ Memory Layer      │────▶│ 获取待复习卡片    │
│ getDueCards()     │     │ 获取新卡片        │
└────────┬──────────┘     └───────────────────┘
         │
         ▼
┌───────────────────┐
│ 混合队列          │
│ [due...] + [new...] │
└────────┬──────────┘
         │
         ▼
┌───────────────────┐
│ 展示卡片          │◀─────────────────┐
└────────┬──────────┘                  │
         │                             │
         ▼                             │
┌───────────────────┐                  │
│ 用户评分          │                  │
│ Again/Hard/Good/Easy                 │
└────────┬──────────┘                  │
         │                             │
         ▼                             │
┌───────────────────┐                  │
│ FSRS 计算下次复习 │                  │
│ 保存 ReviewLog    │                  │
└────────┬──────────┘                  │
         │                             │
         ▼                             │
    ┌────┴────┐                        │
    │ 还有卡片？ │─── Yes ─────────────┘
    └────┬────┘
         │ No
         ▼
┌───────────────────┐
│ 跳转结算页面      │
│ 显示学习统计      │
└───────────────────┘
```

## 状态管理策略

| 状态类型 | 存储位置 | 说明 |
|----------|----------|------|
| 当前 Profile | Zustand + LocalStorage | 跨页面持久化 |
| 学习会话状态 | React State (Hook) | 页面级别，离开清空 |
| 词汇/卡片数据 | IndexedDB | 持久化存储 |
| UI 临时状态 | React State | 组件级别 |

## 错误处理策略

```typescript
// 数据库操作统一错误处理
async function withErrorHandling<T>(
  operation: () => Promise<T>,
  fallback: T
): Promise<T> {
  try {
    return await operation();
  } catch (error) {
    console.error('Database operation failed:', error);
    // 可选：上报错误
    return fallback;
  }
}

// 使用示例
const cards = await withErrorHandling(
  () => db.cards.where('profileId').equals(profileId).toArray(),
  []
);
```
