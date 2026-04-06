const projects = [
  {
    id: 1,
    title: "Weather App",
    description:
      "Вебзастосунок для перегляду поточної погоди та 5-денного прогнозу за назвою міста.",
    tech: ["HTML", "CSS", "JavaScript", "OpenWeatherMap API"],
    url: "https://github.com/zonglodan/weather-app",
    highlights: [
      "Адаптивний дизайн",
      "Обробка помилок",
      "localStorage для збереження останнього запиту",
    ],
  },
  {
    id: 2,
    title: "Todo List (React)",
    description:
      "Застосунок для управління завданнями з можливістю додавання, редагування та видалення задач.",
    tech: ["React", "Vite", "CSS Modules", "localStorage"],
    url: "https://github.com/zonglodan/todo-react",
    highlights: [
      "Фільтрація задач за статусом",
      "Анімації",
      "Responsive layout",
    ],
  },
  {
    id: 3,
    title: "Лендінг для кав'ярні «Aromatic»",
    description:
      "Односторінковий сайт-лендінг для локального кав'ярні у Києві (фріланс-проєкт).",
    tech: ["HTML5", "CSS3 (Flexbox + Grid)", "Vanilla JavaScript"],
    url: null,
    highlights: [
      "Форма замовлення",
      "Інтерактивне меню",
      "Інтеграція Google Maps",
    ],
  },
];

function ProjectCard({ title, description, tech, url, highlights }) {
  return (
    <article className="flex flex-col bg-slate-50 dark:bg-slate-700/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-600 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 h-full group">
      <div className="mb-4 text-xl font-bold">
        <h3 className="text-slate-800 dark:text-slate-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
          {url ? (
            <a href={url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
              {title} <span className="text-sm opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
            </a>
          ) : (
            title
          )}
        </h3>
      </div>
      <p className="text-slate-600 dark:text-slate-300 mb-4 text-sm leading-relaxed flex-grow">{description}</p>
      <div className="mb-5">
        <ul className="space-y-1.5 text-sm">
          {highlights.map((h, i) => (
            <li key={i} className="flex items-start text-slate-600 dark:text-slate-400">
              <span className="text-amber-500 mr-2 font-bold">✓</span> <span className="opacity-90">{h}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-auto flex flex-wrap gap-2 pt-4 border-t border-slate-200/60 dark:border-slate-600">
        {tech.map((t) => (
          <span key={t} className="px-2.5 py-1 bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 text-xs font-semibold rounded-md border border-amber-200/50 dark:border-amber-700/50">
            {t}
          </span>
        ))}
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow duration-300" aria-labelledby="projects-heading">
      <h2 id="projects-heading" className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-8 flex items-center border-b-2 border-slate-100 dark:border-slate-700 pb-3">
        <span className="bg-amber-100 dark:bg-amber-900/40 p-2 rounded-xl mr-3 text-amber-600 dark:text-amber-400 shadow-sm relative overflow-hidden">
          <span className="relative z-10">🚀</span>
        </span>
        Проєкти
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
