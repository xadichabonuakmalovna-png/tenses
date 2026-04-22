# English Tenses Learning Platform

A premium, production-grade interactive web application for mastering all 12 English tenses. Built with modern web technologies and professional animations.

## ✨ Features

- **Complete Coverage**: All 12 English tenses with detailed explanations
- **Visual Learning**: Animated formula breakdowns for better understanding
- **Clean Design**: Minimal, premium UI inspired by Notion and Apple
- **Dark Mode**: Seamless theme switching with persistent preferences
- **Smooth Animations**: Professional GSAP animations throughout
- **Responsive**: Works perfectly on all devices
- **Type-Safe**: Built with TypeScript for reliability

## 🛠️ Tech Stack

- **React 18** - Modern UI library
- **TypeScript** - Type safety and better DX
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first styling
- **GSAP** - Professional animations
- **Framer Motion** - Micro-interactions
- **React Router** - Client-side routing

## 📁 Project Structure

```
src/
├── animations/
│   └── gsap/              # GSAP animation utilities
├── components/
│   └── ui/                # Reusable UI components
├── core/
│   └── theme/             # Theme system
├── data/
│   └── tenses.ts          # All 12 tenses data
├── modules/
│   └── tense/
│       └── components/    # Tense-specific components
├── pages/                 # Route pages
├── App.tsx
├── main.tsx
└── index.css
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd english-tenses
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` folder.

## 🎨 Design System

### Color Scheme

**Light Mode:**
- Background: `#ffffff`
- Text: `#0f172a`
- Cards: `#f8fafc`
- Borders: `#e2e8f0`

**Dark Mode:**
- Background: `#020617`
- Text: `#e2e8f0`
- Cards: `#0f172a`
- Borders: `#1e293b`

### Typography

- Font: Inter (Google Fonts)
- Weights: 300, 400, 500, 600, 700

## 🎬 Animation System

### GSAP Animations

1. **Page Transitions** - Smooth fade-in with upward motion
2. **Formula Visualizer** - Staggered reveal of formula components
3. **Scroll Reveal** - Elements appear on scroll with IntersectionObserver
4. **Text Reveal** - Subtle staggered text animations

### Framer Motion

Used exclusively for micro-interactions:
- Hover effects on cards and buttons
- Tap feedback
- Theme toggle animation

## 📚 Tenses Covered

1. Simple Present
2. Present Continuous
3. Present Perfect
4. Present Perfect Continuous
5. Simple Past
6. Past Continuous
7. Past Perfect
8. Past Perfect Continuous
9. Simple Future
10. Future Continuous
11. Future Perfect
12. Future Perfect Continuous

Each tense includes:
- Clear formula
- Visual breakdown
- Detailed explanation
- Multiple examples
- Usage notes

## 🎯 Key Features Explained

### Formula Visualizer

The standout feature that breaks down each tense formula into:
- Subject
- Auxiliary verb(s)
- Main verb form

Animated step-by-step with GSAP for maximum clarity.

### Theme System

- Persistent theme preference (localStorage)
- No flash on page load
- Smooth transitions
- CSS variables for easy customization

### Performance

- Lazy loading with React Router
- Optimized GSAP usage
- Minimal re-renders
- Fast page transitions

## 🔧 Customization

### Adding New Tenses

Edit `src/data/tenses.ts` and add a new tense object following the `Tense` interface.

### Modifying Colors

Update CSS variables in `src/index.css`:

```css
:root {
  --bg: #ffffff;
  --text: #0f172a;
  --card: #f8fafc;
  --border: #e2e8f0;
  --accent: #3b82f6;
}
```

### Adjusting Animations

Modify animation parameters in `src/animations/gsap/` files.

## 📝 License

MIT

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ for English learners worldwide
