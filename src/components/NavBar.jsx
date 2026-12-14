import React from "react";

export function NavBar() {
  return (
    <header className="w-full bg-[#F9F8F6] border-b border-[#DAD6D1] flex justify-center">
      <nav className="w-full max-w-[1440px] min-h-[80px] px-6 lg:px-[120px] py-[16px] flex items-center justify-between">
        <a
          href="/"
          className="text-2xl font-bold tracking-tight text-[#26231E] leading-none"
        >
          hh<span className="text-[#75716B]">.</span>
        </a>

        <div className="hidden md:flex items-center gap-2">
          <button
            type="button"
            className="px-10 py-3 rounded-full border border-[#75716B] bg-white text-[#26231E] text-sm font-medium hover:bg-[#EFECE8] transition cursor-pointer"
          >
            Log in
          </button>
          <button
            type="button"
            className="px-10 py-3 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-[#3A3630] transition cursor-pointer"
          >
            Sign up
          </button>
        </div>

        <button
          type="button"
          className="md:hidden p-2 text-[#26231E]"
          aria-label="Toggle menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </button>
      </nav>
    </header>
  );
}