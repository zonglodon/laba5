import { useEffect, useState } from "react";

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Асинхронна функція для отримання відгуків (Варіант 1)
    async function fetchReviews() {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/1/comments");
        if (!response.ok) {
          throw new Error("Не вдалося завантажити відгуки");
        }
        const data = await response.json();
        setReviews(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchReviews();
  }, []); // Порожній масив означає, що ефект виконається 1 раз при монтуванні

  return (
    <section className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow duration-300" aria-labelledby="reviews-heading">
      <h2 id="reviews-heading" className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-8 flex items-center border-b-2 border-slate-100 dark:border-slate-700 pb-3">
        <span className="bg-yellow-100 dark:bg-yellow-900/40 p-2 rounded-xl mr-3 text-yellow-600 dark:text-yellow-400 shadow-sm relative overflow-hidden">
          <span className="relative z-10">⭐</span>
        </span>
        Відгуки роботодавців
      </h2>

      {loading && (
        <div className="flex justify-center items-center py-10">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 dark:border-blue-400"></div>
        </div>
      )}

      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-4 rounded-lg text-center">
          Помилка: {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid gap-6 md:grid-cols-2">
          {reviews.map((review) => (
            <div key={review.id} className="bg-slate-50 dark:bg-slate-700 p-6 rounded-xl border border-slate-200 dark:border-slate-600 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center mb-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 flex items-center justify-center font-bold mr-3 border border-blue-200 dark:border-blue-700">
                  {review.email.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 dark:text-slate-100 line-clamp-1" title={review.name}>{review.name}</h3>
                  <a href={`mailto:${review.email}`} className="text-xs text-blue-600 dark:text-blue-400 hover:underline line-clamp-1">{review.email}</a>
                </div>
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-sm italic border-l-4 border-blue-300 dark:border-blue-600 pl-3 py-1">
                "{review.body}"
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Reviews;
