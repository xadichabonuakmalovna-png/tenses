# Quick Reference Guide

## Common Tasks

### Start Development
```bash
npm install
npm run dev
```

### Build for Production
```bash
npm run build
npm run preview  # Test production build
```

### Add a New Tense
Edit `src/data/tenses.ts`:
```typescript
{
  id: 'my-tense',
  name: 'My Tense',
  formula: 'Subject + ...',
  breakdown: {
    subject: '...',
    auxiliary: '...',
    verb: '...'
  },
  explanation: '...',
  examples: ['...'],
  usageNotes: ['...']
}
```

### Create a New Component
```typescript
// src/components/ui/MyComponent.tsx
interface MyComponentProps {
  // props
}

export const MyComponent = ({ }: MyComponentProps) => {
  return (
    <div className="bg-[var(--card)] text-[var(--text)]">
      {/* content */}
    </div>
  );
};
```

### Add GSAP Animation
```typescript
// src/animations/gsap/myAnimation.ts
import gsap from 'gsap';

export const myAnimation = (element: HTMLElement | null) => {
  if (!element) return;
  
  gsap.to(element, {
    opacity: 1,
    duration: 0.8,
    ease: 'power3.out'
  });
};

// Use in component
import { useEffect, useRef } from 'react';
import { myAnimation } from '@/animations/gsap/myAnimation';

const ref = useRef<HTMLDivElement>(null);

useEffect(() => {
  myAnimation(ref.current);
}, []);
```

### Add Framer Motion Interaction
```typescript
import { motion } from 'framer-motion';

<motion.div
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Content
</motion.div>
```

### Use Theme Colors
```typescript
// Always use CSS variables
className="bg-[var(--bg)] text-[var(--text)] border-[var(--border)]"

// Available variables:
// --bg          Background
// --text        Text color
// --card        Card background
// --border      Border color
// --accent      Primary color
// --accent-hover Hover state
```

### Access Theme State
```typescript
import { useTheme } from '@/core/theme/ThemeContext';

const { theme, toggleTheme } = useTheme();
// theme: 'light' | 'dark'
// toggleTheme: () => void
```

### Add a New Route
```typescript
// src/App.tsx
<Route path="/my-route" element={<MyPage />} />
```

### Navigate Programmatically
```typescript
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();
navigate('/tense/simple-present');
```

### Get Route Parameters
```typescript
import { useParams } from 'react-router-dom';

const { id } = useParams<{ id: string }>();
```

## File Locations

| What | Where |
|------|-------|
| Tense data | `src/data/tenses.ts` |
| Theme system | `src/core/theme/ThemeContext.tsx` |
| UI components | `src/components/ui/` |
| GSAP animations | `src/animations/gsap/` |
| Pages | `src/pages/` |
| Global styles | `src/index.css` |
| Tailwind config | `tailwind.config.js` |

## CSS Variables Reference

```css
/* Light Mode */
--bg: #ffffff
--text: #0f172a
--card: #f8fafc
--border: #e2e8f0
--accent: #3b82f6
--accent-hover: #2563eb

/* Dark Mode */
--bg: #020617
--text: #e2e8f0
--card: #0f172a
--border: #1e293b
--accent: #60a5fa
--accent-hover: #3b82f6
```

## Import Aliases

```typescript
import { Component } from '@/components/ui/Component';
import { tenses } from '@/data/tenses';
import { useTheme } from '@/core/theme/ThemeContext';
```

`@/` = `src/`

## Animation Timing Reference

```typescript
// Page transitions
duration: 0.8
stagger: 0.1
ease: 'power3.out'

// Formula visualizer
duration: 0.6
stagger: 0.2
ease: 'back.out(1.2)'

// Scroll reveal
duration: 0.8
ease: 'power3.out'

// Text reveal
duration: 0.6
stagger: 0.05
ease: 'power2.out'
```

## Common Tailwind Classes

```typescript
// Layout
"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"  // Container
"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"  // Grid

// Card
"bg-[var(--card)] border border-[var(--border)] rounded-xl p-6"

// Button
"px-6 py-3 rounded-lg font-medium"

// Text
"text-4xl md:text-5xl font-bold"  // Heading
"text-lg leading-relaxed"  // Body

// Spacing
"space-y-4"  // Vertical spacing
"gap-4"  // Grid/flex gap
```

## TypeScript Patterns

### Component Props
```typescript
interface MyComponentProps {
  title: string;
  onClick?: () => void;
  className?: string;
  children?: ReactNode;
}
```

### Refs
```typescript
const ref = useRef<HTMLDivElement>(null);
```

### State
```typescript
const [value, setValue] = useState<string>('');
```

## Debugging

### Check Theme
```javascript
// Browser console
localStorage.getItem('theme')
document.documentElement.classList
```

### Check GSAP
```javascript
// Browser console
gsap.version
```

### TypeScript Errors
```bash
npx tsc --noEmit
```

### Lint
```bash
npm run lint
```

## Performance Tips

1. Use `useRef` for DOM references
2. Memoize expensive calculations with `useMemo`
3. Use `useCallback` for event handlers passed to children
4. Keep GSAP timelines outside render
5. Use IntersectionObserver for scroll animations

## Deployment Checklist

- [ ] Run `npm run build`
- [ ] Test with `npm run preview`
- [ ] Check console for errors
- [ ] Test theme switching
- [ ] Test all routes
- [ ] Test on mobile
- [ ] Check accessibility
- [ ] Verify animations work

## Useful Commands

```bash
# Install dependencies
npm install

# Development
npm run dev

# Build
npm run build

# Preview build
npm run preview

# Type check
npx tsc --noEmit

# Lint
npm run lint

# Clean install
rm -rf node_modules package-lock.json
npm install
```

## Browser DevTools

### React DevTools
- Install extension
- Inspect component tree
- Check props and state

### Performance
- Chrome DevTools > Performance
- Record page load
- Check animation frame rate

### Accessibility
- Chrome DevTools > Lighthouse
- Run accessibility audit

## Common Issues

### Animations not working
- Check GSAP import
- Verify ref is attached
- Check element exists in DOM

### Theme not switching
- Check localStorage
- Verify ThemeProvider wraps app
- Check CSS variables in DevTools

### TypeScript errors
- Run `npx tsc --noEmit`
- Check import paths
- Verify types are exported

### Build errors
- Clear `dist/` folder
- Check for console errors
- Verify all imports exist

## Resources

- [React Docs](https://react.dev)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [GSAP Docs](https://greensock.com/docs/)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Vite Docs](https://vitejs.dev)
