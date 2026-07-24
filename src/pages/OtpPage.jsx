import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { useAuthStore } from "../stores/authStore";

const OtpPage = () => {
  const inputRefs = useRef([]);

  const navigate = useNavigate();
  const { isLoading, error, signupVerification, email,user } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const otp = inputRefs.current.map((input) => input.value).join("");

    const result = await signupVerification(otp);
    if (result) {
      navigate("/login");
    }
  };

  return (
    <>
      <NavBar />

      <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-zinc-900 flex items-center justify-center px-4 py-16">

        {/* Background Glow */}
        <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-pink-500/20 blur-3xl"></div>

        <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-rose-500/20 blur-3xl"></div>

        {/* Card */}
        <form
          onSubmit={handleSubmit}
          className="relative w-full max-w-md rounded-3xl border border-slate-700 bg-slate-900/70 backdrop-blur-xl p-8 shadow-2xl"
        >
          {/* Heading */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white max-md:text-3xl max-sm:text-2xl">
              Verify <span className="text-pink-400">Account</span>
            </h1>

            <p className="mt-3 text-slate-400 max-sm:text-sm max-sm:mt-2">
              Enter the 6-digit verification code sent to
            </p>

            <p className="font-medium text-pink-400 break-all">
              {user?.email}
            </p>

            {error && (
              <p className="mt-4 rounded-lg border border-red-500/20 bg-red-500/10 py-2 text-red-400">
                {error}
              </p>
            )}
          </div>

          {/* OTP Inputs */}
          <div className="flex justify-center gap-3 mb-8">
            {Array(6).fill("_").map((_, i) => (
              <input
                key={i}
                ref={(el) => (inputRefs.current[i] = el)}
                type="text"
                maxLength={1}
                required
                onChange={(e) => {
                  if (e.target.value) {
                    inputRefs.current[i + 1]?.focus();
                  }
                }}
                onKeyDown={(e) => {
                  if (
                    e.key === "Backspace" &&
                    !e.target.value
                  ) {
                    inputRefs.current[i - 1]?.focus();
                  }
                }}
                className="h-14 w-14 max-sm:h-10 max-sm:w-10 rounded-xl border border-slate-700 bg-slate-800 text-center text-xl font-bold text-white outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-500/30"
              />
            ))}
          </div>

          {/* Verify Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 py-3 font-semibold text-white transition duration-300 hover:scale-[1.02] hover:from-pink-600 hover:to-rose-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Verifying......" : "Verify OTP"}
          </button>

          {/* Resend */}
          <p className="mt-8 text-center text-slate-400">
            Didn't receive the code?
            <button
              type="button"
              className="ml-2 font-medium text-pink-400 hover:text-pink-300 transition"
            >
              Resend OTP
            </button>
          </p>
        </form>
      </section>

      <Footer />
    </>
  );
};

export default OtpPage;