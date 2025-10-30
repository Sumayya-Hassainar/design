import React from "react";

const steps = [
  { step: "1", title: "Enter a Topic", text: "Tell ABUN what you want to write about." },
  { step: "2", title: "Choose Keywords", text: "Add keywords for SEO optimization." },
  { step: "3", title: "Generate Content", text: "Let the AI do the heavy lifting." },
  { step: "4", title: "Publish & Rank", text: "Export or post directly to your CMS." },
];

const HowItWorks = () => (
  <section className="py-20 px-8">
    <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
      {steps.map((s, i) => (
        <div key={i} className="text-center">
          <div className="w-12 h-12 mx-auto bg-indigo-600 text-white rounded-full flex items-center justify-center text-lg font-bold mb-4">
            {s.step}
          </div>
          <h3 className="font-semibold text-xl mb-2">{s.title}</h3>
          <p className="text-gray-600">{s.text}</p>
        </div>
      ))}
    </div>
  </section>
);

export default HowItWorks;
