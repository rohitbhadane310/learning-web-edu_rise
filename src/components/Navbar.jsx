import React from "react";
import { useState } from "react";
import { RiMenu2Fill } from "react-icons/ri";
import { LuX } from "react-icons/lu";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", id: "hero" },
    { label: "About", id: "about" },
    { label: "Courses", id: "courses" },
    { label: "Reviews", id: "reviews" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <nav className="fixed w-full bg-background/95 backdrop-blur-md border-b border-border z-50">
      <div className="mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-[#2563eb] to-[#7c3aed] bg-clip-text text-transparent">
              EduLearn
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button className=" hover:text-indigo-600 transition-colors cursor-pointer" key={item.id}>
                {item.label}
              </button>
            ))}
            <button className=" text-white bg-gradient-to-r from-[#2563eb] to-[#7c3aed] hover:shadow-md transition-all px-4 py-1 rounded-lg font-medium">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? (
                <LuX className="h-6 w-6" />
              ) : (
                <RiMenu2Fill className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-background/95 backdrop-blur-md border-t border-border">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <button className="block px-3 py-2 w-full text-left" key={item.id}>
                  {item.label}
                </button>
              ))}
              <button className="w-full text-white bg-gradient-to-r from-[#2563eb] to-[#7c3aed] rounded-2xl py-1.5">
                Get Started
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
