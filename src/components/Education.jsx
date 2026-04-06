const educationData = [
  {
    id: 1,
    degree: "Бакалавр — Кібербезпека",
    institution: "Національний університет «Львівська Політехніка» (ІКТА)",
    period: "2022 — 2026",
    details: [
      "Спеціальність: 125 — Кібербезпека",
      "Середній бал: 4.7 / 5.0",
      "Курсові проєкти: алгоритми сортування, базова ОС на C, вебзастосунок",
    ],
  },
];

const certificates = [
  {
    id: 1,
    title: "The Complete JavaScript Course 2024",
    provider: "Udemy (Jonas Schmedtmann)",
    year: "2023",
    url: "https://www.udemy.com",
  },
  {
    id: 2,
    title: "Responsive Web Design Certification",
    provider: "freeCodeCamp",
    year: "2023",
    url: "https://www.freecodecamp.org",
  },
  {
    id: 3,
    title: "React — The Complete Guide",
    provider: "Udemy (Maximilian Schwarzmüller)",
    year: "2024",
    url: "https://www.udemy.com",
  },
];

function Education() {
  return (
    <section className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow duration-300" aria-labelledby="education-heading">
      <h2 id="education-heading" className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-8 flex items-center border-b-2 border-slate-100 dark:border-slate-700 pb-3">
        <span className="bg-purple-100 dark:bg-purple-900/40 p-2 rounded-xl mr-3 text-purple-600 dark:text-purple-400 shadow-sm relative overflow-hidden">
          <span className="relative z-10">🎓</span>
        </span>
        Освіта
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-6">
          {educationData.map((edu) => (
            <article key={edu.id} className="bg-slate-50 dark:bg-slate-700/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-600 shadow-sm hover:shadow hover:-translate-y-1 transition-all duration-300">
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2 text-purple-700 dark:text-purple-400">{edu.degree}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-4 bg-white dark:bg-slate-800 inline-block px-3 py-1.5 rounded-lg border border-slate-100 dark:border-slate-600 shadow-sm">
                <strong className="font-semibold">{edu.institution}</strong> <br className="md:hidden" />
                <span className="text-slate-400 mx-2 hidden md:inline">&mdash;</span> 
                <span className="font-medium text-purple-600 dark:text-purple-400">{edu.period}</span>
              </p>
              <ul className="space-y-2 mt-2">
                {edu.details.map((d, i) => (
                  <li key={i} className="flex items-start text-sm text-slate-600 dark:text-slate-400">
                    <span className="text-purple-400 mr-2 mt-1 w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0"></span>
                    {d}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <article className="bg-slate-50 dark:bg-slate-700/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-600 shadow-sm hover:shadow hover:-translate-y-1 transition-all duration-300">
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4 border-b border-slate-200 dark:border-slate-600 pb-2">Онлайн-курси та сертифікати</h3>
          <ul className="space-y-4">
            {certificates.map((cert) => (
              <li key={cert.id} className="flex flex-col sm:flex-row sm:items-baseline border-b border-slate-100 dark:border-slate-600/50 last:border-0 pb-3 last:pb-0">
                <a href={cert.url} target="_blank" rel="noopener noreferrer" className="font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors mr-2 mb-1 sm:mb-0 hover:underline decoration-2 underline-offset-4">
                  {cert.title}
                </a>
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  <span className="hidden sm:inline text-slate-300 dark:text-slate-500 mr-2">&mdash;</span>
                  {cert.provider}, <span className="font-semibold text-slate-600 dark:text-slate-300">{cert.year}</span>
                </span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}

export default Education;
