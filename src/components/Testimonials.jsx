import React from "react";

const quotes = [
  { q: "This tool saves hours every week!", name: "Priya K.", role: "Content Creator" },
  { q: "Quality content in minutes!", name: "Aman R.", role: "SEO Specialist" },
  { q: "Simple, affordable, and powerful!", name: "Lina S.", role: "Founder" }
];

export default function Testimonials(){
  return (
    <section id="testimonials" className="py-20">
      <div className="container-1200 text-center">
        <h2 className="text-3xl font-bold mb-8">What Our Users Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quotes.map((t, i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow-sm">
              <p className="italic text-gray-600 mb-4">“{t.q}”</p>
              <div className="flex items-center gap-3 justify-center">
                <div className="w-10 h-10 rounded-full bg-[var(--indigo)] text-white flex items-center justify-center font-semibold">{t.name.charAt(0)}</div>
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-gray-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
