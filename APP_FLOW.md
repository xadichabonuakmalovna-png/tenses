# Application Flow

## User Journey

```
┌─────────────────────────────────────────────────────────────┐
│                         Landing Page                         │
│                         (Home.tsx)                           │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │              Master English Tenses                  │    │
│  │   Learn all 12 English tenses with clear...        │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                 │
│  │ Simple   │  │ Present  │  │ Present  │                 │
│  │ Present  │  │Continuous│  │ Perfect  │                 │
│  └──────────┘  └──────────┘  └──────────┘                 │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                 │
│  │ Present  │  │ Simple   │  │  Past    │                 │
│  │ Perfect  │  │  Past    │  │Continuous│                 │
│  │Continuous│  │          │  │          │                 │
│  └──────────┘  └──────────┘  └──────────┘                 │
│                                                              │
│  ... (12 tenses total)                                      │
│                                                              │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ Click on any tense
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      Tense Detail Page                       │
│                      (TensePage.tsx)                         │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │ ← Back to All Tenses                                │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │                  Simple Present                      │    │
│  │         Subject + Verb (base form / s/es)           │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                 │
│  │ Subject  │  │Auxiliary │  │   Verb   │  ← Animated!    │
│  │  I/You   │  │    —     │  │work/works│                 │
│  └──────────┘  └──────────┘  └──────────┘                 │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │ Explanation                                         │    │
│  │ Used for habits, general truths...                 │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │ Examples                                            │    │
│  │ 1. I work at a tech company.                       │    │
│  │ 2. She writes code every day.                      │    │
│  │ 3. The sun rises in the east.                      │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │ Usage Notes                                         │    │
│  │ ✓ Expresses habitual actions                       │    │
│  │ ✓ States facts and general truths                  │    │
│  │ ✓ Describes permanent situations                   │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────┐                        ┌────────────┐      │
│  │ ← Previous │                        │   Next →   │      │
│  └────────────┘                        └────────────┘      │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## Component Hierarchy

```
App
├── ThemeProvider
│   ├── ThemeToggle (fixed position)
│   └── BrowserRouter
│       └── Routes
│           ├── Route: "/" → Home
│           │   └── Container
│           │       ├── Header (title + description)
│           │       ├── Grid
│           │       │   └── TenseCard × 12
│           │       │       └── Card
│           │       │           ├── Title
│           │       │           └── Formula
│           │       └── Footer
│           │
│           └── Route: "/tense/:id" → TensePage
│               └── Container
│                   ├── Back Button
│                   ├── TenseDetail
│                   │   ├── Title + Formula
│                   │   ├── FormulaVisualizer
│                   │   │   └── Formula Parts (animated)
│                   │   ├── Explanation Card
│                   │   ├── Examples
│                   │   │   └── ExampleBlock
│                   │   │       └── Example Items
│                   │   └── Usage Notes
│                   │       └── Note Items
│                   └── Navigation (Prev/Next)
```

## Data Flow

```
┌─────────────────┐
│  tenses.ts      │  ← Single source of truth
│  (12 tenses)    │
└────────┬────────┘
         │
         ├─────────────────┐
         │                 │
         ▼                 ▼
┌─────────────┐   ┌─────────────┐
│  Home.tsx   │   │TensePage.tsx│
│             │   │             │
│ Maps all    │   │ Finds by ID │
│ tenses to   │   │ Displays    │
│ TenseCard   │   │ TenseDetail │
└─────────────┘   └─────────────┘
```

## Animation Timeline

### Home Page Load

```
Time: 0ms
├── Header fade in + slide up
│
Time: 200ms
├── Grid fade in + slide up
│   └── Cards appear (no individual animation)
│
Time: 400ms
└── Footer fade in
```

### Tense Detail Page Load

```
Time: 0ms
├── Title fade in + slide up
│
Time: 200ms
├── Formula badge fade in + slide up
│
Time: 400ms
├── Explanation card fade in + slide up
│
Time: 600ms (after formula visible)
├── Formula Visualizer animates
│   ├── Subject part: fade + slide + scale
│   │
│   Time: 800ms
│   ├── Auxiliary part: fade + slide + scale
│   │
│   Time: 1000ms
│   └── Verb part: fade + slide + scale
│
Scroll-triggered:
└── Examples and Usage Notes
    └── Fade in when scrolled into view
```

## State Management

```
┌──────────────────────────────────────┐
│         ThemeContext                  │
│                                       │
│  State:                               │
│  - theme: 'light' | 'dark'           │
│                                       │
│  Actions:                             │
│  - toggleTheme()                      │
│                                       │
│  Persistence:                         │
│  - localStorage.setItem('theme')      │
│  - localStorage.getItem('theme')      │
│                                       │
└──────────────────────────────────────┘
         │
         │ useTheme()
         │
         ▼
