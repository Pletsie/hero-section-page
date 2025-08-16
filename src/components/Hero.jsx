import React from "react";
import { Link } from "react-router-dom";
import pulengImg from "../assets/puleng.jpg";

export default function Hero() {
  const navLinks = [
    { name: "ABOUT", path: "/about" },
    { name: "CREATE", path: "/create" },
    { name: "BLOG", path: "/blog" },
    { name: "GALLERY", path: "/gallery" },
    { name: "CONTACT", path: "/contact" },
  ];

  return (
    <div className="bg-gradient-to-r from-pink-400 via-orange-300 to-purple-500 min-h-screen p-6">
      
      {/* Navbar */}
      <nav className="flex justify-end space-x-8 text-black font-medium">
        {navLinks.map((link) => (
          <Link key={link.name} to={link.path} className="hover:underline">
            {link.name}
          </Link>
        ))}
      </nav>

      {/* Hero Content */}
      <div className="flex flex-col md:flex-row items-center gap-10 mt-10 md:mt-20 max-w-6xl mx-auto">
        
        {/* Left Text */}
        <div className="flex-1 text-black">
          <h1 className="text-4xl md:text-5xl font-bold font-serif leading-tight">
            P’s insights on life you don’t want to miss
          </h1>
          <p className="mt-4 text-base md:text-lg leading-relaxed">
            Puleng Letsie, an 18-year-old Botho University student and self-taught life coach,
            shares powerful insights on living authentically — free from societal expectations.
            She knows more than she should, and she's here to help you unlock your truth.
          </p>

          <div className="mt-6 space-x-4">
            <button className="bg-sky-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-sky-600 hover:scale-105 transition-transform duration-300">
              START YOUR JOURNEY
            </button>
            <button className="bg-white text-black border border-black px-5 py-2 rounded-md font-semibold hover:bg-gray-100 hover:scale-105 transition-transform duration-300">
              EXPLORE INSIGHTS
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1 relative flex justify-center items-center">
          <div className="w-56 h-56 rounded-full overflow-hidden border-4 border-white shadow-lg">
            <img
              src={pulengImg}
              alt="Puleng"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Badge */}
          <div className="absolute bottom-4 right-4 md:right-12 bg-white py-1 px-4 rounded-full shadow-md z-10">
            <span className="font-semibold text-sm text-black">Meet Puleng</span>
          </div>
        </div>
      </div>
    </div>
  );
}








