function Header({ theme, toggleTheme }) {
  return (
    <header className="relative flex flex-col items-center text-center bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-8 mb-8 mt-4 rounded-2xl shadow-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
      <button 
        onClick={toggleTheme}
        className="absolute top-6 right-6 bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30 focus:outline-none focus:ring-2 focus:ring-white transition-all shadow-sm"
        aria-label="Toggle theme"
      >
        {theme === 'light' ? '🌙 Нічний режим' : '☀️ Денний режим'}
      </button>

      <div className="w-24 h-24 mb-4 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-2 border-white/50 text-3xl font-bold tracking-widest shadow-inner mt-4">
        БН
      </div>
      <div>
        <h1 className="text-5xl font-extrabold mb-2 tracking-tight">Білий Назар</h1>
        <p className="text-xl font-medium text-blue-100 mb-6 tracking-wide">Front-End Developer / Веброзробник</p>
        <address className="flex flex-wrap justify-center gap-4 text-sm not-italic opacity-90">
          <a href="mailto:nazarbnv88@gmail.com" className="bg-white/10 px-3 py-1.5 rounded-full hover:bg-white/20 transition-colors">✉ nazarbnv88@gmail.com</a>
          <a href="tel:+380991234567" className="bg-white/10 px-3 py-1.5 rounded-full hover:bg-white/20 transition-colors">📞 +38 (099) 123-45-67</a>
          <a href="https://github.com/zonglodan" target="_blank" rel="noopener noreferrer" className="bg-white/10 px-3 py-1.5 rounded-full hover:bg-white/20 transition-colors">⚡ github.com/zonglodan</a>
          <a href="https://linkedin.com/in/oleksiy-kovalenko" target="_blank" rel="noopener noreferrer" className="bg-white/10 px-3 py-1.5 rounded-full hover:bg-white/20 transition-colors">💼 LinkedIn</a>
          <span className="bg-white/10 px-3 py-1.5 rounded-full shadow-sm">📍 Львів, Україна</span>
        </address>
      </div>
    </header>
  );
}

export default Header;
