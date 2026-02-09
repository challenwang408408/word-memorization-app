# 数据模型定义

## 概述

系统使用 IndexedDB 作为本地存储，通过 Dexie.js 进行操作。数据分为四个主要实体：

- **Profile**：学习人格（用户档案）
- **Word**：词汇（客观数据）
- **Card**：卡片（记忆状态）
- **ReviewLog**：复习日志（学习记录）

## 实体关系图

```
┌─────────────────┐         ┌─────────────────┐
│     Profile     │         │      Word       │
├─────────────────┤         ├─────────────────┤
│ id (PK)         │         │ id (PK)         │
│ name            │         │ spelling        │
│ type            │         │ phonetic        │
│ fsrsParams      │         │ definitions[]   │
│ displaySettings │         │ examples[]      │
│ maxWords        │         │ tags[]          │
│ maxMinutes      │         └────────┬────────┘
│ createdAt       │                  │
└────────┬────────┘                  │
         │                           │
         │ 1:N                       │ 1:N
         │                           │
         ▼                           ▼
┌─────────────────────────────────────────────┐
│                    Card                      │
├─────────────────────────────────────────────┤
│ id (PK, auto)                               │
│ wordId (FK) ────────────────────────────────┘
│ profileId (FK) ─────────────────────────────┘
│ state                                        │
│ difficulty                                   │
│ stability                                    │
│ due                                          │
│ reps                                         │
│ lapses                                       │
│ lastReview                                   │
└────────┬────────────────────────────────────┘
         │
         │ 1:N
         ▼
┌─────────────────────────────────────────────┐
│                  ReviewLog                   │
├─────────────────────────────────────────────┤
│ id (PK, auto)                               │
│ cardId (FK)                                 │
│ profileId (FK)                              │
│ rating                                      │
│ elapsedMs                                   │
│ behaviorSignals                             │
│ scheduledDays                               │
│ reviewTime                                  │
└─────────────────────────────────────────────┘
```

## 类型定义

### Profile（学习人格）

```typescript
// types/profile.ts

import type { FSRSParameters } from 'ts-fsrs';

/** 人格类型 */
export type ProfileType = 'adult' | 'child';

/** 显示设置 */
export interface DisplaySettings {
  /** 是否显示音标 */
  showPhonetic: boolean;
  /** 最大显示释义数量 */
  maxDefinitions: number;
  /** 是否显示英文释义 */
  showEnglishDefinition: boolean;
  /** 例句是否高亮单词 */
  highlightWordInExample: boolean;
  /** 字体大小级别：1=正常, 2=大, 3=特大 */
  fontSizeLevel: 1 | 2 | 3;
}

/** 学习人格 */
export interface Profile {
  /** 唯一标识（UUID） */
  id: string;
  /** 名称 */
  name: string;
  /** 类型：成人/儿童 */
  type: ProfileType;
  /** FSRS 算法参数 */
  fsrsParams: FSRSParameters;
  /** 显示设置 */
  displaySettings: DisplaySettings;
  /** 单次学习最大单词数 */
  maxWordsPerSession: number;
  /** 单次学习最大分钟数 */
  maxMinutesPerSession: number;
  /** 每日新词上限 */
  dailyNewWordsLimit: number;
  /** 创建时间（时间戳） */
  createdAt: number;
}

/** 成人默认显示设置 */
export const adultDisplaySettings: DisplaySettings = {
  showPhonetic: true,
  maxDefinitions: 3,
  showEnglishDefinition: true,
  highlightWordInExample: true,
  fontSizeLevel: 1,
};

/** 儿童默认显示设置 */
export const childDisplaySettings: DisplaySettings = {
  showPhonetic: true,
  maxDefinitions: 1,
  showEnglishDefinition: false,
  highlightWordInExample: false,
  fontSizeLevel: 3,
};
```

### Word（词汇）

```typescript
// types/word.ts

/** 词性 */
export type PartOfSpeech = 
  | 'n.'      // 名词
  | 'v.'      // 动词
  | 'adj.'    // 形容词
  | 'adv.'    // 副词
  | 'prep.'   // 介词
  | 'conj.'   // 连词
  | 'pron.'   // 代词
  | 'interj.' // 感叹词
  | 'art.'    // 冠词
  | 'num.';   // 数词

/** 释义 */
export interface Definition {
  /** 词性 */
  pos: PartOfSpeech;
  /** 中文释义 */
  cn: string;
  /** 英文释义（可选，儿童模式不显示） */
  en?: string;
}

/** 例句 */
export interface Example {
  /** 英文例句 */
  en: string;
  /** 中文翻译 */
  cn: string;
}

/** 词汇 */
export interface Word {
  /** 唯一标识（UUID） */
  id: string;
  /** 拼写 */
  spelling: string;
  /** 音标（美式） */
  phonetic: string;
  /** 释义列表 */
  definitions: Definition[];
  /** 例句列表 */
  examples: Example[];
  /** 标签（用于分类、难度等） */
  tags: string[];
}
```

### Card（卡片）

