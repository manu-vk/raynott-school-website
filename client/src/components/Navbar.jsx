
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  GraduationCap,
  UserRound,
  ChevronDown,
  LogOut,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const links = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Academics", path: "/academics" },
    { name: "Admissions", path: "/admissions" },
    { name: "Check Status", path: "/check-admission-status" },
    { name: "Facilities", path: "/facilities" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact Us", path: "/contact" },
  ];

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    setMenuOpen(false);
    toast.success("Logged out successfully!");
    navigate("/");
  };

  return (
    <>
      <header className="bg-[#111827] sticky top-0 z-50 shadow-lg">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10 min-h-[90px] flex items-center justify-between gap-5">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <div className="bg-orange-500 p-2 rounded-lg text-white">
              <GraduationCap size={30} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-orange-400">
                RAYNOTT
              </h1>
              <p className="text-[10px] tracking-[2px] text-gray-300">
                INTERNATIONAL SCHOOL
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-5">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-[14px] font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-orange-400"
                      : "text-white hover:text-orange-400"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Login / Profile */}
          <div className="hidden xl:flex items-center">
            {!user ? (
              <Link
                to="/login"
                className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition"
              >
                Login
              </Link>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 text-white hover:text-orange-400 transition"
                >
                  <UserRound size={26} />
                  <ChevronDown size={16} />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 top-12 w-52 bg-white rounded-lg shadow-xl py-2 text-gray-800">
                    <p className="px-4 py-3 font-semibold border-b border-gray-200">
                      {user.parentName}
                    </p>

                    <Link
                      to="/profile"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 px-4 py-3 hover:bg-gray-100 transition"
                    >
                      <UserRound size={17} />
                      My Profile
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 px-4 py-3 w-full text-left text-red-600 hover:bg-gray-100 transition"
                    >
                      <LogOut size={17} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => {
              setMenuOpen(!menuOpen);
              setProfileOpen(false);
            }}
            className="xl:hidden text-white hover:text-orange-400 transition"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`xl:hidden absolute top-full left-0 w-full bg-[#1F2937] px-6 overflow-hidden transition-all duration-500 ease-in-out ${
            menuOpen
              ? "max-h-[800px] opacity-100 py-5"
              : "max-h-0 opacity-0 py-0 pointer-events-none"
          }`}
        >
          <div className="space-y-4">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block font-medium hover:translate-x-2 transition-all duration-300 ${
                    isActive
                      ? "text-orange-400"
                      : "text-white hover:text-orange-400"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Mobile Login / Profile */}
          <div className="border-t border-gray-600 mt-5 pt-5">
            {!user ? (
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="block bg-orange-500 text-white text-center py-3 rounded-lg font-semibold hover:bg-orange-600 transition"
              >
                Login
              </Link>
            ) : (
              <div className="space-y-4">
                <p className="text-orange-400 font-semibold">
                  {user.parentName}
                </p>

                <Link
                  to="/profile"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 text-white hover:text-orange-400"
                >
                  <UserRound size={18} />
                  My Profile
                </Link>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-red-400 hover:text-red-300"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Announcement Bar */}
      <div className="bg-gradient-to-r from-orange-600 to-amber-500 text-white py-3 overflow-hidden">
        <div className="animate-marquee flex items-center gap-12 w-max text-sm md:text-base font-bold">
          <span>Admissions Open 2027–28!</span>
          <span>Enrolment Now Started</span>
          <span>Book Your Campus Visit Today!</span>
          <span>Admissions Open 2027–28!</span>
          <span>Enrolment Now Started</span>
          <span>Book Your Campus Visit Today!</span>
        </div>
      </div>
    </>
  );
};

export default Navbar;
