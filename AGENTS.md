# AGENTS.md - Development Guide

## Build/Lint/Test Commands

### Available Commands
- `npm run dev` - Start Vite dev server with HMR at http://localhost:5173
- `npm run build` - TypeScript check (`tsc -b`) + production build to `dist/`
- `npm run lint` - Run ESLint on all TypeScript files
- `npm run preview` - Preview production build locally

### Testing
No test framework is currently configured. To add testing:

1. Install dependencies: `npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event`
2. Add to package.json scripts: `"test": "vitest"`, `"test:ui": "vitest --ui"`
3. Create `vitest.config.ts` setup file
4. Run single test: `npm test -- path/to/test.spec.ts`
5. Run all tests: `npm test`
6. Run tests with coverage: `npm test -- --coverage`

## Code Style Guidelines

### React Components
- Use functional components with hooks only (no class components)
- PascalCase component names: `Gallery.tsx`, `Navbar.tsx`
- Default export for main components: `export default function ComponentName() {}`
- Prefer `useState` for local state, `useLocation` from react-router-dom for routing
- Early returns and conditional rendering for cleaner code
- React 19 features available (new hooks, compiler-ready)

### TypeScript Conventions
- Strict mode enabled in `tsconfig.app.json`
- Use `interface` for object shapes: `interface Artwork { id: number; title: string }`
- Type constants explicitly: `const artworks: Artwork[] = [...]`
- Null safety: use optional chaining `?.` and nullish coalescing `??`
- Explicit assertions with `!` only when null safety is guaranteed
- `noUnusedLocals` and `noUnusedParameters` enforced - remove unused code

### Import Organization
- Group imports in order: React imports → third-party → local
- Use explicit file extensions: `import './Component.css'`, `import App from './App.tsx'`
- Destructure imports from libraries: `{ Link, useLocation } from 'react-router-dom'`
- Relative imports for local modules: `import Navbar from '../components/Navbar'`

### CSS Styling
- Component-scoped CSS: `Component.tsx` + `Component.css` in same directory
- Import CSS at top of component: `import './Component.css'`
- kebab-case for CSS classes: `.navbar`, `.gallery-grid`, `.hero-content`
- BEM-like naming for nested elements: `.card-preview`, `.card-author`, `.modal-close`
- Avoid inline styles except for dynamic values
- Use CSS classes for styling, avoid element selectors when possible

### Naming Conventions
- Components: PascalCase (`Home`, `Gallery`, `Navbar`)
- Variables/Functions: camelCase (`selectedStyle`, `filterWorks`, `handleClick`)
- Constants: camelCase for arrays/objects (`artworks`, `featuredWorks`)
- CSS Classes: kebab-case (`.style-filter`, `.work-card`, `.modal-overlay`)
- File Names: PascalCase for components, lowercase for utilities

### Error Handling
- Use try-catch for async operations
- Provide user-friendly error messages
- Log errors appropriately without exposing sensitive data
- Handle null/undefined states in UI with fallbacks

### ESLint Configuration
- Base: `typescript-eslint` recommended rules
- React Hooks: `eslint-plugin-react-hooks`
- React Refresh: `eslint-plugin-react-refresh` for HMR
- Files matched: `**/*.{ts,tsx}`
- Global ignores: `dist/`

## Project Context

### Domain: Chinese Calligraphy (墨韵书法)
- UI content in Chinese: 首页, 作品欣赏, 书法名家, 书法练习
- Script types: 篆书, 隶书, 楷书, 行书, 草书
- Dynasty labels: 东晋, 唐代, 北宋, 东汉

### Architecture
- React Router DOM v7 for client-side routing
- Routes: `/` (Home), `/gallery` (Gallery), `/masters` (Masters), `/practice` (Practice)
- Navbar highlights active route using `useLocation().pathname`

### File Structure
- `src/components/` - Reusable components (Navbar, etc.)
- `src/pages/` - Route-based page components
- `src/assets/` - Static images and resources
- `public/` - Static assets served directly

### Component Patterns
- Modal dialogs: overlay + content div with `onClick={e => e.stopPropagation()}`
- Filter controls: button array with active state styling
- Card layouts: preview + content structure for galleries
- Data: Static arrays for artworks, masters, script types

### Development Workflow
1. Run `npm run dev` for development
2. Make changes to components/pages
3. Run `npm run lint` before committing
4. Run `npm run build` to verify production build
5. Keep components small and focused
6. Use TypeScript interfaces for data structures
