import React from "react";
import deepCleaning from "../assets/deep-cleaning.jpg";
import generalCleaning from "../assets/general-cleaning.jpg";
import kitchen from "../assets/kitchen.jpg";
import mirror from "../assets/mirror.jpeg";

function About() {
  const services = [
    { name: "General Home Cleaning", image: generalCleaning },
    { name: "Full Home Deep Cleaning", image: deepCleaning },
    { name: "Kitchen Cleaning", image: kitchen },
    { name: "Mirror & Glass Cleaning", image: mirror },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-purple-100 py-16 px-6 font-sans flex flex-col items-center">
      {/* Page Title */}
      <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-8">
        Our Cleaning Services
      </h1>

      {/* Intro Text */}
      <p className="max-w-3xl mx-auto text-center text-gray-700 text-lg leading-relaxed mb-16">
        At <span className="font-semibold text-purple-700">ADLOOP365+</span>, we
        are passionate about making your spaces spotless and comfortable.
        Whether it’s a one-time deep cleaning or a routine maintenance service,
        our expert team ensures top-notch results with eco-friendly products and
        advanced cleaning tools.
      </p>

      {/* Centered Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 justify-items-center">
        {services.map((service, index) => (
          <div
            key={index}
            className="rounded-2xl overflow-hidden shadow-xl bg-purple-100 cursor-pointer transform transition duration-300 hover:scale-105 w-[400px]"
          >
            {/* Image */}
            <img
              src={service.image}
              alt={service.name}
              className="w-full h-[300px] object-cover object-center"
            />

            {/* Text below image */}
            <div className="text-center py-4 bg-purple-100">
              <h3 className="text-lg md:text-xl font-semibold text-gray-800">
                {service.name}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About;
