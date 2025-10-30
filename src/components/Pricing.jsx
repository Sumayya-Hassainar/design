import React from "react";

const plans = [
  { name: "Free", price: "$0", features: ["5 Articles/mo", "Basic AI", "Community Support"], highlight: false },
  { name: "Pro", price: "$19", features: ["Unlimited Articles", "Advanced AI", "Priority Support"], highlight: true },
  { name: "Agency", price: "$49", features: ["Multi-user", "White Label", "Dedicated Support"], highlight: false }
];

export default function Pricing(){
  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="container-1200 text-center">
        <h2 className="text-3xl font-bold mb-8">Choose Your Plan</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((p, i) => (
            <div key={i} className={`${p.highlight ? "bg-[var(--indigo)] text-white scale-105" : "bg-white"} p-8 rounded-lg shadow-md`}>
              <div className="text-xl font-semibold mb-2">{p.name}</div>
              <div className="text-4xl font-extrabold mb-4">{p.price}<span className={`${p.highlight ? "text-white" : "text-gray-500"} text-base`}>/mo</span></div>
              <ul className="space-y-2 mb-6 text-sm">
                {p.features.map((f, j) => (
                  <li key={j} className={`${p.highlight ? "" : "text-gray-600"}`}>• {f}</li>
                ))}
              </ul>
              <button className={`${p.highlight ? "bg-white text-[var(--indigo)] px-6 py-3 rounded-md font-semibold hover:bg-gray-100" : "bg-[var(--indigo)] text-white px-6 py-3 rounded-md font-semibold hover:bg-indigo-700"}`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
