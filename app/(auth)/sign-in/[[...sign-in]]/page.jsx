"use client";

import { SignIn } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="min-h-screen relative flex flex-col bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white">
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_#8e2de2_0%,_transparent_60%),_radial-gradient(circle_at_bottom_right,_#4a00e0_0%,_transparent_60%)] opacity-40 animate-pulse" />

      {/* Top purple bar */}
      <header className="h-12 bg-gradient-to-r from-purple-700 to-indigo-700 shadow-lg z-10"></header>

      <main className="relative z-10 flex justify-center items-stretch flex-1">
        <div className="max-w-screen-xl w-full m-6 bg-white/10 backdrop-blur-xl shadow-2xl rounded-2xl flex overflow-hidden border border-white/10">
          {/* Left: Clerk SignIn */}
          <section className="w-full lg:w-1/2 xl:w-5/12 p-8 sm:p-12 flex justify-center items-center">
            <div className="mx-auto w-full max-w-md">
              <div className="flex justify-start mb-8">
                <img
                  src="https://storage.googleapis.com/devitary-image-host.appspot.com/15846435184459982716-LogoMakr_7POjrN.png"
                  alt="Logo"
                  className="w-28 drop-shadow-lg"
                />
              </div>

              <h2 className="text-3xl font-bold text-white mb-6 tracking-wide">
                Welcome Back 👋
              </h2>
              <p className="text-sm text-gray-300 mb-8">
                Sign in to continue your AI Mock Interview journey and master your next interview with confidence.
              </p>

              <SignIn
                appearance={{
                  elements: {
                    formButtonPrimary:
                      "bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold rounded-lg shadow-md transition-all",
                    card: "shadow-none bg-transparent",
                    headerTitle:
                      "text-2xl font-extrabold text-white mb-4 tracking-wide",
                    formFieldInput:
                      "bg-white/20 border border-white/30 rounded-lg text-white text-sm placeholder-gray-300 focus:ring-2 focus:ring-indigo-400",
                    footer: "hidden",
                  },
                  layout: {
                    socialButtonsPlacement: "top",
                    socialButtonsVariant: "iconButton",
                  },
                }}
              />
            </div>
          </section>

          {/* Right: Illustration */}
          <aside className="hidden lg:flex flex-1 items-center justify-center bg-gradient-to-tr from-indigo-800/30 to-purple-700/30">
            <div
              className="m-10 xl:m-12 w-full h-full bg-contain bg-center bg-no-repeat scale-110 drop-shadow-xl"
              style={{
                backgroundImage:
                  "url('https://storage.googleapis.com/devitary-image-host.appspot.com/15848031292911696601-undraw_designer_life_w96d.svg')",
              }}
            ></div>
          </aside>
        </div>
      </main>

      <footer className="text-center py-4 text-gray-400 text-xs tracking-wide">
        © {new Date().getFullYear()} AI Mock Interview Portal • Built with 💜 using Clerk + Next.js
      </footer>
    </div>
  );
}
