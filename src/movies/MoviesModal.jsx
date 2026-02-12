import { useContext } from "react";
import { MovieContext } from "../context/MovieContext";

const MoviesModal = () => {
  const { selectedMovie, movieDetails, detailsLoading, closeMovie } =
    useContext(MovieContext);

  if (!selectedMovie) return null;

  return (
    <div className="modal-overlay" onClick={closeMovie}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        {detailsLoading && <p className="loading">Loading...</p>}

        {!detailsLoading && movieDetails && (
          <>
            <img
              className="modal-poster"
              src={movieDetails.Poster}
              alt={movieDetails.Title}
            />
            <h2>{movieDetails.Title}</h2>
            <p className="modal-meta">
              {movieDetails.Year} • {movieDetails.Genre}
            </p>
            <p className="modal-plot">{movieDetails.Plot}</p>
          </>
        )}

        <button className="modal-close" onClick={closeMovie}>
          Close
        </button>
      </div>
    </div>
  );
};

export default MoviesModal;



