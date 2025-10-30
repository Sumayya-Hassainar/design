import React from "react";

const steps = [
  { idx: 1, title: "Enter a Topic", text: "Tell ABUN what you want to write about." },
  { idx: 2, title: "Choose Keywords", text: "Add SEO keywords and preferred tone." },
  { idx: 3, title: "Generate Content", text: "AI generates full drafts and outlines." },
  { idx: 4, title: "Edit & Publish", text: "Polish the result and export to your CMS." }
];

export default function HowItWorks(){
  return (
    <section id="how" className="py-20 bg-[var(--surface)]">
      <div className="container-1200">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="flex flex-col md:flex-row items-start gap-6">
          {steps.map((s) => (
            <div key={s.idx} className="flex-1 bg-white rounded-lg p-6 shadow-sm">
              <div className="w-12 h-12 rounded-full bg-[var(--indigo)] text-white flex items-center justify-center font-bold mb-3">
                {s.idx}
              </div>
              <h3 className="font-semibold mb-2">{s.title}</h3>
              <p className="text-gray-600 text-sm">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
