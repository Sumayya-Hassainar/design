import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-8 py-5 shadow-sm bg-white sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-indigo-600">ABUN</h1>
      <ul className="hidden md:flex space-x-8">
        <li><a href="#features" className="hover:text-indigo-600">Features</a></li>
        <li><a href="#pricing" className="hover:text-indigo-600">Pricing</a></li>
        <li><a href="#testimonials" className="hover:text-indigo-600">Testimonials</a></li>
      </ul>
      <button className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700">
        Get Started
      </button>
    </nav>
  );
};

export default Navbar;
