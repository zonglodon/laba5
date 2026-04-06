const experiences = [
  {
    id: 1,
    title: "Стажист Front-End розробник",
    company: "IT Startup «DevUA»",
    period: "Червень 2024 — Вересень 2024",
    dateFrom: "2024-06",
    dateTo: "2024-09",
    location: "Київ (Дистанційно)",
    tasks: [
      "Розробляв адаптивні вебсторінки за макетами Figma (HTML5 + CSS3)",
      "Брав участь у code review та спринтах за методологією Agile",
      "Реалізував 5 компонентів UI з використанням React та хуків (useState, useEffect)",
      "Працював з Git: створення гілок, pull requests, вирішення конфліктів",
    ],
  },
  {
    id: 2,
    title: "Фрілансер (веброзробка)",
    company: "Самозайнятий",
    period: "Вересень 2023 — Травень 2024",
    dateFrom: "2023-09",
    dateTo: "2024-05",
    location: "Дистанційно",
    tasks: [
      "Створив 4 лендінг-сторінки для малого бізнесу (HTML, CSS, JavaScript)",
      "Оптимізував швидкість завантаження сторінок (стиснення зображень, lazy loading)",
      "Інтегрував Google Maps API та форми зворотного зв'язку",
    ],
  },
];

function ExperienceItem({ title, company, period, location, tasks }) {
  return (
    <article className="relative pl-8 mb-10 last:mb-0 group">
      <div className="absolute left-[-5px] top-1.5 w-3.5 h-3.5 bg-blue-500 rounded-full border-[3px] border-white dark:border-slate-900 shadow-sm group-hover:scale-125 transition-transform duration-300"></div>
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md hover:border-blue-100 dark:hover:border-blue-500/50 transition-all duration-300">
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-1">{title}</h3>
        <p className="text-slate-600 dark:text-slate-400 mb-2 flex items-center flex-wrap gap-2 text-sm">
          <span className="font-semibold px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg">{company}</span> 
          <span className="text-slate-400">&mdash;</span> 
          <span className="text-blue-600 dark:text-blue-400 font-medium px-2 py-1 bg-blue-50 dark:bg-blue-900/30 rounded-lg">{period}</span>
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-1">
          <span>📍</span> {location}
        </p>
        <ul className="space-y-2">
          {tasks.map((task, idx) => (
            <li key={idx} className="flex items-start text-slate-600 dark:text-slate-300">
              <span className="text-blue-400 mr-2 mt-1 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0"></span>
              {task}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function Experience() {
  return (
    <section className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow duration-300" aria-labelledby="experience-heading">
      <h2 id="experience-heading" className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-8 flex items-center border-b-2 border-slate-100 dark:border-slate-700 pb-3">
        <span className="bg-blue-100 dark:bg-blue-900/50 p-2 rounded-xl mr-3 text-blue-600 dark:text-blue-400 shadow-sm relative overflow-hidden">
          <span className="relative z-10">💼</span>
        </span>
        Досвід роботи
      </h2>
      <div className="relative border-l-2 border-blue-100 dark:border-slate-700 ml-4 py-2">
        {experiences.map((exp) => (
          <ExperienceItem key={exp.id} {...exp} />
        ))}
      </div>
    </section>
  );
}

export default Experience;
