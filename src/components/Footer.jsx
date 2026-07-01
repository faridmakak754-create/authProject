import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { Clapperboard } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-black via-zinc-900 to-gray-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <Clapperboard className="w-8 h-8 text-pink-500" />

              <h2 className="text-2xl font-bold text-white">
                Cine<span className="textpink-500">Verse</span>
              </h2>
            </div>

            <p className="text-gray-400 leading-7">
              Discover the latest blockbuster movies, trending TV shows,
              timeless classics, and entertainment from around the world.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3">
              <Link
                to="/"
                className="text-gray-400 hover:text-pink-500 transition"
              >
                Home
              </Link>

              <Link
                to="/movies"
                className="text-gray-400 hover:text-pink-500 transition"
              >
                Movies
              </Link>

              <Link
                to="/tvshows"
                className="text-gray-400 hover:text-pink-500 transition"
              >
                TV Shows
              </Link>

              <Link
                to="/top-rated"
                className="text-gray-400 hover:text-pink-500 transition"
              >
                Top Rated
              </Link>
            </div>
          </div>

          {/* Genres */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5">
              Genres
            </h3>

            <div className="flex flex-col gap-3">
              <Link
                to="/genre/action"
                className="text-gray-400 hover:text-pink-500 transition"
              >
                Action
              </Link>

              <Link
                to="/genre/comedy"
                className="text-gray-400 hover:text-pink-500 transition"
              >
                Comedy
              </Link>

              <Link
                to="/genre/drama"
                className="text-gray-400 hover:text-pink-500 transition"
              >
                Drama
              </Link>

              <Link
                to="/genre/horror"
                className="text-gray-400 hover:text-pink-500 transition"
              >
                Horror
              </Link>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5">
              Follow Us
            </h3>

            <div className="flex gap-4">
              <a
                href="#"
                className="p-3 rounded-xl bg-gray-800 text-gray-300 hover:bg-pink-600 hover:text-white transition"
              >
                <FaFacebookF size={18} />
              </a>

              <a
                href="#"
                className="p-3 rounded-xl bg-gray-800 text-gray-300 hover:bg-pink-600 hover:text-white transition"
              >
                <FaTwitter size={18} />
              </a>

              <a
                href="#"
                className="p-3 rounded-xl bg-gray-800 text-gray-300 hover:bg-pink-600 hover:text-white transition"
              >
                <FaInstagram size={18} />
              </a>

              <a
                href="#"
                className="p-3 rounded-xl bg-gray-800 text-gray-300 hover:bg-pink-600 hover:text-white transition"
              >
                <FaLinkedinIn size={18} />
              </a>
            </div>

            <p className="text-gray-400 mt-6">
              Email: support@cineverse.com
            </p>

            <p className="text-gray-400">
              Phone: +91 98765 43210
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 CineVerse. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm">
            <Link
              to="/privacy"
              className="text-gray-400 hover:text-pink-500 transition"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="text-gray-400 hover:text-pink-500 transition"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;