import { useContext } from "react";
import { MovieContext } from "../context/MovieContext";

const MovieCard = ({ movie }) => {
  const { selectMovie } = useContext(MovieContext);

  return (
    <div className="movie-card" onClick={() => selectMovie(movie)}>
      <img
        className="movie-poster"
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300x450?text=No+Image"
        }
        alt={movie.Title}
      />

      {/* HOVER OVERLAY */}
      <div className="movie-overlay">
        <h4 className="movie-title">{movie.Title}</h4>
        <p className="movie-meta">
          {movie.Year} • {movie.Type}
        </p>
        {movie.imdbRating && (
          <p className="movie-rating">⭐ {movie.imdbRating}</p>
        )}
      </div>
    </div>
  );
};

export default MovieCard;


