import React from "react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#1B2A4A]/95 backdrop-blur-md border-b border-[#D4A843]/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-[#D4A843] font-bold text-xl">
          SSB
        </h1>

        <div className="hidden md:flex gap-8 text-[#F5F0E8]">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#achievements">Achievements</a>
          <a href="#contact">Contact</a>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;