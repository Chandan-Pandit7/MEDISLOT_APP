import React, { useState } from "react";
import { assets } from "../assets/assets";
import { NavLink, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const [token, setToken] = useState(true);

  const linkStyle =
    "relative py-2 text-gray-700 hover:text-primary transition";

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="flex items-center justify-between px-6 md:px-12 py-4 border-b">
        
        {/* Logo */}
        <img
          onClick={() => navigate("/")}
          className="w-40 cursor-pointer"
          src={assets.logo1}
          alt="Logo"
        />

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 font-medium">
          {["/", "/doctors", "/about", "/contact"].map((path, i) => (
            <NavLink key={i} to={path}>
              {({ isActive }) => (
                <li
                  className={`${linkStyle} ${
                    isActive ? "text-primary" : ""
                  }`}
                >
                  {path === "/"
                    ? "HOME"
                    : path.replace("/", "").toUpperCase()}
                  <span
                    className={`absolute left-0 -bottom-1 h-0.5 bg-primary transition-all ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </li>
              )}
            </NavLink>
          ))}
        </ul>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {token ? (
            <div className="relative group flex items-center gap-2 cursor-pointer">
              <img
                className="w-9 h-9 rounded-full border"
                src={assets.profile_pic}
                alt="Profile"
              />
              <img className="w-3" src={assets.dropdown_icon} alt="" />

              {/* Dropdown */}
              <div className="absolute right-0 top-12 hidden group-hover:block">
                <div className="bg-white shadow-xl rounded-xl w-48 p-4 text-gray-600 flex flex-col gap-3">
                  <p
                    onClick={() => navigate("/my-profile")}
                    className="hover:text-primary cursor-pointer"
                  >
                    My Profile
                  </p>
                  <p
                    onClick={() => navigate("/my-appointments")}
                    className="hover:text-primary cursor-pointer"
                  >
                    My Appointments
                  </p>
                  <p
                    onClick={() => setToken(false)}
                    className="hover:text-red-500 cursor-pointer"
                  >
                    Logout
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="hidden md:block bg-primary text-white px-7 py-2.5 rounded-full font-medium hover:scale-105 transition"
            >
              Create Account
            </button>
          )}

          {/* Mobile Menu Icon */}
          <img
            onClick={() => setShowMenu(true)}
            className="w-6 md:hidden cursor-pointer"
            src={assets.menu_icon}
            alt="Menu"
          />
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-50 bg-white transform transition-transform duration-300 ${
          showMenu ? "translate-x-0" : "translate-x-full"
        } md:hidden`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b">
          <img className="w-36" src={assets.logo1} alt="Logo" />
          <img
            onClick={() => setShowMenu(false)}
            className="w-7 cursor-pointer"
            src={assets.cross_icon}
            alt="Close"
          />
        </div>

        <ul className="flex flex-col items-center gap-6 mt-12 text-lg font-medium">
          {[
            { name: "Home", path: "/" },
            { name: "All Doctors", path: "/doctors" },
            { name: "About", path: "/about" },
            { name: "Contact", path: "/contact" },
          ].map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setShowMenu(false)}
            >
              <span className="px-6 py-3 rounded-full hover:bg-primary/10 transition">
                {item.name}
              </span>
            </NavLink>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
