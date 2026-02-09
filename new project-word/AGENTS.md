# AGENTS.md - AI Coding Agent Guidelines

> Guidelines for AI agents working on MemoWord (背单词系统)

## Project Overview

MemoWord is a local-first vocabulary memorization system using FSRS algorithm. It supports Adult/Child profiles with differentiated UI experiences. Built with React + TypeScript + Vite + Tailwind CSS + IndexedDB (Dexie).

## Build & Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Type check
tsc -b

# Lint
npm run lint

# Run all tests
npm run test

# Run single test file
npm run test -- src/services/fsrs.test.ts

# Run tests matching pattern
npm run test -- --grep "FSRS"

# Run tests in watch mode
npm run test -- --watch

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── ui/           # Base components (Button, Card, Input)
│   ├── layout/       # Layout components (PageLayout, Header)
│   └── design/       # Design system components
├── features/         # Page modules
│   ├── dashboard/    # Home page
│   ├── study/        # Learning page (Flashcard, RatingButtons)
│   ├── summary/      # Session summary page
│   └── settings/     # Settings page
├── hooks/            # Custom React hooks
├── services/         # Business logic (fsrs.ts, stats.ts, export.ts)
├── db/               # Dexie database (schema.ts, seed.ts)
├── store/            # Zustand stores
├── types/            # TypeScript type definitions
└── utils/            # Utility functions
```

## Code Style Guidelines

### TypeScript

- **Strict mode enabled** - no `any`, no `@ts-ignore`, no `@ts-expect-error`
- Use `interface` for object shapes, `type` for unions/primitives
- Export types from `types/index.ts` for unified imports
- Use `type` imports: `import type { Profile } from '@/types'`

### Naming Conventions

| Element | Convention | Example |
|---------|------------|---------|
| Components | PascalCase | `Flashcard.tsx`, `RatingButtons.tsx` |
| Hooks | camelCase with `use` prefix | `useStudySession.ts` |
| Services | camelCase | `fsrs.ts`, `stats.ts` |
| Types | PascalCase | `Profile`, `DisplaySettings` |
| Constants | SCREAMING_SNAKE_CASE | `MAX_WORDS_PER_SESSION` |
| Functions | camelCase | `getDueCards`, `gradeCard` |

### File Organization

- One component per file
- Co-locate tests: `Component.tsx` → `Component.test.tsx`
- Feature modules export via `index.ts`
- Keep files < 300 lines; split if larger

### Imports Order

```typescript
// 1. React/external libraries
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// 2. Internal absolute imports (@/)
import type { Profile, Card } from '@/types';
import { db } from '@/db';
import { useProfileStore } from '@/store/useProfileStore';

// 3. Relative imports
import { Flashcard } from './Flashcard';
import styles from './StudyPage.module.css';
```

### React Components

```typescript
// Prefer function components with explicit return type
export function StudyPage(): JSX.Element {
  // hooks first
  const [isFlipped, setIsFlipped] = useState(false);
  
  // derived state
  const canRate = isFlipped;
  
  // handlers
  const handleFlip = () => setIsFlipped(true);
  
  // render
  return <div>...</div>;
}

// Props interface above component
interface FlashcardProps {
  word: Word;
  isFlipped: boolean;
  onFlip: () => void;
}
```

### Styling (Tailwind CSS)

- Use Tailwind utility classes exclusively
- Use `clsx` + `tailwind-merge` for conditional classes
- Follow Design System in `docs/DESIGN_SYSTEM.md`
- Apple HIG-inspired: glassmorphism, spring animations, semantic colors

```typescript
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

// Usage
<button className={cn(
  'rounded-full px-4 py-2',
  isPrimary && 'bg-blue-500 text-white',
  isDisabled && 'opacity-50 cursor-not-allowed'
)} />
```

### Error Handling

```typescript
// Use wrapper for database operations
async function withErrorHandling<T>(
  operation: () => Promise<T>,
  fallback: T
): Promise<T> {
  try {
    return await operation();
  } catch (error) {
    console.error('Operation failed:', error);
    return fallback;
  }
}

// Never swallow errors silently - always log
// Provide user-friendly fallbacks for UI
```

### State Management

| State Type | Storage | Usage |
|------------|---------|-------|
| Current Profile | Zustand + localStorage | Cross-page persistence |
| Study Session | React useState | Page-level, cleared on exit |
| Word/Card Data | IndexedDB (Dexie) | Persistent storage |
| UI Temp State | React useState | Component-level |

## Key Types Reference

```typescript
// Profile types
type ProfileType = 'adult' | 'child';

// FSRS Rating (1-4)
import { Rating } from 'ts-fsrs';
// Rating.Again = 1, Rating.Hard = 2, Rating.Good = 3, Rating.Easy = 4

// Card State
import { State } from 'ts-fsrs';
// State.New, State.Learning, State.Review, State.Relearning
```

## Database Tables

| Table | Primary Key | Key Indexes |
|-------|-------------|-------------|
| profiles | id (UUID) | - |
| words | id (UUID) | spelling, *tags |
| cards | id (auto) | [profileId+state], [profileId+due] |
| reviewLogs | id (auto) | [profileId+reviewTime] |

## Testing Guidelines

- Use Vitest + @testing-library/react
- Test file naming: `*.test.ts` or `*.test.tsx`
- Mock IndexedDB with fake-indexeddb
- Test FSRS scheduling logic thoroughly

## Important Constraints

1. **Local-first**: No cloud sync, all data in IndexedDB
2. **Profile Isolation**: Each profile's data is completely separate
3. **No AI auto-intervention**: AI Assist only triggers on user action
4. **Privacy**: No tracking, no analytics, exportable data
5. **Performance**: First paint < 1.5s, card flip < 100ms

## Profile Differences

| Setting | Adult | Child |
|---------|-------|-------|
| Max words/session | 30 | 10 |
| Max minutes/session | 30 | 10 |
| Show English definitions | ✅ | ❌ |
| Font size level | 1 | 3 |
| Max definitions shown | 3 | 1 |

## Documentation

- `docs/PRD.md` - Product requirements
- `docs/ARCHITECTURE.md` - System architecture
- `docs/DATA_MODEL.md` - Database schema & types
- `docs/DESIGN_SYSTEM.md` - UI/UX guidelines (Apple HIG style)
- `docs/DEVELOPMENT_PHASES.md` - Implementation roadmap
- `docs/ACCEPTANCE_CRITERIA.md` - Testing checklist
