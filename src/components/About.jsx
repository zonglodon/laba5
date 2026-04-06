function About() {
  return (
    <section className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow duration-300" aria-labelledby="about-heading">
      <h2 id="about-heading" className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center border-b-2 border-slate-100 dark:border-slate-700 pb-3">
        <span className="bg-blue-100 dark:bg-blue-900/50 p-2 rounded-xl mr-3 text-blue-600 dark:text-blue-400 shadow-sm relative overflow-hidden">
          <span className="relative z-10">👤</span>
        </span>
        Про мене
      </h2>
      <div className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
        <p className="mb-4">
          Я — студент факультету інформаційних технологій, захоплений веброзробкою.
          Маю досвід роботи з HTML, CSS та JavaScript, а також базові знання React.
        </p>
        <p>
          Постійно навчаюся і прагну розвиватися в сфері сучасних вебтехнологій.
          Відповідальний, комунікабельний, вмію працювати в команді та самостійно.
        </p>
      </div>
    </section>
  );
}

export default About;
