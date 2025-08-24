"use client";
import React from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            Get In <span className="text-indigo-600">Touch</span>
          </h2>
          <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
            Ready to start your learning journey? Have questions about our
            courses? We're here to help you succeed every step of the way.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left: Contact Form */}
          <div className="bg-white shadow-lg rounded-xl p-8">
            <h3 className="text-xl font-semibold mb-6">Send us a Message</h3>
            <form className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your full name"
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <input
                  type="email"
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <input
                type="text"
                placeholder="What's this about?"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <textarea
                placeholder="Tell us more about your inquiry..."
                rows="4"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              ></textarea>
              <button
                type="submit"
                className="w-full py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Right: Contact Info */}
          <div className="space-y-6">
            <div className="flex items-start gap-4 bg-white shadow-lg rounded-xl p-5">
              <FaEnvelope className="text-indigo-600 text-2xl mt-1" />
              <div>
                <h4 className="font-semibold">Email Us</h4>
                <p className="text-gray-500">hello@edulearn.com</p>
             
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white shadow-lg rounded-xl p-5">
              <FaPhone className="text-indigo-600 text-2xl mt-1" />
              <div>
                <h4 className="font-semibold">Call Us</h4>
                <p className="text-gray-500">+1 (555) 123-4567</p>
              
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white shadow-lg rounded-xl p-5">
              <FaMapMarkerAlt className="text-indigo-600 text-2xl mt-1" />
              <div>
                <h4 className="font-semibold">Visit Us</h4>
                <p className="text-gray-500">
                  123 Learning St, Education City, EC 12345
                </p>
              
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white shadow-lg rounded-xl p-5">
              <FaClock className="text-indigo-600 text-2xl mt-1" />
              <div>
                <h4 className="font-semibold">Support Hours</h4>
                <p className="text-gray-500">24/7 Online Support</p>
                
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
