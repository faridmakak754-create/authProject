import React from "react";
import { Link } from "react-router-dom";
import { Play, Info } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative w-full h-[85vh] overflow-hidden">

      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1920"
        alt="hero"
        className="w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent"></div>

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-6">

          <div className="max-w-2xl space-y-6">

            <span className="text-pink-400 font-semibold">
              #1 Trending Now
            </span>

            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              Unlimited movies, shows, and more
            </h1>

            <p className="text-gray-300 text-lg">
              Watch anywhere. Cancel anytime. Explore thousands of movies,
              TV shows, and originals.
            </p>

            <div className="flex gap-4 flex-wrap">

              <button className="flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-lg transition">
                <Play size={18} />
                Play
              </button>

              <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg transition">
                <Info size={18} />
                More Info
              </button>

            </div>

          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;