'use client'

import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Mission from "@/components/Mission";
import Courses from "@/components/Courses";
import Contact from "@/components/Contact";

import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";


const page = () => {
  return (
    <>
    <Navbar />
    <Hero/>
    <About/>
    <Mission/>
    <Courses/>
    <ChatBot/>
    <Testimonials/>
    <Contact/>
    <Footer/>
    </>
  );
};

export default page;
