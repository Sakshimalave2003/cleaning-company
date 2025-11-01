import React from "react";
import homeBg from "../assets/home-bg.jpg";

function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section
        className="relative h-screen bg-cover bg-center flex items-center justify-center text-center text-white"
        style={{ backgroundImage: `url(${homeBg})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/80 via-purple-700/50 to-transparent"></div>

        {/* Hero Content */}
        <div className="relative z-10 px-6 sm:px-10 md:px-16 max-w-3xl">
          <h1 className="text-5xl sm:text-6xl font-extrabold mb-4 drop-shadow-lg animate-fadeIn">
            Welcome to <span className="text-green-300">ADLOOP365+</span>
          </h1>
          <p className="text-lg sm:text-xl mb-8 text-purple-100 leading-relaxed">
            Transform your space with expert cleaning services — spotless, fresh, and beautifully organized.
          </p>
          <button className="bg-white text-purple-700 font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-purple-100 hover:scale-105 transition duration-300">
            Book Cleaning Now
          </button>
        </div>

        {/* Floating Shapes for design */}
        <div className="absolute top-10 left-10 w-28 h-28 bg-purple-300/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-16 right-20 w-40 h-40 bg-green-300/30 rounded-full blur-3xl animate-pulse delay-700"></div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white text-center">
        <h2 className="text-4xl font-bold text-purple-700 mb-12">
          Why Choose Us
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-6xl mx-auto px-6">
          {[
            {
              title: "Professional Team",
              desc: "Highly trained experts delivering spotless results every time.",
              icon: "🧹",
            },
            {
              title: "Eco-Friendly Cleaning",
              desc: "Safe products for your home, your family, and the planet.",
              icon: "🌿",
            },
            {
              title: "Affordable Pricing",
              desc: "Premium quality cleaning that fits every budget.",
              icon: "💰",
            },
            {
              title: "100% Satisfaction",
              desc: "We don’t leave until you’re absolutely delighted!",
              icon: "✅",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-purple-50 hover:bg-purple-100 transition p-8 rounded-2xl shadow-md hover:shadow-xl transform hover:-translate-y-2 duration-300"
            >
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-purple-700 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
