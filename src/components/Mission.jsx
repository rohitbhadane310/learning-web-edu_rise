import React from "react";

const Mission = () => {
  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 w-full lg:w-2/3">
        <div className="bg-white rounded-2xl shadow-md p-10 flex flex-col md:flex-row items-center md:items-start gap-10">
          {/* Left Content */}
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              To democratize education by making high-quality learning accessible
              to everyone, regardless of their background or location. We believe
              that knowledge is the key to unlocking human potential.
            </p>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                Personalized learning paths
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                Industry-relevant curriculum
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                Continuous support and mentorship
              </li>
            </ul>
          </div>

          {/* Right Content */}
          <div className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl p-10 flex flex-col justify-center items-start">
            <h3 className="text-5xl font-bold mb-2">5+</h3>
            <p className="text-lg font-semibold mb-2">Years of Excellence</p>
            <p className="text-white/90">
              Trusted by students and professionals worldwide for transformative
              learning experiences.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mission;
