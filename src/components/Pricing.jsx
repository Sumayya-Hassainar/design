import React from "react";

const Testimonials = () => (
  <section id="testimonials" className="py-20 bg-gray-50 text-center px-8">
    <h2 className="text-3xl font-bold mb-10">What Our Users Say</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {["This tool saves hours every week!", "Quality content in minutes!", "Simple, affordable, and powerful!"].map(
        (quote, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
            <p className="italic text-gray-600 mb-4">“{quote}”</p>
            <h4 className="font-semibold">User {i + 1}</h4>
            <span className="text-sm text-gray-500">Content Creator</span>
          </div>
        )
      )}
    </div>
  </section>
);

export default Testimonials;
