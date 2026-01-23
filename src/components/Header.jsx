import React from "react";
import { assets } from "../assets/assets";

const Header = () => {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-indigo-500 to-purple-600 px-6 md:px-10 lg:px-20">
      
      {/* Decorative blur shapes */}
      <div className="absolute -top-24 -left-24 w-96 h-99 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-black/10 rounded-full blur-3xl"></div>

      <div className="relative flex flex-col md:flex-row items-center">
        
        {/* Left Section */}
        <div className="md:w-1/2 flex flex-col items-start justify-center gap-6 py-14 md:py-[8vw]">
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Book Appointments <br />
            <span className="text-yellow-300">With Trusted Doctors</span>
          </h1>

          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-xl">
            <img
              className="w-28"
              src={assets.group_profiles}
              alt="Doctors"
            />
            <p className="text-white text-sm md:text-base font-light leading-relaxed">
              Browse through our verified doctors and
              <br className="hidden sm:block" />
              book your appointment in minutes.
            </p>
          </div>

          <a
            href="#speciality"
            className="group flex items-center gap-3 bg-white px-8 py-3 rounded-full text-gray-700 font-medium shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            Book Appointment
            <img
              className="w-3 group-hover:translate-x-1 transition-transform"
              src={assets.arrow_icon}
              alt="Arrow"
            />
          </a>
        </div>

        {/* Right Section */}
        {/* Right Section */}
<div className="md:w-1/2 flex items-end justify-center pt-10 md:pt-0">
  <img
    className="w-full max-w-lg object-contain drop-shadow-2xl"
    src={assets.header_img}
    alt="Doctor Illustration"
  />
</div>

      </div>
    </div>
  );
};

export default Header;
