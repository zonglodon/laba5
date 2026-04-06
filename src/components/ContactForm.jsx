import { useState, useEffect } from "react";

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasBeenClosed, setHasBeenClosed] = useState(false);

  // Відкриваємо модальне вікно через 1 хвилину (60000 мс)
  useEffect(() => {
    // Встановлюємо таймер
    const timer = setTimeout(() => {
      if (!hasBeenClosed) {
        setIsOpen(true);
      }
    }, 60000); 

    // Очищаємо таймер при розмонтуванні
    return () => clearTimeout(timer);
  }, [hasBeenClosed]);

  // Функція для закриття
  const handleClose = () => {
    setIsOpen(false);
    setHasBeenClosed(true); // Запам'ятовуємо, що користувач уже бачив і закрив
  };

  // Якщо модалка закрита - не відображаємо нічого
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in-up">
      <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-700 max-w-lg w-full relative">
        
        {/* Кнопка закриття */}
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 focus:outline-none bg-slate-100 dark:bg-slate-700 rounded-full w-8 h-8 flex items-center justify-center transition-colors"
          aria-label="Закрити модальне вікно"
        >
          ✕
        </button>

        <h2 id="contact-heading" className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center">
          <span className="bg-blue-100 dark:bg-blue-900/50 p-2 rounded-xl mr-3 text-blue-600 dark:text-blue-400 shadow-sm">
            ✉
          </span>
          Зворотний зв&apos;язок
        </h2>

        {/* Форма відправляється на Formspree */}
        <form 
          action="https://formspree.io/f/mreordgp" 
          method="POST" 
          className="space-y-4"
        >
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Ім&apos;я
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              placeholder="Ваше ім'я"
              className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Електронна пошта
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              placeholder="ваш.email@example.com"
              className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Номер телефону
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="+380..."
              className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Повідомлення
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              placeholder="Що ви хотіли б сказати?"
              className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>

          <div className="pt-2">
            <button 
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl shadow-md transition-all active:scale-[0.98]"
            >
              Відправити
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;
