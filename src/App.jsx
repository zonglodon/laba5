import { useState, useEffect } from 'react';
import Header from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Projects from './components/Projects';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  const [theme, setTheme] = useState('light');

  // Розумний перемикач теми при завантаженні (useEffect)
  useEffect(() => {
    const currentHour = new Date().getHours();
    // Денна тема: від 07:00 до 21:00. Нічна тема: у весь інший час.
    if (currentHour >= 7 && currentHour < 21) {
      setTheme('light');
    } else {
      setTheme('dark');
    }
  }, []);

  // Синхронізація теми з тегом <html> для Tailwind Dark Mode
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 font-sans text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-900 shadow-2xl rounded-2xl border border-slate-200 dark:border-slate-800 mt-10 mb-10 overflow-hidden transition-colors duration-300">
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main className="flex flex-col gap-10">
        <About />
        <Skills />
        <Experience />
        <Education />
        <Projects />
        <Reviews />
      </main>
      
      {/* Модальне вікно (з'явиться через 1 хв) */}
      <ContactForm />
      
      <Footer />
    </div>
  );
}

export default App;
