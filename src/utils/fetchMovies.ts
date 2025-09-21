// utils/fetchMovies.ts
export const getMovies = async () => {
  try {
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${import.meta.env.VITE_TMDB_API_KEY}&language=ja-JP&page=1`
    );

    if (!res.ok) throw new Error("TMDb API の取得に失敗しました");

    const data = await res.json();
    console.log(data.results)

    return data.results;

  } catch (err) {
    console.error(err);
    return [];
  }
};
