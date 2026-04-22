# Architecture Overview

## Philosophy

This application follows a **clean, scalable, production-grade architecture** with these core principles:

1. **Separation of Concerns** - Clear boundaries between data, UI, and logic
2. **Type Safety** - Strict TypeScript throughout
3. **Performance First** - Optimized animations and minimal re-renders
4. **Scalability** - Easy to extend with new tenses or features
5. **Maintainability** - Clear structure and naming conventions

## Directory Structure Explained

```
english-tenses/
├── public/                    # Static assets
│   └── vite.svg              # Favicon
├── src/
│   ├── animations/           # Animation utilities
│   │   └── gsap/            # GSAP-specific animations
│   │       ├── pageTransitions.ts    # Page entry/exit
│   │       ├── textReveal.ts         # Text animations
│   │       ├── staggerFormula.ts     # Formula visualizer
│   │       └── scrollReveal.ts       # Scroll-triggered
│   │
│   ├── components/          # Shared UI components
│   │   └── ui/
│   │       ├── Button.tsx           # Reusable button
│   │       ├── Card.tsx             # Card container
│   │       ├── Container.tsx        # Page container
│   │       └── ThemeToggle.tsx      # Theme switcher
│   │
│   ├── core/                # Core application logic
│   │   └── theme/
│   │       └── ThemeContext.tsx     # Theme state management
│   │
│   ├── data/                # Application data
│   │   └── tenses.ts               # All 12 tenses
│   │
│   ├── modules/             # Feature modules
│   │   └── tense/
│   │       ├── components/
│   │       │   ├── TenseCard.tsx           # Grid card
│   │       │   ├── TenseDetail.tsx         # Detail page
│   │       │   ├── FormulaVisualizer.tsx   # Animated formula
│   │       │   └── ExampleBlock.tsx        # Examples section
│   │       └── types/
│   │           └── index.ts                # Type exports
│   │
│   ├── pages/               # Route pages
│   │   ├── Home.tsx                # Landing page
│   │   └── TensePage.tsx           # Tense detail page
│   │
│   ├── App.tsx              # Root component
│   ├── main.tsx             # Entry point
│   ├── index.css            # Global styles
│   └── vite-env.d.ts        # Vite types
│
├── index.html               # HTML template
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript config
├── vite.config.ts           # Vite config
├── tailwind.config.js       # Tailwind config
├── postcss.config.js        # PostCSS config
└── .eslintrc.cjs           # ESLint config
```

## Layer Architecture

### 1. Data Layer (`src/data/`)

**Purpose:** Single source of truth for application data

**Key Files:**
- `tenses.ts` - All 12 tenses with complete information

**Design:**
- Strongly typed with TypeScript interfaces
- Immutable data structure
- Easy to extend or modify

**Example:**
```typescript
export interface Tense {
  id: string;
  name: string;
  formula: string;
  breakdown: TenseBreakdown;
  explanation: string;
  examples: string[];
  usageNotes: string[];
}
```

### 2. Core Layer (`src/core/`)

**Purpose:** Application-wide utilities and context

**Key Files:**
- `theme/ThemeContext.tsx` - Theme state management

**Features:**
- React Context for theme
- localStorage persistence
- No prop drilling

### 3. Animation Layer (`src/animations/`)

**Purpose:** Centralized animation logic

**Strategy:**
- GSAP for complex animations
- Reusable animation functions
- Performance optimized

**Key Animations:**
- `pageTransitions` - Smooth page entry
- `staggerFormula` - Formula breakdown animation
- `scrollReveal` - Scroll-triggered reveals
- `textReveal` - Text stagger effects

### 4. Component Layer

#### Shared Components (`src/components/ui/`)

**Purpose:** Reusable UI primitives

Components:
- `Button` - Interactive button with Framer Motion
- `Card` - Container with consistent styling
- `Container` - Page width container
- `ThemeToggle` - Theme switcher

**Design Principles:**
- Composition over inheritance
- Props for customization
- Consistent API

#### Module Components (`src/modules/tense/`)

**Purpose:** Feature-specific components

Components:
- `TenseCard` - Displays tense in grid
- `TenseDetail` - Full tense information
- `FormulaVisualizer` - Animated formula breakdown
- `ExampleBlock` - Examples with scroll reveal

**Design Principles:**
- Single responsibility
- Encapsulated logic
- Reusable within module

### 5. Page Layer (`src/pages/`)

**Purpose:** Route-level components

Pages:
- `Home` - Landing page with tense grid
- `TensePage` - Individual tense detail

**Responsibilities:**
- Data fetching (from static data)
- Layout composition
- Route-specific logic

## State Management

### Theme State

**Implementation:** React Context + localStorage

```typescript
ThemeProvider
  ↓
useTheme() hook
  ↓
Components
```

**Why Context?**
- Simple for single state
- No external dependencies
- Built-in React solution

### Navigation State

**Implementation:** React Router

