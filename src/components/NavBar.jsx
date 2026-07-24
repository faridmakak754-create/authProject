import React, { useEffect, useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import { Menu, X, Clapperboard, User, Bookmark, } from "lucide-react";
import { useAuthStore } from "../stores/authStore";
import { useMovieStore } from "../stores/movieStore";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, isAuthenticated } = useAuthStore();
  const initials = user?.name?.split(" ").map((word) => word.charAt(0)).join("").toUpperCase();
  const { search, setSearch } = useMovieStore();
   const navigate =useNavigate();

  // handle submit to navigate
  const handleSearch =(e)=>{
    if (e.key === "Enter"){
      navigate("/movies")
    } 
  };

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <nav className="sticky top-0 z-40 bg-gradient-to-r from-black via-zinc-900 to-gray-900 border-b border-gray-800 shadow-lg backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-600">
                <Clapperboard className="text-white" size={24} />
              </div>

              <div>
                <h1 className="text-2xl font-bold text-white">
                  Cine<span className="text-pink-500">Verse</span>
                </h1>
                <p className="text-xs text-gray-400 max-lg:hidden">
                  Movies • TV Shows • Entertainment
                </p>
              </div>
            </Link>


            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-gray-300 hover:text-pink-500">
                Home
              </Link>

              <Link to="/movies" className="text-gray-300 hover:text-pink-500">
                Movies
              </Link>

              <Link to="/tvshows" className="text-gray-300 hover:text-pink-500">
                TV Shows
              </Link>

              <Link to="/genres" className="text-gray-300 hover:text-pink-500">
                Genres
              </Link>

              <Link to="/top-rated" className="text-gray-300 hover:text-pink-500">
                Top Rated
              </Link>
            </div>

          

            {/* Desktop Right */}
            <div className="hidden md:flex items-center gap-5">
              <Link
                to="/watchlist"
                className="relative text-gray-300 hover:text-pink-500"
              >
                <Bookmark size={24} />

                <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-pink-600 text-xs text-white">
                  5
                </span>
              </Link>
              {isAuthenticated ? (
                <Link to="/profile">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-600 text-white font-bold">
                    {initials}
                  </div>
                </Link>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center gap-2 rounded-full bg-pink-600 px-5 py-2 text-white hover:bg-pink-700"
                >
                  Sign In
                </Link>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="z-50 text-white md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={30} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Second Row - Only when logged in */}
        {isAuthenticated && (
          <div className="border-t border-zinc-800">
            <div className="max-w-7xl mx-auto px-6 py-3">
              <input
                type="text"
                placeholder="Search movies..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={handleSearch}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-white placeholder:text-gray-400 focus:border-pink-500 focus:outline-none"
              />
            </div>
          </div>
        )}

      </nav>

      {/* Overlay */}
      <div
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-40 bg-black/70 transition-opacity duration-300 md:hidden ${menuOpen ? "visible opacity-100" : "invisible opacity-0"
          }`}
      />

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-72 bg-gradient-to-b from-black via-zinc-900 to-gray-900 transition-transform duration-300 md:hidden ${menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="flex items-center justify-between border-b border-gray-800 p-6">
          <h2 className="text-xl font-bold text-white">
            Cine<span className="text-pink-500">Verse</span>
          </h2>

          <button onClick={() => setMenuOpen(false)}>
            <X className="text-white" size={28} />
          </button>
        </div>

        <div className="flex flex-col gap-6 p-6">
          <Link to="/" onClick={() => setMenuOpen(false)} className="text-gray-300 hover:text-pink-500">
            Home
          </Link>

          <Link to="/movies" onClick={() => setMenuOpen(false)} className="text-gray-300 hover:text-pink-500">
            Movies
          </Link>

          <Link to="/tvshows" onClick={() => setMenuOpen(false)} className="text-gray-300 hover:text-pink-500">
            TV Shows
          </Link>

          <Link to="/genres" onClick={() => setMenuOpen(false)} className="text-gray-300 hover:text-pink-500">
            Genres
          </Link>

          <Link to="/top-rated" onClick={() => setMenuOpen(false)} className="text-gray-300 hover:text-pink-500">
            Top Rated
          </Link>

          <Link to="/watchlist" onClick={() => setMenuOpen(false)} className="text-gray-300 hover:text-pink-500">
            Watchlist
          </Link>

          {/* login / profile */}
          {isAuthenticated ? (
            <Link
              to="/profile"
              onClick={() => setMenuOpen(false)}
              className="mt-4 flex items-center justify-center gap-3 rounded-lg bg-pink-600 py-3 text-white hover:bg-pink-700"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-pink-600 font-bold">
                {initials}
              </div>
              <span>Profile</span>
            </Link>
          ) : (
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-pink-600 py-3 text-white hover:bg-pink-700"
            >
              <User size={18} />
              Sign In
            </Link>
          )}
        </div>
      </aside>
    </>
  );
};

export default NavBar;