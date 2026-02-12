
const API_KEY = "thewdb";
const BASE_URL = "https://www.omdbapi.com/";

/* SEARCH MOVIES (with pagination) */
export const searchMovies = async (query, page = 1) => {
  const res = await fetch(
    `${BASE_URL}?apikey=${API_KEY}&s=${query}&page=${page}`
  );
  return await res.json();
};

/* MOVIE DETAILS */
export const getMovieDetails = async (imdbID) => {
  const res = await fetch(
    `${BASE_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`
  );
  return await res.json();
};


