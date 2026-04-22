import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@/core/theme/ThemeContext';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { Home } from '@/pages/Home';
import { TensePage } from '@/pages/TensePage';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-[var(--bg)] transition-colors duration-300">
          <ThemeToggle />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tense/:id" element={<TensePage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
