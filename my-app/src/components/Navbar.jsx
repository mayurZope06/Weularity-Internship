"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation"; // Add this import
import { ShoppingBag } from "lucide-react";
import Dropdown from "./Dropdown";
import CartModal from "./CartModal";
import Link from "next/link";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const pathname = usePathname(); // Get current pathname

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);
  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  // Check if we're on the get-started page
  const isGetStartedPage = pathname === "/get-started";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        setIsCartOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Animated Hamburger Component
  const AnimatedHamburger = () => (
    <div className="w-6 h-6 flex flex-col justify-center items-center relative">
      <motion.div
        className="absolute w-6 h-0.5 bg-white origin-center"
        animate={{
          rotate: isMenuOpen ? 45 : 0,
          y: isMenuOpen ? 0 : -3,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-6 h-0.5 bg-white origin-center"
        animate={{
          rotate: isMenuOpen ? -45 : 0,
          y: isMenuOpen ? 0 : 3,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      />
    </div>
  );

  return (
    <>
      {/* NAVBAR - Higher z-index to stay above dropdown */}
      <nav
        className={`fixed top-0 left-0 w-full z-[60] transition-all duration-300 ${
          scrolled ? "backdrop-blur-sm bg-black/10" : "bg-transparent"
        }`}
      >
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 py-3 flex justify-between items-center">
          {/* Brand */}
          <Link href="/">
            <div className="text-white text-xl md:text-3xl font-semibold uppercase tracking-tight">
              Weularity
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-4">
            {/* Conditionally render Get Started button */}
            {!isGetStartedPage && (
              <Link href="/get-started">
                <button className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition-all duration-300 relative z-[61]">
                  Get Started
                </button>
              </Link>
            )}

            {/* Cart Icon */}
            <motion.button
              onClick={openCart}
              className="relative w-10 h-10 rounded-full bg-[#151517] text-white flex items-center justify-center hover:bg-neutral-900 transition-all duration-300 relative z-[61]"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ShoppingBag size={18} />
              <span className="absolute -top-1 -right-1 w-4 h-4 text-[10px] bg-white text-[#151517] rounded-full flex items-center justify-center font-semibold">
                0
              </span>
            </motion.button>

            <button
              onClick={toggleMenu}
              className="flex items-center w-[130px] gap-3 bg-[#151517] text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-neutral-900 transition-all duration-300 relative z-[61]"
            >
              <AnimatedHamburger />
              <span>Menu</span>
            </button>
          </div>

          {/* Mobile Menu */}

          <div className="flex md:hidden items-center gap-3 h-11">
            {/* Conditionally render Get Started button */}
            {!isGetStartedPage && (
              <Link href="/get-started">
                <button className="flex items-center gap-2 bg-white text-black px-3 py-2 rounded-full text-xs font-semibold hover:bg-gray-200 transition-all duration-300 relative z-[61] md:px-4 md:py-2 md:text-sm">
                  Get Started
                </button>
              </Link>
            )}

            {/* Cart Icon - Mobile */}
            <motion.button
              onClick={openCart}
              className="relative w-11 h-11 rounded-full bg-[#151517] text-white flex items-center justify-center hover:bg-neutral-900 transition-all duration-300 relative z-[61]"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ShoppingBag size={18} />
              <span className="absolute -top-1 -right-1 w-4 h-4 text-[10px] bg-white text-[#151517] rounded-full flex items-center justify-center font-semibold">
                0
              </span>
            </motion.button>

            <button
              onClick={toggleMenu}
              className="flex items-center justify-center w-11 h-11 bg-[#151517] text-white rounded-full hover:bg-neutral-900 transition-all duration-300 relative z-[61]"
            >
              <AnimatedHamburger />
            </button>
          </div>
        </div>
      </nav>

      {/* Dropdown Navigation - Lower z-index */}
      <Dropdown isOpen={isMenuOpen} onClose={closeMenu} />

      {/* Overlay for mobile - Even lower z-index */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-[40] md:hidden"
          onClick={closeMenu}
        ></div>
      )}

      {/* Cart Modal */}
      <CartModal isOpen={isCartOpen} onClose={closeCart} />
    </>
  );
};

export default Navbar;