import { createContext, useState } from "react";
import { getMovieDetails } from "../services/omdbApi";

export const MovieContext = createContext();

const MovieProvider = ({ children }) => {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [movieDetails, setMovieDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const selectMovie = async (movie) => {
    setSelectedMovie(movie);
    setDetailsLoading(true);

    try {
      const details = await getMovieDetails(movie.imdbID);
      setMovieDetails(details);
    } catch (err) {
      console.error("Failed to fetch movie details");
    } finally {
      setDetailsLoading(false);
    }
  };

  const closeMovie = () => {
    setSelectedMovie(null);
    setMovieDetails(null);
  };

  return (
    <MovieContext.Provider
      value={{
        selectedMovie,
        movieDetails,
        detailsLoading,
        selectMovie,
        closeMovie,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};

export default MovieProvider;


