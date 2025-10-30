import React from "react";

export default function Footer(){
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="container-1200 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <div className="text-2xl font-extrabold text-white">ABUN</div>
          <p className="text-sm mt-2">AI content writer that helps you create valuable content and rank higher.</p>
        </div>

        <div className="flex gap-8">
          <div>
            <h4 className="font-semibold mb-3 text-white">Product</h4>
            <ul className="text-sm space-y-2">
              <li><a href="#features" className="hover:text-white">Features</a></li>
              <li><a href="#pricing" className="hover:text-white">Pricing</a></li>
              <li><a href="#how" className="hover:text-white">How it works</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3 text-white">Company</h4>
            <ul className="text-sm space-y-2">
              <li><a href="#" className="hover:text-white">About</a></li>
              <li><a href="#" className="hover:text-white">Blog</a></li>
              <li><a href="#" className="hover:text-white">Contact</a></li>
            </ul>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-white">Subscribe</h4>
          <form className="flex gap-2">
            <input type="email" placeholder="Your email" className="px-3 py-2 rounded-l-md text-black" />
            <button className="px-4 py-2 rounded-r-md bg-[var(--indigo)] text-white">Subscribe</button>
          </form>
        </div>
      </div>

      <div className="container-1200 text-center text-gray-500 text-sm mt-8">
        © {new Date().getFullYear()} ABUN. All rights reserved.
      </div>
    </footer>
  );
}

