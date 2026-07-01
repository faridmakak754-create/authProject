import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock } from "lucide-react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { useAuthStore } from "../stores/authStore";

const SignupPage = () => {
  const navigate = useNavigate();
  const { isLoading, error, signup } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      password: e.target.password.value,
    };

    const result = await signup(formData);

    if (result) {
      navigate("/signup/verification");
    }
  };

  return (
    <>
      <NavBar />

      <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-zinc-900 flex items-center justify-center px-4 py-16">

        {/* Background Glow */}
        <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-pink-500/20 blur-3xl"></div>
        <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-rose-500/20 blur-3xl"></div>

        {/* Signup Card */}
        <form
          onSubmit={handleSubmit}
          className="relative w-full max-w-md rounded-3xl border border-slate-700 bg-slate-900/70 backdrop-blur-xl p-8 shadow-2xl"
        >
          {/* Heading */}
          <div className="text-center mb-6">
            <h1 className="text-4xl font-bold text-white max-md:text-3xl max-sm:text-2xl">
              Create <span className="text-pink-400">Account</span>
            </h1>

            <p className="mt-3 text-slate-400 max-sm:text-sm">
              Join Fashion Store and start shopping today.
            </p>

            {error && (
              <p className="mt-4 max-sm:mt-2 rounded-lg border border-red-500/20 bg-red-500/10 py-2 text-red-400">
                {error}
              </p>
            )}
          </div>

          <div className="space-y-6 max-sm:space-y-3">

            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm text-slate-300"
              >
                Full Name
              </label>

              <div className="flex items-center rounded-xl border border-slate-700 bg-slate-800 focus-within:border-pink-500">
                <User size={18} className="ml-4 text-slate-400" />

                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  className="w-full bg-transparent px-4 py-3 text-white placeholder-slate-500 outline-none"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm text-slate-300"
              >
                Email Address
              </label>

              <div className="flex items-center rounded-xl border border-slate-700 bg-slate-800 focus-within:border-pink-500">
                <Mail size={18} className="ml-4 text-slate-400" />

                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="w-full bg-transparent px-4 py-3 text-white placeholder-slate-500 outline-none"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm text-slate-300"
              >
                Password
              </label>

              <div className="flex items-center rounded-xl border border-slate-700 bg-slate-800 focus-within:border-pink-500 mb-6">
                <Lock size={18} className="ml-4 text-slate-400" />

                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  placeholder="Create a password"
                  className="w-full bg-transparent px-4 py-3 text-white placeholder-slate-500 outline-none"
                />
              </div>
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 py-3 font-semibold text-white transition duration-300 hover:scale-[1.02] hover:from-pink-600 hover:to-rose-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? "Creating Account..." : "Create Account"}
            </button>
          </div>

          {/* Divider */}
          <div className="my-4 flex items-center">
            <div className="h-px flex-1 bg-slate-700"></div>
            <span className="px-4 text-sm text-slate-500">OR</span>
            <div className="h-px flex-1 bg-slate-700"></div>
          </div>

          {/* Login */}
          <p className="text-center text-slate-400">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-pink-400 hover:text-pink-300 transition"
            >
              Login
            </Link>
          </p>
        </form>
      </section>

      <Footer />
    </>
  );
};

export default SignupPage;