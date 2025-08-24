"use client";
import React, { useState } from "react";
import { FaStar, FaUsers, FaClock, FaBookOpen } from "react-icons/fa";
import { LuX } from "react-icons/lu";

const courses = [
  {
    id: 1,
    level: "Beginner",
    title: "Complete Web Development",
    desc: "Master HTML, CSS, JavaScript, React, and Node.js to become a full-stack developer.",
    duration: "12 weeks",
    students: "15,234",
    price: "$99",
    rating: 4.9,
    tags: ["Live Projects", "Career Support", "Certificate"],
    syllabus: [
      "HTML, CSS, JavaScript Basics",
      "React & State Management",
      "Backend with Node.js & Express",
      "MongoDB Database",
      "Final Fullstack Project",
    ],
  },
    {
        id: 2,
        level: "Intermediate",
        title: "Data Science & Machine Learning",
        desc: "Learn Python, data analysis, visualization, and machine learning algorithms.",
        duration: "10 weeks",
        students: "8,765",
        price: "$129",
        rating: 4.8,
        tags: ["Hands-on", "Projects", "Certificate"],
        syllabus: [
        "Python for Data Science",
        "Data Analysis with Pandas",
        "Data Visualization with Matplotlib & Seaborn",
        "Machine Learning Algorithms",
        "Capstone Project",
        ],
    },
    {
        id: 3,
        level: "Advanced",
        title: "Digital Marketing Mastery",
        desc: "Comprehensive course on SEO, SEM, content marketing, and social media strategies.",
        duration: "8 weeks",
        students: "5,432",
        price: "$89",
        rating: 4.7,
        tags: ["Real-world", "Case Studies", "Certificate"],
        syllabus: [
        "SEO Fundamentals",
        "Content Marketing Strategies",
        "Social Media Marketing",
        "Email Marketing Campaigns",
        "Marketing Analytics",
        ],
    },
    {
        id: 4,
        level: "Beginner",
        title: "UI/UX Design Essentials",
        desc: "Learn design principles, wireframing, prototyping, and user research techniques.",
        duration: "6 weeks",
        students: "3,210",
        price: "$79",
        rating: 4.6,
        tags: ["Portfolio", "Tools", "Certificate"],
        syllabus: [
        "Design Principles",
        "Wireframing & Prototyping",
        "User Research Methods",
        "Design Tools (Figma, Sketch)",
        "Final Design Project",
        ],
    },
    {
        id: 5,
        level: "Intermediate",
        title: "Cloud Computing with AWS",
        desc: "Get hands-on experience with AWS services, architecture, and deployment strategies.",
        duration: "10 weeks",
        students: "4,567",
        price: "$149",
        rating: 4.8,
        tags: ["Labs", "Projects", "Certificate"],
        syllabus: [
        "AWS Fundamentals",
        "EC2, S3, RDS Services",
        "Serverless Architecture",
        "Security Best Practices",
        "Cloud Deployment Project",
        ],
    },
    {
        id: 6,
        level: "Advanced",
        title: "Cybersecurity Fundamentals",
        desc: "Learn about network security, ethical hacking, and risk management strategies.",
        duration: "8 weeks",
        students: "2,345",
        price: "$119",
        rating: 4.7,
        tags: ["Labs", "Cert Prep", "Certificate"],
        syllabus: [
        "Network Security Basics",
        "Ethical Hacking Techniques",
        "Risk Management",
        "Security Tools & Practices",
        "Final Security Assessment Project",
        ],
    },
];

const Courses = () => {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleEnroll = (e) => {
    e.preventDefault();
    setShowSuccess(true);

    setTimeout(() => {
      setSelectedCourse(null);
      setShowSuccess(false);
    }, 2000); // Auto close after 2 sec
  };

  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-4">
          Popular <span className="text-purple-600">Courses</span>
        </h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          Explore our most popular courses designed by industry experts to help
          you master in-demand skills and advance your career.
        </p>

        {/* Course Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition duration-300 hover:-translate-y-2"
            >
              {/* Top Row */}
              <div className="flex justify-between items-center mb-3">
                <span
                  className={`text-xs font-medium px-3 py-1 rounded-full ${
                    course.level === "Beginner"
                      ? "bg-green-100 text-green-600"
                      : course.level === "Intermediate"
                      ? "bg-yellow-100 text-yellow-600"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {course.level}
                </span>
                <div className="flex items-center text-orange-500">
                  <FaStar className="mr-1" /> {course.rating}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold mb-2 text-left text-gray-800">
                {course.title}
              </h3>
              <p className="text-gray-600 text-sm text-left mb-4">
                {course.desc}
              </p>

              {/* Details */}
              <div className="flex justify-between text-sm text-gray-500 mb-4">
                <span className="flex items-center gap-1">
                  <FaClock /> {course.duration}
                </span>
                <span className="flex items-center gap-1">
                  <FaUsers /> {course.students}
                </span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {course.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Price + Button */}
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-purple-600">
                  {course.price}
                </span>
                <button
                  onClick={() => setSelectedCourse(course)}
                  className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2 rounded-md flex items-center gap-2 hover:scale-105 transition"
                >
                  <FaBookOpen /> Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="mt-10">
          <button className="px-6 py-2 border rounded-md hover:bg-gray-100 transition">
            View All Courses
          </button>
        </div>
      </div>

      {/* Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-4xl p-6 relative flex flex-col md:flex-row gap-6">
            {/* Close Btn */}
            <button
              onClick={() => setSelectedCourse(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black"
            >
              <LuX size={28} className=" border-[1.2px] rounded-full px-1 py-1"/>
            </button>

            {/* Left: Course Details */}
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-purple-600 mb-2">
                {selectedCourse.title}
              </h3>
              <p className="text-gray-600 mb-4">{selectedCourse.desc}</p>

              <h4 className="font-semibold mb-2">Syllabus:</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                {selectedCourse.syllabus.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Right: Enroll Form */}
            <div className="w-full md:w-1/3 border-l pl-6">
              {!showSuccess ? (
                <form onSubmit={handleEnroll} className="space-y-4">
                  <h4 className="text-xl font-semibold mb-2">Enroll Now</h4>
                  <input
                    type="text"
                    placeholder="Your Name"
                    required
                    className="w-full border px-3 py-2 rounded-md"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    required
                    className="w-full border px-3 py-2 rounded-md"
                  />
                  <input
                    type="tel"
                    placeholder="Your Phone"
                    required
                    className="w-full border px-3 py-2 rounded-md"
                  />
                  <button
                    type="submit"
                    className="w-full bg-purple-600 text-white py-2 rounded-md hover:bg-purple-700 transition"
                  >
                    Submit
                  </button>
                </form>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-green-600">
                  <h4 className="text-2xl font-bold">🎉 Success!</h4>
                  <p>You've successfully enrolled in this course.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Courses;
