"use client";
import React from "react";
import Slider from "react-slick";
import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Software Developer at Tech Corp",
    review:
      "EduLearn transformed my career! The web development course was comprehensive and the instructors were incredibly supportive. I landed my dream job within 3 months of completing the course.",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Smith",
    role: "Data Analyst at FinTech Ltd",
    review:
      "The data science program exceeded my expectations. The hands-on projects gave me real-world experience and boosted my confidence.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Davis",
    role: "Digital Marketer at GrowthHub",
    review:
      "Amazing experience! The digital marketing course helped me launch my own agency. Highly recommend EduLearn to anyone.",
    rating: 4,
  },
  {
    id: 4,
    name: "David Wilson",
    role: "UX Designer at Creative Studio",
    review:
      "The UI/UX design course was fantastic. The mentors guided me step by step and my portfolio improved a lot.",
    rating: 5,
  },
  {
    id: 5,
    name: "Sophia Lee",
    role: "Frontend Engineer at StartupX",
    review:
      "I loved the projects! They were challenging but practical. This course gave me real confidence as a developer.",
    rating: 4,
  },
  {
    id: 6,
    name: "James Brown",
    role: "Product Manager at Innovate Inc",
    review:
      "EduLearn made me industry-ready. The blend of theory and practice was exactly what I needed to grow in my career.",
    rating: 5,
  },
];

const stats = [
  { value: "4.9/5", label: "Average Rating" },
  { value: "50K+", label: "Happy Students" },
  { value: "95%", label: "Course Completion" },
  { value: "85%", label: "Career Growth" },
];

const Testimonials = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
  };

  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 text-center">
        
        {/* Heading */}
        <h2 className="text-4xl font-bold mb-4">
          What Our <span className="text-indigo-600">Students Say</span>
        </h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          Join thousands of successful graduates who transformed their careers
          with EduLearn. Here's what they have to say about their learning
          journey.
        </p>

        {/* Slider */}
        <Slider {...settings}>
          {testimonials.map((t) => (
            <div key={t.id} className=" py-2">
              <div className="bg-white shadow-lg rounded-xl p-8 max-w-3xl mx-auto">
                {/* Rating */}
                <div className="flex justify-center mb-4 text-yellow-400">
                  {Array(t.rating)
                    .fill()
                    .map((_, i) => (
                      <FaStar key={i} size={22} />
                    ))}
                </div>

                {/* Review Text */}
                <p className="text-lg text-gray-700 italic mb-6">
                  "{t.review}"
                </p>

                {/* User Info (no image) */}
                <div className="text-center">
                  <h4 className="font-semibold">{t.name}</h4>
                  <p className="text-gray-500 text-sm">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </Slider>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 my-16 gap-5 px-0 lg:px-44">
          {stats.map((s, i) => (
            <div key={i}>
              <h3 className="text-3xl md:text-4xl font-bold text-indigo-600">
                {s.value}
              </h3>
              <p className="text-gray-600">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
