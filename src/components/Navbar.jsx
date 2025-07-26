"use client";
import { useEffect, useState } from "react";
import Dropdown from "./Dropdown";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "backdrop-blur-sm bg-black/10" : "bg-transparent"
        }`}
      >
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 py-3 flex justify-between items-center">
          {/* Brand */}
          <div className="text-white text-xl md:text-3xl font-semibold uppercase tracking-tight">
            Weularity
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={toggleMenu}
              className="flex items-center w-[130px] gap-2 bg-[#151517] text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-neutral-900 transition"
            >
              <span className="text-xl mx-auto font-bold">
                {isMenuOpen ? "×" : "="}
              </span>
              Menu
            </button>

            <button className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full text-sm font-semibold hover:bg-gray-200 transition">
              <span className="text-xl">→</span> Get Started
            </button>
          </div>

          {/* Mobile Menu */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={toggleMenu}
              className="flex items-center justify-center w-11 h-11 bg-[#151517] text-white rounded-full hover:bg-neutral-900 transition"
            >
              <span className="text-2xl font-bold">
                {isMenuOpen ? "×" : "="}
              </span>
            </button>

            <button className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition">
              <span className="text-xl">→</span> Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Dropdown Navigation */}
      <Dropdown isOpen={isMenuOpen} onClose={closeMenu} />

      {/* Overlay for mobile */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 md:hidden"
          onClick={closeMenu}
        ></div>
      )}
    </>
  );
};

export default Navbar;
