const skillsData = {
  hard: [
    { name: "HTML5 / CSS3 / SCSS", level: 90 },
    { name: "JavaScript (ES6+)", level: 80 },
    { name: "React.js / Vite", level: 70 },
    { name: "Git / GitHub", level: 75 },
    { name: "TypeScript (базовий)", level: 50 },
    { name: "SQL / MongoDB (базовий)", level: 45 },
  ],
  soft: [
    "Аналітичне мислення",
    "Командна робота",
    "Самоорганізація та тайм-менеджмент",
    "Готовність до навчання",
    "Увага до деталей",
  ],
  languages: [
    { lang: "Українська", level: "Рідна" },
    { lang: "Англійська", level: "B2 (Upper-Intermediate)" },
  ],
};

function SkillBar({ name, level }) {
  return (
    <li className="mb-4">
      <div className="flex justify-between items-center mb-1.5 font-medium text-slate-700 dark:text-slate-200 text-sm">
        <span>{name}</span>
        <span className="text-teal-600 dark:text-teal-400 font-bold">{level}%</span>
      </div>
      <div className="h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden border border-slate-200 dark:border-slate-600">
        <div className="h-full bg-gradient-to-r from-teal-400 to-teal-600 dark:from-teal-500 dark:to-teal-700 rounded-full transition-all duration-1000 ease-out shadow-sm" style={{ width: `${level}%` }}></div>
      </div>
    </li>
  );
}

function Skills() {
  return (
    <section className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow duration-300" aria-labelledby="skills-heading">
      <h2 id="skills-heading" className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-8 flex items-center border-b-2 border-slate-100 dark:border-slate-700 pb-3">
        <span className="bg-teal-100 dark:bg-teal-900/40 p-2 rounded-xl mr-3 text-teal-600 dark:text-teal-400 shadow-sm relative overflow-hidden">
          <span className="relative z-10">🛠</span>
        </span>
        Навички
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <article className="bg-slate-50 dark:bg-slate-700/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-600 shadow-sm hover:-translate-y-1 transition-transform duration-300">
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2"><span className="text-teal-500">💻</span> Технічні навички</h3>
          <ul>
            {skillsData.hard.map((skill) => (
              <SkillBar key={skill.name} name={skill.name} level={skill.level} />
            ))}
          </ul>
        </article>

        <article className="bg-slate-50 dark:bg-slate-700/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-600 shadow-sm hover:-translate-y-1 transition-transform duration-300">
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2"><span className="text-teal-500">🤝</span> Особисті якості</h3>
          <ul className="flex flex-wrap gap-2 mb-8">
            {skillsData.soft.map((item) => (
              <li key={item} className="px-3 py-1.5 bg-white dark:bg-slate-600 border border-slate-200 dark:border-slate-500 text-slate-600 dark:text-slate-200 rounded-lg text-sm shadow-sm hover:border-teal-300 dark:hover:border-teal-500 transition-colors cursor-default">
                {item}
              </li>
            ))}
          </ul>

          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2 border-t border-slate-200 dark:border-slate-600 pt-6"><span className="text-teal-500">🌍</span> Мови</h3>
          <ul className="space-y-3">
            {skillsData.languages.map(({ lang, level }) => (
              <li key={lang} className="flex justify-between items-center p-3 bg-white dark:bg-slate-600 rounded-xl border border-slate-100 dark:border-slate-500 shadow-sm">
                <strong className="text-slate-800 dark:text-slate-100 font-semibold">{lang}</strong>
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-700 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-600">{level}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}

export default Skills;
