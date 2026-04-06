import { useEffect, useState } from "react";

function Footer() {
  const year = new Date().getFullYear();
  const [sysInfo, setSysInfo] = useState({ os: "Невідомо", browser: "Невідомо" });

  useEffect(() => {
    // Зчитуємо дані при завантаженні (navigator об'єкт зазвичай доступний у браузері)
    const platform = window.navigator.platform || "Невідомо";
    const userAgent = window.navigator.userAgent || "Невідомо";

    // Скидаємо до localStorage
    localStorage.setItem('sys_platform', platform);
    localStorage.setItem('sys_userAgent', userAgent);

    // Зчитуємо назад (як вимагається в завданні)
    const savedPlatform = localStorage.getItem('sys_platform');
    const savedUserAgent = localStorage.getItem('sys_userAgent');

    setSysInfo({ os: savedPlatform, browser: savedUserAgent });
  }, []);

  return (
    <footer className="mt-12 py-8 text-center border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-b-2xl">
      <nav className="flex justify-center gap-6 mb-4 font-medium" aria-label="Footer navigation">
        <a
          href="https://github.com/zonglodan"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
        >
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/oleksiy-kovalenko"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
        >
          LinkedIn
        </a>
        <a href="mailto:nazarbnv88@gmail.com" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Email</a>
      </nav>
      <p className="mb-2 text-sm">
        &copy; {year} Білий Назар. Усі права захищено.
      </p>
      
      {/* Display LocalStorage system info */}
      <div className="mt-6 p-4 bg-slate-100 dark:bg-slate-700/50 rounded-lg max-w-lg mx-auto border border-slate-200 dark:border-slate-600 text-left text-xs space-y-1 overflow-x-auto shadow-inner">
        <p className="font-semibold text-slate-700 dark:text-slate-300 mb-2 border-b border-slate-200 dark:border-slate-600 pb-1">Системна інформація (з localStorage):</p>
        <p><span className="font-medium">Платформа:</span> {sysInfo.os}</p>
        <p><span className="font-medium text-slate-500 dark:text-slate-500 break-all">Браузер: {sysInfo.browser}</span></p>
      </div>

      <p className="text-xs opacity-75 mt-4">
        <small>Створено з React + Vite + Tailwind CSS ⚡</small>
      </p>
    </footer>
  );
}

export default Footer;