```typescript
BrowserRouter
  ↓
Routes
  ↓
Route components
```

**Why React Router?**
- Standard solution
- Client-side routing
- Clean URLs

## Animation Architecture

### GSAP Strategy

**Core Principle:** Centralized, reusable animation functions

**Pattern:**
```typescript
// Define animation
export const myAnimation = (element: HTMLElement) => {
  gsap.to(element, { /* ... */ });
};

// Use in component
useEffect(() => {
  myAnimation(ref.current);
}, []);
```

**Benefits:**
- Testable
- Reusable
- Maintainable
- Performance optimized

### Framer Motion Strategy

**Core Principle:** Declarative micro-interactions

**Pattern:**
```typescript
<motion.div
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
>
  {children}
</motion.div>
```

**Use Cases:**
- Hover effects
- Tap feedback
- Simple transitions

## Styling Architecture

### Tailwind CSS + CSS Variables

**Strategy:** Utility classes reference CSS variables

```css
/* CSS Variables */
:root {
  --bg: #ffffff;
  --text: #0f172a;
}

/* Tailwind classes */
.bg-[var(--bg)]
.text-[var(--text)]
```

**Benefits:**
- Theme switching without class changes
- Consistent design system
- Fast development

### Design Tokens

**Colors:**
- `--bg` - Background
- `--text` - Text
- `--card` - Card background
- `--border` - Borders
- `--accent` - Primary color

**Usage:**
```typescript
className="bg-[var(--bg)] text-[var(--text)]"
```

## Type System

### Strict TypeScript

**Configuration:**
```json
{
  "strict": true,
  "noUnusedLocals": true,
  "noUnusedParameters": true
}
```

**Benefits:**
- Catch errors at compile time
- Better IDE support
- Self-documenting code

### Type Organization

**Pattern:**
```typescript
// Define in data file
export interface Tense { /* ... */ }

// Re-export in module
export type { Tense } from '@/data/tenses';

// Use in components
import { Tense } from '@/modules/tense/types';
```

## Performance Optimizations

### 1. Code Splitting

**Implementation:** React Router + Vite

- Automatic route-based splitting
- Lazy loading
- Smaller initial bundle

### 2. Animation Performance

**Strategies:**
- GPU acceleration (GSAP)
- IntersectionObserver for scroll
- Minimal re-renders
- Reusable timelines

### 3. React Optimizations

**Techniques:**
- Functional components
- Minimal state
- Proper dependency arrays
- No unnecessary re-renders

## Scalability Considerations

### Adding New Features

**Example: Adding Exercises**

1. Create data structure:
```typescript
// src/data/exercises.ts
export interface Exercise { /* ... */ }
```

2. Create module:
```
src/modules/exercise/
  ├── components/
  ├── types/
  └── animations/
```

3. Add routes:
```typescript
<Route path="/exercise/:id" element={<ExercisePage />} />
```

### Adding New Tenses

**Process:**
1. Add to `src/data/tenses.ts`
2. No code changes needed
3. Automatic routing and UI

### Internationalization (Future)

**Preparation:**
- Separate data from UI
- Use translation keys
- Add i18n library

## Testing Strategy (Future)

### Unit Tests
- Animation utilities
- Helper functions
- Type guards

### Component Tests
- UI components
- User interactions
- Accessibility

### E2E Tests
- Navigation flows
- Theme switching
- Animation completion

## Deployment Architecture

### Static Site Generation

**Build Output:**
```
dist/
  ├── index.html
  ├── assets/
  │   ├── index-[hash].js
  │   └── index-[hash].css
  └── vite.svg
```

**Hosting Options:**
- Vercel (recommended)
- Netlify
- GitHub Pages
- Any static host

### Environment Variables

**Pattern:**
```typescript
const API_URL = import.meta.env.VITE_API_URL;
```

**Usage:**
- Feature flags
- API endpoints
- Analytics IDs

## Security Considerations

### XSS Prevention

**Strategies:**
- React's built-in escaping
- No `dangerouslySetInnerHTML`
- Sanitize user input (if added)

### Dependency Security

**Practices:**
- Regular updates
- Audit with `npm audit`
- Minimal dependencies

## Accessibility

### Current Implementation

- Semantic HTML
- ARIA labels on interactive elements
- Keyboard navigation
- Color contrast (WCAG AA)

### Future Enhancements

- Screen reader testing
- Focus management
- Reduced motion support

## Monitoring & Analytics (Future)

### Performance Monitoring

**Metrics:**
- First Contentful Paint
- Time to Interactive
- Animation frame rate

### User Analytics

**Events:**
- Page views
- Tense selections
- Theme switches

## Conclusion

This architecture provides:

✅ Clean separation of concerns
✅ Type safety throughout
✅ Performance optimizations
✅ Easy scalability
✅ Maintainable codebase
✅ Professional animations
✅ Production-ready code

The structure supports growth from 12 tenses to a comprehensive English learning platform.
