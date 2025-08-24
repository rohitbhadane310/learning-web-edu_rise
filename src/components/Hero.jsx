import React from "react";
import { FaPlay } from "react-icons/fa";

const Hero = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[url('/hero.jpg')] bg-cover bg-center bg-no-repeat">
      {/* Overlay for dark effect */}
      <div className="absolute inset-0 bg-white/70"></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Transform Your{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            Future Through Learning
          </span>
        </h1>

        <p className="text-gray-700 max-w-2xl mx-auto">
          Join thousands of students mastering new skills with our expert-led
          courses. Start your learning journey today and unlock your potential.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-md shadow-md hover:scale-105 transition">
            Start Learning Now 
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-white text-gray-800 border rounded-md shadow-md hover:scale-105 transition">
            <FaPlay /> Watch Demo
          </button>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-3 gap-8 pt-10 max-w-3xl mx-auto text-center">
          <div>
            <h2 className="text-4xl font-bold text-blue-600">50K+</h2>
            <p className="text-gray-700">Active Students</p>
          </div>
          <div>
            <h2 className="text-4xl font-bold text-blue-600">200+</h2>
            <p className="text-gray-700">Expert Courses</p>
          </div>
          <div>
            <h2 className="text-4xl font-bold text-blue-600">98%</h2>
            <p className="text-gray-700">Success Rate</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