┌──────────────────────────────────────┐
│         Components                    │
│  - ThemeToggle                        │
│  - All themed components              │
└──────────────────────────────────────┘
```

## Routing Flow

```
URL: /
├── Renders: Home
├── Shows: All 12 tenses in grid
└── Click TenseCard
    │
    ├── navigate(`/tense/${tense.id}`)
    │
    └── URL: /tense/simple-present
        ├── Renders: TensePage
        ├── useParams() → { id: 'simple-present' }
        ├── Find tense by ID
        └── Render TenseDetail
```

## Theme Switching Flow

```
User clicks ThemeToggle
         │
         ▼
toggleTheme() called
         │
         ├── Update state: 'light' → 'dark'
         │
         ├── localStorage.setItem('theme', 'dark')
         │
         └── useEffect triggered
             │
             ├── document.documentElement.classList.remove('light')
             │
             ├── document.documentElement.classList.add('dark')
             │
             └── CSS variables update automatically
                 │
                 └── All components re-render with new colors
```

## Animation Hooks Flow

### Page Entry Animation

```
Component mounts
      │
      ▼
useEffect(() => {
  fadeInUp(ref.current, delay)
}, [])
      │
      ▼
GSAP animation runs
      │
      ├── Set initial state: opacity: 0, y: 30
      │
      └── Animate to: opacity: 1, y: 0
```

### Formula Visualizer Animation

```
FormulaVisualizer mounts
      │
      ▼
useEffect(() => {
  animateFormula(containerRef.current)
}, [breakdown])
      │
      ▼
Query all .formula-part elements
      │
      ▼
Create GSAP timeline
      │
      ├── Part 1: opacity 0 → 1, x: -20 → 0
      │   (delay: 0ms)
      │
      ├── Part 2: opacity 0 → 1, x: -20 → 0
      │   (delay: 200ms)
      │
      └── Part 3: opacity 0 → 1, x: -20 → 0
          (delay: 400ms)
```

### Scroll Reveal Animation

```
Component with useScrollReveal() mounts
      │
      ▼
Create IntersectionObserver
      │
      ▼
Observe element
      │
      ├── Element not in viewport
      │   └── Wait...
      │
      └── Element enters viewport
          │
          ├── IntersectionObserver callback fires
          │
          ├── GSAP animation runs
          │   └── opacity: 0 → 1, y: 40 → 0
          │
          └── Unobserve element (animate once)
```

## Build & Deployment Flow

```
Development:
npm run dev
    │
    ├── Vite dev server starts
    ├── HMR enabled
    └── http://localhost:5173

Production:
npm run build
    │
    ├── TypeScript compilation
    ├── Vite build
    ├── Tailwind CSS purge
    ├── Asset optimization
    └── Output to dist/
        │
        ├── index.html
        ├── assets/
        │   ├── index-[hash].js
        │   └── index-[hash].css
        └── vite.svg

Deploy:
    │
    ├── Vercel: vercel deploy
    ├── Netlify: Upload dist/
    └── GitHub Pages: Push dist/ to gh-pages
```

## Performance Optimization Flow

```
Initial Load
    │
    ├── Load HTML (index.html)
    │
    ├── Load CSS (inline critical CSS)
    │
    ├── Load JS (main bundle)
    │   │
    │   ├── React hydration
    │   ├── Router initialization
    │   └── Theme restoration
    │
    └── Page ready
        │
        └── Animations start

Route Navigation
    │
    ├── Click TenseCard
    │
    ├── React Router handles (no page reload)
    │
    ├── Component unmount/mount
    │
    └── Animations run
```

## Error Handling Flow

```
Navigate to /tense/:id
    │
    ▼
TensePage component
    │
    ├── useParams() → { id }
    │
    ├── Find tense by ID
    │
    ├── Tense found?
    │   │
    │   ├── Yes → Render TenseDetail
    │   │
    │   └── No → Render error state
    │       │
    │       ├── "Tense not found" message
    │       │
    │       └── Back to Home button
    │
    └── Click button → navigate('/')
```

## Interaction Flow Examples

### Example 1: Learning a Tense

```
1. User lands on home page
   └── Sees 12 tense cards

2. User hovers over "Simple Present"
   └── Card lifts up (Framer Motion)

3. User clicks card
   └── Navigate to /tense/simple-present

4. Page loads with animations
   ├── Title appears
   ├── Formula badge appears
   └── Formula visualizer animates

5. User scrolls down
   ├── Examples appear
   └── Usage notes appear

6. User clicks "Next"
   └── Navigate to next tense
```

### Example 2: Switching Theme

```
1. User on any page (light mode)

2. User clicks theme toggle (top right)
   └── Icon: sun → moon

3. Theme switches
   ├── Background: white → dark blue
   ├── Text: dark → light
   ├── Cards: light gray → darker blue
   └── Smooth transition (0.3s)

4. User refreshes page
   └── Dark mode persists (localStorage)
```

## Summary

The application follows a simple, linear flow:

1. **Home** → Browse all tenses
2. **Click** → Navigate to detail
3. **Learn** → Read and understand
4. **Navigate** → Previous/Next or back home

All enhanced with:
- Smooth GSAP animations
- Responsive Framer Motion interactions
- Persistent theme preferences
- Clean, minimal design
