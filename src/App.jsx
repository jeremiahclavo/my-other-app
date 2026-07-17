import { useEffect, useState } from "react";
import Search from "./components/Search";
import Spinner from "./components/Spinner";
import MovieCard from "./components/MovieCard";
import { useDebounce } from "react-use";
import { getTrendingMovies ,updateSearchCount } from "./appwrite";

const API_BASE_URL = 'https://api.themoviedb.org/3';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
}

const App = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [movieList, setMovieList] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [isLoading, setisLoading] = useState(false);
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');

  useDebounce( () => setDebouncedSearchTerm(searchTerm), 500, [searchTerm]) 

  const fetchMovies = async (query = '') => {
    setisLoading(true);
    setErrorMessage('');

    try {
       const endpoint = query
       ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
       : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;

       const response = await fetch(endpoint, API_OPTIONS);

       if(!response.ok) {
        throw new Error('Failed to fetch movies');
       }

       const data = await response.json();

      /* if(data.Response === 'False') {
        setErrorMessage(data.Error || 'Failed to fetch movies');
        setMovieList([]);
        return;
       } */

       setMovieList(data.results || []);

       if(query && data.results.length > 0) {
        await updateSearchCount(query, data.results[0]);
       }
    } catch (error) {
      console.error(`Error fetching movies: ${error}`);
      setErrorMessage('Error fetching movies. Try mo ulit mamaya. Hehe')
    } finally {
      setisLoading(false);
    }
  }

  const loadTrendingMovies = async () => {
    try {
      const movies = await getTrendingMovies();

      setTrendingMovies(movies);
    } catch (error) {
      console.error(`Error fetching movies: ${error}`);
    }
  }

  useEffect(() => {
    fetchMovies(debouncedSearchTerm);
  }, [debouncedSearchTerm]);

  useEffect(() => {
    loadTrendingMovies();
  }, []);

  return (
    <main>
      <div className="pattern" />
        <div className="wrapper">
          <header>
            <div className="flex justify-center items-center mb-10">
            <img src="./teach.png" alt="Teach Banner" className="w-56 h-80 object-cover -rotate-30 translate-x-45 rounded-lg shadow-xl"/>
             <img src="./abbott.png" alt="Abbott Banner" className="w-64 h-96 object-cover z-10 rounded-lg shadow-2xl"/>
              <img src="./friends.png" alt="Friends Banner" className="w-56 h-80 object-cover rotate-30 -translate-x-45 rounded-lg shadow-2xl"/>
              </div>
            <h1>Find All Your Fave <span className="text-gradient">Movies</span>/<span className="text-gradient">Shows</span> If You Want</h1>

             <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          </header>

          {trendingMovies.length > 0 && (
            <section className="trending">
              <h2>Trending Movies</h2>
              <ul>{trendingMovies.map((movie, index) => (
                <li key={movie.$id}>
                  <p>{index + 1}</p>
                  <img src={movie.poster_url} alt="movie.title" />
                </li>
              ))}</ul>
            </section>
          )}

          <section className="all-movies">
            <h2>All Movies</h2>

            {isLoading ? (
              <Spinner />
            ) : errorMessage ? (
              <p className="text-red-500">{errorMessage}</p>
            ) : (
              <ul>{movieList.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}</ul>
            )}
          </section>
         
      </div>
    </main>
  )
}

export default App