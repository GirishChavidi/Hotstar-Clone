import { useEffect, useState } from "react";
import { searchMovies } from "../services/omdbApi";

const DEFAULT_QUERY = "avengers";

const useMovies = () => {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // Reset when search changes
  useEffect(() => {
    setMovies([]);
    setPage(1);
    setHasMore(true);
  }, [search]);

  // Fetch movies
  useEffect(() => {
  const fetchMovies = async () => {
    if (!hasMore) return;

    setLoading(true);
    const query = search || DEFAULT_QUERY;

    // preload first 3 pages
    const pagesToLoad = page === 1 ? [1, 2, 3,4,5,6] : [page];

    for (let p of pagesToLoad) {
      const data = await searchMovies(query, p);

      if (data?.Search) {
        setMovies((prev) => [...prev, ...data.Search]);
      } else {
        setHasMore(false);
        break;
      }
    }

    setLoading(false);
  };

  fetchMovies();
}, [page, search]);


  return {
    search,
    setSearch,
    movies,
    loading,
    hasMore,
    loadMore: () => setPage((p) => p + 1),
  };
};

export default useMovies;



