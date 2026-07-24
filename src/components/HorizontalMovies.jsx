import React, { useEffect, useState } from "react";
import { useMovieStore } from "../stores/movieStore";
import ProfileMovieCard from "./ProfileMovieCard";

const HorizontalMovies = ({ title, icon: Icon, page, limit }) => {
  const { getProfileMovies } = useMovieStore();
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      const data = await getProfileMovies(page, limit);
      setMovies(data);
    };

    fetchMovies();
  }, [page, limit]);

  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-6">
        {Icon && <Icon size={24} className="text-red-500" />}
        <h4 className="text-2xl font-semibold leading-none ">{title}</h4>
      </div>
      <div className="flex gap-4 overflow-x-auto hide-scrollbar">
        {movies.map((movie) => (
          <ProfileMovieCard key={movie._id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default HorizontalMovies;