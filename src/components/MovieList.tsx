// MovieList.tsx
type Movie = {
	id: number;
	title: string;
	backdrop_path: string;
};

const MovieList = ({ movies }: { movies: Movie[] }) => {
	return (
		<div>
			{movies.map((movie) => (
				<div key={movie.id}>
					{movie.title}
					<img
						src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`}
						alt={movie.title}
						className='rounded'
					/>
				</div>
			))}
		</div>
	);
};

export default MovieList;
