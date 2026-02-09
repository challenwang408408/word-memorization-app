# 技术栈说明

> 版本选择原则：优先使用稳定的 LTS 版本，确保长期可维护性

## 运行环境

| 组件 | 版本 | 说明 |
|------|------|------|
| Node.js | 20.x LTS | 长期支持版本，2026年4月前持续维护 |
| npm | 10.x | 随 Node.js 20 附带 |

## 核心框架

| 依赖 | 版本 | 用途 |
|------|------|------|
| React | ^18.2.0 | UI 框架，稳定版本 |
| React DOM | ^18.2.0 | React DOM 渲染 |
| React Router DOM | ^6.22.0 | 路由管理 |
| TypeScript | ~5.5.0 | 类型系统 |

## 构建工具

| 依赖 | 版本 | 用途 |
|------|------|------|
| Vite | ^5.4.0 | 构建工具，比 7.x 更稳定 |
| @vitejs/plugin-react | ^4.3.0 | React 支持插件 |
| vite-plugin-pwa | ^0.20.0 | PWA 支持 |

## 样式方案

| 依赖 | 版本 | 用途 |
|------|------|------|
| Tailwind CSS | ^3.4.0 | 原子化 CSS |
| PostCSS | ^8.4.0 | CSS 处理 |
| Autoprefixer | ^10.4.0 | 浏览器前缀 |
| clsx | ^2.1.0 | 条件类名 |
| tailwind-merge | ^2.3.0 | Tailwind 类名合并 |

## 数据存储

| 依赖 | 版本 | 用途 |
|------|------|------|
| Dexie | ^4.0.0 | IndexedDB 封装 |
| zustand | ^4.5.0 | 状态管理 |

## 记忆算法

| 依赖 | 版本 | 用途 |
|------|------|------|
| ts-fsrs | ^4.0.0 | FSRS 间隔重复算法 |

## 工具库

| 依赖 | 版本 | 用途 |
|------|------|------|
| date-fns | ^3.6.0 | 日期处理 |
| uuid | ^9.0.0 | UUID 生成 |
| lucide-react | ^0.400.0 | 图标库 |

## 开发工具

| 依赖 | 版本 | 用途 |
|------|------|------|
| ESLint | ^8.57.0 | 代码检查 |
| @typescript-eslint/parser | ^7.0.0 | TypeScript ESLint |
| Vitest | ^1.6.0 | 单元测试 |
| @testing-library/react | ^15.0.0 | React 测试工具 |

## package.json 模板

```json
{
  "name": "memo-word",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext ts,tsx",
    "test": "vitest"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.22.0",
    "dexie": "^4.0.0",
    "zustand": "^4.5.0",
    "ts-fsrs": "^4.0.0",
    "date-fns": "^3.6.0",
    "uuid": "^9.0.0",
    "lucide-react": "^0.400.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.3.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@types/uuid": "^9.0.0",
    "@vitejs/plugin-react": "^4.3.0",
    "autoprefixer": "^10.4.0",
    "eslint": "^8.57.0",
    "postcss": "^8.4.0",
    "tailwindcss": "^3.4.0",
    "typescript": "~5.5.0",
    "vite": "^5.4.0",
    "vite-plugin-pwa": "^0.20.0",
    "vitest": "^1.6.0",
    "@testing-library/react": "^15.0.0"
  }
}
```

## 浏览器兼容性

| 浏览器 | 最低版本 |
|--------|----------|
| Chrome | 90+ |
| Firefox | 90+ |
| Safari | 15+ |
| Edge | 90+ |

## 为什么选择这些版本？

### React 18.2 而非 19.x
- React 19 仍在快速迭代，API 可能变化
- 18.2 是经过充分验证的稳定版本
- 生态系统（测试库、UI 库）对 18.x 支持更完善

### Vite 5.4 而非 7.x
- Vite 7 是 2025 年底发布的新大版本
- 5.4 经过大量生产环境验证
- 插件生态系统更成熟

### TypeScript 5.5 而非 5.9
- 5.5 是 2024 年的稳定版本
- 与选择的 ESLint 和 Vite 版本兼容性更好

### Dexie 4.0 而非更新版本
- 4.0 是 IndexedDB 封装的成熟方案
- API 稳定，文档完善
- 社区活跃，问题解决方案丰富
