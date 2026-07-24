import React from "react";
import { Star, Play } from "lucide-react";
import noPoster from "../assets/no_poster.png";

const ProfileMovieCard = ({ movie }) => {
  return (
    <div className="w-52 flex-shrink-0 group cursor-pointer">
      <div className="relative overflow-hidden rounded-xl">
        <img
          src={movie?.poster || noPoster}
          alt={movie?.title}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = noPoster;
          }}
          className="h-72 w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        <div className="absolute top-2 right-2 flex items-center gap-1 rounded-md bg-black/70 px-2 py-1 text-xs text-yellow-400">
          <Star size={12} fill="currentColor" />
          {movie?.imdb?.rating || "N/A"}
        </div>

        <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition duration-300 group-hover:bg-black/40">
          <div className="scale-0 rounded-full bg-red-600 p-3 transition duration-300 group-hover:scale-100">
            <Play size={20} fill="white" className="text-white" />
          </div>
        </div>
      </div>

      <div className="mt-3">
        <h3 className="truncate text-base font-semibold text-white">
          {movie?.title}
        </h3>

        <p className="mt-1 text-sm text-gray-400">
          {movie?.year} • {movie?.runtime} min
        </p>
      </div>
    </div>
  );
};

export default ProfileMovieCard;