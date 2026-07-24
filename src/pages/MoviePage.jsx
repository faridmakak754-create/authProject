import React, { useEffect, useState, useRef } from 'react';
import MovieCard from '../components/MovieCard';
import { useMovieStore } from '../stores/movieStore';
import { LoaderCircle } from 'lucide-react';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

const MoviePage = () => {
  const { movies, getMovies, searchMovies, search, isLoading } = useMovieStore();

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(12);

  const isFetching = useRef(false);
  
  // fetch movies 
  useEffect(() => {
    const fetchData = async () => {
      if (search.trim() === "") {
        await getMovies(page, limit);
      } else {
        await searchMovies(search, page, limit);
      }

      isFetching.current = false;
    };

    fetchData();
  },[page, search]);

  // reset page 
  useEffect(() => {
    setPage(1);
  }, [search]);

  // infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      const { scrollTop, clientHeight, scrollHeight } = document.documentElement;

      const isNearBottom = scrollTop + clientHeight >= scrollHeight - 600;

      if (isNearBottom && !isLoading && !isFetching.current) {
        isFetching.current = true;
        setPage((prev) => prev + 1);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, [isLoading]);

  return (
    <>
      <NavBar />

      <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-zinc-900 px-4 py-16 ">
        {/* Background glow */}
        <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-pink-500/20 blur-3xl"></div>
        <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-rose-500/20 blur-3xl"></div>


        {/* Grid */}
        <div className="relative max-w-7xl mx-auto grid grid-cols-4 gap-4 max-lg:grid-cols-2 max-sm:grid-cols-1 place-items-center">
          {movies.map((movie, index) => (
            <MovieCard key={index} movie={movie} />
          ))}
        </div>
        {!isLoading && movies.length === 0 && search.trim() !== "" && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <h2 className="text-3xl font-bold text-white">
              No movies found
            </h2>

            <p className="mt-3 text-gray-400">
              We couldn't find any movies for "<span className="text-pink-500">{search}</span>".
            </p>
          </div>
        )}

        {/* Loader */}
        {isLoading && (
          <div className="flex justify-center mt-8">
            <LoaderCircle size={64} className="animate-spin text-white" />
          </div>
        )}
      </main>

      <Footer />
    </>
  );
};

export default MoviePage;