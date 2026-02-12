import MovieCard from "../movies/MovieCard";
import SkeletonCard from "./SkeletonCard";

const MoviesRow = ({ title, movies, loading }) => {
  return (
    <section className="row">
      <h3 className="row-title">{title}</h3>

      <div className="row-list">
        {loading
          ? Array.from({ length: 6}).map((_, i) => <SkeletonCard key={i} />)
          : movies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))}
      </div>
    </section>
  );
};

export default MoviesRow;
