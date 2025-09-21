import React, { useEffect, useState } from "react";
import MovieList from "../components/MovieList";
import { getMovies } from "../utils/fetchMovies";

export default function Home() {
	const [movies, setMovies] = useState<any[]>([]);

  // const [title,setTtle] =useState("")
  // const [poster,setPoster] = useState("")


	useEffect(() => {
		const fetchData = async () => {
			const moviesData = await getMovies();
			setMovies(moviesData);
		};
		fetchData();
	}, []);

	return <MovieList movies={movies} />;
}
