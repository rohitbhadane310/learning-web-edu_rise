"use client";
import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-50 py-12 border-t">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-5 gap-10">
        {/* Left Section */}
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold text-indigo-600">EduLearn</h2>
          <p className="text-gray-600 mt-4">
            Empowering learners worldwide with high-quality, accessible
            education. Transform your future through our expert-led courses and
            supportive community.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6">
            <a
              href="#"
              className="p-3 bg-white rounded-full shadow hover:bg-indigo-600 hover:text-white transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="p-3 bg-white rounded-full shadow hover:bg-indigo-600 hover:text-white transition"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="p-3 bg-white rounded-full shadow hover:bg-indigo-600 hover:text-white transition"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="p-3 bg-white rounded-full shadow hover:bg-indigo-600 hover:text-white transition"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="#"
              className="p-3 bg-white rounded-full shadow hover:bg-indigo-600 hover:text-white transition"
            >
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* Links Section */}
        <div>
          <h4 className="font-semibold mb-4">Popular Courses</h4>
          <ul className="space-y-2 text-gray-600">
            <li>Web Development</li>
            <li>Data Science</li>
            <li>Digital Marketing</li>
            <li>UI/UX Design</li>
            <li>Mobile Development</li>
            <li>Cybersecurity</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-gray-600">
            <li>About Us</li>
            <li>Our Team</li>
            <li>Careers</li>
            <li>Press</li>
            <li>Blog</li>
            <li>Partnerships</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Support</h4>
          <ul className="space-y-2 text-gray-600">
            <li>Help Center</li>
            <li>Contact Us</li>
            <li>Student Support</li>
            <li>Technical Support</li>
            <li>Community Forum</li>
            <li>Status Page</li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-10 border-t pt-6 text-center text-gray-500 text-sm">
        @copyright developed by champion programmers | All rights reserved
      </div>
    </footer>
  );
};

export default Footer;
