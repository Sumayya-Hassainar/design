import React from "react";
import { PenTool, Search, Zap, DollarSign } from "lucide-react";

const features = [
  { icon: <PenTool size={32} />, title: "AI Content Writer", text: "Generate high-quality articles in seconds." },
  { icon: <Search size={32} />, title: "Keyword Research", text: "Find trending keywords that rank easily." },
  { icon: <Zap size={32} />, title: "SEO Optimized", text: "Built-in SEO scoring and readability checks." },
  { icon: <DollarSign size={32} />, title: "Affordable Plans", text: "Get premium AI writing at minimal cost." },
];

const Features = () => (
  <section id="features" className="py-20 px-8 text-center bg-gray-50">
    <h2 className="text-3xl font-bold mb-12">Why Choose ABUN?</h2>
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
      {features.map((f, i) => (
        <div key={i} className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition">
          <div className="text-indigo-600 mb-4 flex justify-center">{f.icon}</div>
          <h3 className="font-semibold text-xl mb-2">{f.title}</h3>
          <p className="text-gray-600">{f.text}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Features;
