import React from "react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-sm border-b">
      <div className="container-1200 flex items-center justify-between h-18 py-4">
        <div className="flex items-center space-x-3">
          <span className="text-2xl font-extrabold" style={{ color: "var(--indigo)" }}>
            ABUN
          </span>
          <span className="text-sm text-gray-500 hidden md:inline">Write Smarter. Rank Higher.</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm text-gray-600">
          <a href="#features" className="hover:text-indigo-600">Features</a>
          <a href="#how" className="hover:text-indigo-600">How it works</a>
          <a href="#pricing" className="hover:text-indigo-600">Pricing</a>
          <a href="#testimonials" className="hover:text-indigo-600">Testimonials</a>
        </nav>

        <div className="flex items-center gap-4">
          <button className="hidden md:inline px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-100">Sign in</button>
          <button className="px-4 py-2 rounded-md bg-[var(--indigo)] text-white font-semibold shadow-sm hover:bg-indigo-700">
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
}
