import React from "react";

const Footer = () => (
  <footer className="py-10 bg-gray-900 text-gray-400 text-center">
    <p>© {new Date().getFullYear()} ABUN. All rights reserved.</p>
    <div className="flex justify-center mt-4 space-x-6">
      <a href="#">Privacy</a>
      <a href="#">Terms</a>
      <a href="#">Contact</a>
    </div>
  </footer>
);

export default Footer;