```typescript
// types/card.ts

import type { Card as FSRSCard, State } from 'ts-fsrs';

/** 
 * 卡片状态（继承自 FSRS）
 * - New: 新卡片
 * - Learning: 学习中
 * - Review: 复习
 * - Relearning: 重新学习
 */
export { State } from 'ts-fsrs';

/** 卡片（扩展 FSRS Card） */
export interface Card extends FSRSCard {
  /** 自增主键 */
  id?: number;
  /** 关联的单词 ID */
  wordId: string;
  /** 所属 Profile ID */
  profileId: string;
}

/**
 * 卡片包含以下 FSRS 字段：
 * - due: Date          下次复习时间
 * - stability: number  稳定性
 * - difficulty: number 难度
 * - elapsed_days: number 距上次复习的天数
 * - scheduled_days: number 计划间隔天数
 * - reps: number       复习次数
 * - lapses: number     遗忘次数
 * - state: State       状态
 * - last_review?: Date 上次复习时间
 */
```

### ReviewLog（复习日志）

```typescript
// types/review.ts

import type { ReviewLog as FSRSReviewLog, Rating } from 'ts-fsrs';

/**
 * 评分（继承自 FSRS）
 * - Again: 1 - 完全忘记
 * - Hard: 2 - 困难
 * - Good: 3 - 记住了
 * - Easy: 4 - 简单
 */
export { Rating } from 'ts-fsrs';

/** 行为信号（用于儿童模式的多信号融合） */
export interface BehaviorSignals {
  /** 翻面后查看时间（毫秒） */
  viewDurationMs: number;
  /** 播放发音次数 */
  audioPlayCount: number;
  /** 是否触发了 AI 助手 */
  aiAssistTriggered: boolean;
}

/** 复习日志（扩展 FSRS ReviewLog） */
export interface ReviewLog extends FSRSReviewLog {
  /** 自增主键 */
  id?: number;
  /** 关联的卡片 ID */
  cardId: number;
  /** 所属 Profile ID */
  profileId: string;
  /** 行为信号（可选） */
  behaviorSignals?: BehaviorSignals;
}

/**
 * ReviewLog 包含以下 FSRS 字段：
 * - rating: Rating       评分
 * - state: State         评分时的状态
 * - due: Date           评分时的到期时间
 * - stability: number    评分时的稳定性
 * - difficulty: number   评分时的难度
 * - elapsed_days: number 距上次复习的天数
 * - last_elapsed_days: number 上次的间隔天数
 * - scheduled_days: number 计划的下次间隔
 * - review: Date         复习时间
 */
```

## 数据库 Schema

```typescript
// db/schema.ts

import Dexie, { type Table } from 'dexie';
import type { Profile, Word, Card, ReviewLog } from '../types';

export class MemoWordDB extends Dexie {
  profiles!: Table<Profile, string>;
  words!: Table<Word, string>;
  cards!: Table<Card, number>;
  reviewLogs!: Table<ReviewLog, number>;

  constructor() {
    super('MemoWordDB');
    
    this.version(1).stores({
      // Profile: 主键为 id
      profiles: 'id',
      
      // Word: 主键为 id，索引 spelling 和 tags
      words: 'id, spelling, *tags',
      
      // Card: 自增主键，复合索引优化查询
      cards: '++id, wordId, profileId, [profileId+state], [profileId+due]',
      
      // ReviewLog: 自增主键，索引用于统计查询
      reviewLogs: '++id, cardId, profileId, reviewTime, [profileId+reviewTime]'
    });
  }
}

export const db = new MemoWordDB();
```

## 索引设计说明

| 表 | 索引 | 用途 |
|-----|------|------|
| words | spelling | 按拼写搜索单词 |
| words | *tags | 多值索引，按标签筛选 |
| cards | [profileId+state] | 查询某用户特定状态的卡片 |
| cards | [profileId+due] | 查询某用户待复习的卡片 |
| reviewLogs | [profileId+reviewTime] | 统计某用户某时间段的学习记录 |

## 默认值

### Profile 默认值

```typescript
// 成人 Profile 默认值
const adultProfileDefaults = {
  maxWordsPerSession: 30,
  maxMinutesPerSession: 30,
  dailyNewWordsLimit: 20,
  displaySettings: adultDisplaySettings,
};

// 儿童 Profile 默认值
const childProfileDefaults = {
  maxWordsPerSession: 10,
  maxMinutesPerSession: 10,
  dailyNewWordsLimit: 5,
  displaySettings: childDisplaySettings,
};
```

### FSRS 默认参数

```typescript
import { generatorParameters } from 'ts-fsrs';

// 使用 ts-fsrs 的默认参数生成器
export const defaultFSRSParams = generatorParameters();

/**
 * 默认参数值：
 * {
 *   request_retention: 0.9,      // 目标记忆率 90%
 *   maximum_interval: 36500,     // 最大间隔 100 年
 *   w: [0.4, 0.6, 2.4, ...],    // 权重参数
 *   enable_fuzz: true,           // 启用模糊
 *   enable_short_term: true,     // 启用短期记忆
 * }
 */
```

## 数据迁移策略

当数据模型变更时，使用 Dexie 的版本升级机制：

```typescript
this.version(2).stores({
  // 新的索引定义
}).upgrade(tx => {
  // 数据迁移逻辑
  return tx.table('profiles').toCollection().modify(profile => {
    // 为旧数据添加新字段的默认值
    if (!profile.displaySettings) {
      profile.displaySettings = profile.type === 'adult' 
        ? adultDisplaySettings 
        : childDisplaySettings;
    }
  });
});
```
