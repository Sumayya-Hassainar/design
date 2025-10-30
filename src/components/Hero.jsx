import React from "react";

const Hero = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-16 py-20 bg-gradient-to-r from-indigo-50 to-white">
      <div className="max-w-xl space-y-6">
        <h1 className="text-5xl font-bold leading-tight text-gray-900">
          AI that writes content <span className="text-indigo-600">your readers love</span>.
        </h1>
        <p className="text-gray-600 text-lg">
          ABUN helps you create SEO-friendly blogs, ads, and social posts instantly — easy, fast, and affordable.
        </p>
        <div className="flex space-x-4">
          <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700">
            Start Free Trial
          </button>
          <button className="border border-indigo-600 text-indigo-600 px-6 py-3 rounded-lg hover:bg-indigo-50">
            Watch Demo
          </button>
        </div>
      </div>
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCYDrYH8NIb_DTnQA1U4v8C8qln3faQBRHIQ&s"
        alt="AI illustration"
        className="w-full md:w-1/2 mt-10 md:mt-0"
      />
    </section>
  );
};

export default Hero;
