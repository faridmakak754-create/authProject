import React from "react";
import { Star, Clock, StepForward } from "lucide-react";
import noPoster from "../assets/no_poster.png";

const MovieCard = ({ movie }) => {
 
  return (
    <div className="bg-black/70 rounded-2xl overflow-hidden shadow-lg hover:-translate-y-1 transition duration-300 max-w-sm ">

      {/* Poster */}
      <div className="relative">
        <img
          src={movie?.poster || noPoster}
          alt={movie?.title}
          onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = noPoster;
         }}

          className="w-full h-60 object-cover"
        />

        {/* IMDb Rating */}
        <div className="absolute top-3 right-3 bg-yellow-400 text-black px-2 py-1 rounded-lg flex items-center gap-1 text-sm font-semibold">
          <Star size={15} fill="black" />
         {movie?.imdb?.rating}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">

        <h2 className="text-white text-xl font-bold line-clamp-1">
          {movie.title}
        </h2>

        <div className="flex justify-between items-center text-gray-400 text-sm mt-2">
          <span>{movie.year}</span>

          <span className="flex items-center gap-1">
            <Clock size={15} />
           {movie.runtime} min
          </span>
        </div>

        {/* Genres */}
        <div className="flex flex-wrap gap-2 mt-4">
          {movie?.genres?.slice(0, 3).map((genre, index) => (
            <span
              key={index}
              className="bg-red-600/20 text-red-400 px-3 py-1 rounded-full text-xs"
            >
              {genre}
            </span>
          ))}
        </div>

        {/* Description */}
        <p className="text-gray-400 text-sm mt-4 line-clamp-2">
         {movie.plot}
        </p>

        {/* Buttons */}
        <div className="flex gap-3 mt-6">
          <button className="flex gap-3  px-5 bg-pink-600 hover:bg-pink-700 text-white py-2 rounded-lg font-medium transition">
           <StepForward /> Watch
          </button>

          <button className="flex-1 border border-gray-600 hover:border-red-500 hover:text-red-400 text-gray-300 py-2 rounded-lg font-medium transition">
            Read More
          </button>
        </div>

      </div>
    </div>
  );
};

export default MovieCard;