import useMovies from "../hooks/useMovies";
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import MovieGrid from "../movies/MovieGrid";
import MoviesModal from "../movies/MoviesModal";

const Home = () => {
  const {
    search,
    setSearch,
    movies,
    loading,
    loadMore,
    hasMore,
  } = useMovies();

  return (
    <>
      <Navbar search={search} setSearch={setSearch} />

      {/* HERO BANNER */}
      {!search && <Banner />}

      <main className="home">
        <MovieGrid movies={movies} />

        {loading && <p className="loading">Loading more...</p>}

        <div style={{ height: "40px" }} />
      </main>

      <MoviesModal />
    </>
  );
};

export default Home;










