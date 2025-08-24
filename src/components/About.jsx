import React from "react";
import { FaBookOpen, FaUsers, FaCertificate, FaClock } from "react-icons/fa";

const features = [
  {
    id: 1,
    icon: <FaBookOpen />,
    title: "Expert-Led Courses",
    desc: "Learn from industry professionals with years of real-world experience and proven track records.",
  },
  {
    id: 2,
    icon: <FaUsers />,
    title: "Community Driven",
    desc: "Join a vibrant community of learners, share knowledge, and grow together with peers worldwide.",
  },
  {
    id: 3,
    icon: <FaCertificate />,
    title: "Certified Learning",
    desc: "Earn recognized certificates upon completion to showcase your skills to employers and clients.",
  },
  {
    id: 4,
    icon: <FaClock />,
    title: "Flexible Schedule",
    desc: "Learn at your own pace with 24/7 access to course materials and lifetime access to content.",
  },
];

const WhyChoose = () => {
  return (
    <div className="py-16 bg-gray-50">
      <div className=" mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Why Choose{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            EduLearn?
          </span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          We're dedicated to providing world-class education that empowers learners
          to achieve their goals. Our platform combines cutting-edge technology with proven
          teaching methodologies.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item) => (
            <div
              key={item.id}
              className="group bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition"
            >
              <div className="flex justify-center items-center mb-4">
                <div className="text-white bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-full text-3xl transform transition duration-300 group-hover:scale-110">
                  {item.icon}
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhyChoose;
