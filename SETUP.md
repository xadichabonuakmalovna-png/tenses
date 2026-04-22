# Setup Guide

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Development

The app will be available at `http://localhost:5173`

### Hot Module Replacement (HMR)

Vite provides instant HMR - changes appear immediately without full page reload.

## Project Architecture

### Design Decisions

1. **GSAP for Main Animations**
   - Page transitions
   - Formula visualizer
   - Scroll reveals
   - Text animations
   
   Why: Professional-grade animations with precise control and performance.

2. **Framer Motion for Micro-interactions**
   - Hover effects
   - Tap feedback
   - Theme toggle
   
   Why: Declarative API perfect for simple interactive states.

3. **CSS Variables for Theming**
   - Seamless theme switching
   - No prop drilling
   - Easy customization
   
   Why: Native CSS solution, performant, and simple.

4. **TypeScript Strict Mode**
   - Full type safety
   - Better IDE support
   - Catch errors early
   
   Why: Production-grade code requires strict typing.

5. **Module-based Structure**
   - Scalable architecture
   - Clear separation of concerns
   - Easy to extend
   
   Why: Supports growth from 12 tenses to potentially hundreds of lessons.

### Key Components

**TenseCard** - Grid item on home page
- Hover animations (Framer Motion)
- Click navigation
- Minimal design

**TenseDetail** - Full tense page
- GSAP page entry animation
- Formula visualizer
- Examples and usage notes

**FormulaVisualizer** - Star feature
- Breaks formula into parts
- Staggered GSAP animation
- Visual learning aid

**ThemeToggle** - Theme switcher
- Persistent preference
- Smooth transition
- Accessible

### Animation Strategy

**Principle: Purposeful, not decorative**

Every animation serves a purpose:
- Page transitions: Smooth navigation feedback
- Formula reveal: Step-by-step learning
- Scroll reveals: Progressive disclosure
- Hover effects: Interactive feedback

**Performance:**
- GSAP uses GPU acceleration
- IntersectionObserver for scroll animations
- No layout thrashing
- Optimized re-renders

### Data Structure

All tenses in `src/data/tenses.ts`:

```typescript
interface Tense {
  id: string;              // URL-friendly identifier
  name: string;            // Display name
  formula: string;         // Quick reference
  breakdown: {             // Visual breakdown
    subject: string;
    auxiliary: string;
    verb: string;
  };
  explanation: string;     // Clear explanation
  examples: string[];      // Practical examples
  usageNotes: string[];    // When to use
}
```

### Styling Approach

**Tailwind CSS + CSS Variables**

```css
/* CSS Variables for theme */
:root {
  --bg: #ffffff;
  --text: #0f172a;
  /* ... */
}

/* Tailwind classes reference variables */
.bg-[var(--bg)]
.text-[var(--text)]
```

Benefits:
- Utility-first development speed
- Theme switching without class changes
- Consistent design system

## Extending the App

### Adding a New Tense

1. Add to `src/data/tenses.ts`:

```typescript
{
  id: 'new-tense',
  name: 'New Tense',
  formula: 'Subject + ...',
  breakdown: { /* ... */ },
  explanation: '...',
  examples: ['...'],
  usageNotes: ['...']
}
```

2. That's it! Routing and UI update automatically.

### Adding a New Page

1. Create in `src/pages/NewPage.tsx`
2. Add route in `src/App.tsx`:

```typescript
<Route path="/new" element={<NewPage />} />
```

### Custom Animation

Create in `src/animations/gsap/`:

```typescript
import gsap from 'gsap';

export const myAnimation = (element: HTMLElement) => {
  gsap.to(element, {
    // animation properties
  });
};
```

Use in component:

```typescript
import { myAnimation } from '@/animations/gsap/myAnimation';

useEffect(() => {
  myAnimation(ref.current);
}, []);
```

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Upload dist/ folder
```

### GitHub Pages

```bash
# Update vite.config.ts
export default defineConfig({
  base: '/repo-name/',
  // ...
});

npm run build
# Deploy dist/ to gh-pages branch
```

## Troubleshooting

### Animations not working

Check GSAP import:
```typescript
import gsap from 'gsap';
```

### Theme not persisting

Check localStorage in browser DevTools:
```javascript
localStorage.getItem('theme')
```

### TypeScript errors

Run type check:
```bash
npx tsc --noEmit
```

## Performance Tips

1. **Lazy load routes** (already implemented with React Router)
2. **Optimize images** (if adding any)
3. **Code splitting** (Vite handles automatically)
4. **Minimize GSAP timelines** (reuse where possible)

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Questions?

Check the main README.md for more information.
