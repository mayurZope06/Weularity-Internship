// components/Dropdown.jsx
"use client";

import {
  X,
  ArrowLeft,
  Menu,
  Instagram,
  MessageCircle,
  Twitter,
  Linkedin,
} from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { gsap } from "gsap";

export default function Dropdown({ isOpen, onClose }) {
  const dropdownRef = useRef(null);
  const overlayRef = useRef(null);
  const menuItemsRef = useRef([]);
  const headerRef = useRef(null);
  const [hoveredItem, setHoveredItem] = useState(null);

  // Close on escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // GSAP Animations
  useEffect(() => {
    if (isOpen) {
      // Show dropdown
      gsap.set(dropdownRef.current, {
        y: -100,
        opacity: 0,
        rotationX: -90,
      });

      gsap.set(overlayRef.current, {
        opacity: 0,
      });

      gsap.set(menuItemsRef.current, {
        y: -30,
        opacity: 0,
        scale: 0.8,
      });

      gsap.set(headerRef.current, {
        y: -20,
        opacity: 0,
      });

      // Animate in
      const tl = gsap.timeline();

      tl.to(overlayRef.current, {
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
      })
        .to(
          dropdownRef.current,
          {
            y: 0,
            opacity: 1,
            rotationX: 0,
            duration: 0.6,
            ease: "back.out(1.7)",
          },
          "-=0.1"
        )
        .to(
          headerRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            ease: "power2.out",
          },
          "-=0.3"
        )
        .to(
          menuItemsRef.current,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: "back.out(1.7)",
          },
          "-=0.2"
        );
    } else if (dropdownRef.current) {
      // Hide dropdown
      const tl = gsap.timeline({
        onComplete: () => {
          // Reset positions for next open
          gsap.set(
            [
              dropdownRef.current,
              overlayRef.current,
              menuItemsRef.current,
              headerRef.current,
            ],
            {
              clearProps: "all",
            }
          );
        },
      });

      tl.to(menuItemsRef.current, {
        y: -20,
        opacity: 0,
        scale: 0.9,
        duration: 0.3,
        stagger: 0.05,
        ease: "power2.in",
      })
        .to(
          headerRef.current,
          {
            y: -10,
            opacity: 0,
            duration: 0.2,
            ease: "power2.in",
          },
          "-=0.2"
        )
        .to(
          dropdownRef.current,
          {
            y: -50,
            opacity: 0,
            rotationX: -45,
            duration: 0.4,
            ease: "power2.in",
          },
          "-=0.1"
        )
        .to(
          overlayRef.current,
          {
            opacity: 0,
            duration: 0.3,
            ease: "power2.in",
          },
          "-=0.3"
        );
    }
  }, [isOpen]);

  const menuItems = [
    "HOME -",
    "ABOUT US -",
    "WORKS -",
    "SERVICE -",
    "BLOGS -",
    "CONTACT US -",
  ];

  const imageMap = {
    "HOME -": "/images/home.avif",
    "ABOUT US -": "/images/aboutus.avif",
    "WORKS -": "/images/work.avif",
    "SERVICE -": "/images/services.avif",
    "BLOGS -": "/images/blogs.avif",
    "CONTACT US -": "/images/contact.avif",
  };

  const handleMenuItemHover = (index, isHovering) => {
    const item = menuItemsRef.current[index];
    const itemKey = menuItems[index];
    if (item) {
      const originalText = item.querySelector(".original-text");
      const hoverText = item.querySelector(".hover-text");

      if (isHovering) {
        setHoveredItem(itemKey); // <-- Set hovered item

        gsap.to(originalText, {
          y: -20,
          opacity: 0,
          duration: 0.4,
          ease: "power2.out",
        });

        gsap.fromTo(
          hoverText,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: "power2.out", delay: 0.05 }
        );
      } else {
        setHoveredItem(null); // <-- Clear hovered item

        gsap.to(hoverText, {
          y: 20,
          opacity: 0,
          duration: 0.4,
          ease: "power2.inOut",
        });

        gsap.to(originalText, {
          y: 0,
          opacity: 1,
          duration: 0.4,
          ease: "power2.inOut",
          delay: 0.05,
        });
      }
    }
  };

  const handleButtonHover = (ref, isHovering) => {
    gsap.to(ref.current, {
      scale: isHovering ? 1.1 : 1,
      rotation: isHovering && ref === headerRef ? 180 : 0,
      duration: 0.3,
      ease: "back.out(1.7)",
    });
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
        onClick={onClose}
      />

      {/* Dropdown */}
      <div
        ref={dropdownRef}
        className="fixed top-0 left-0 w-full min-h-screen z-50 bg-[#151517] text-white 
             flex flex-col justify-between px-6 py-8 md:px-16 "
        style={{ transformOrigin: "top center", overflowY: "auto" }}
      >
        <div className="relative p-6 md:p-8">
          {/* Header with Back and Close Icons */}
          <div
            ref={headerRef}
            className="flex items-center justify-between mb-8"
          >
            <button
              className="text-sm flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-300"
              onClick={onClose}
              onMouseEnter={() =>
                handleButtonHover(
                  { current: headerRef.current?.querySelector(".back-btn") },
                  true
                )
              }
              onMouseLeave={() =>
                handleButtonHover(
                  { current: headerRef.current?.querySelector(".back-btn") },
                  false
                )
              }
            >
              <ArrowLeft size={16} className="back-btn" />
              <span className="hidden sm:inline">BACK</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-colors duration-300 p-1"
                onMouseEnter={() =>
                  handleButtonHover(
                    { current: headerRef.current?.querySelector(".close-btn") },
                    true
                  )
                }
                onMouseLeave={() =>
                  handleButtonHover(
                    { current: headerRef.current?.querySelector(".close-btn") },
                    false
                  )
                }
              >
                <X size={20} className="close-btn" />
              </button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-6">
            {/* LEFT: Menu Items */}
            <nav className="w-full md:w-1/2">
              <ul className="space-y-2 md:space-y-4">
                {menuItems.map((item, index) => (
                  <li
                    key={item}
                    ref={(el) => (menuItemsRef.current[index] = el)}
                    className="cursor-pointer text-xl md:text-2xl font-light transition-colors duration-300 py-3 px-4 rounded-lg"
                    onMouseEnter={() => handleMenuItemHover(index, true)}
                    onMouseLeave={() => handleMenuItemHover(index, false)}
                  >
                    <div className="relative h-[32px] overflow-hidden flex items-center">
                      <span className="original-text absolute left-0 top-1/2 -translate-y-1/2 text-gray-300 font-medium whitespace-nowrap">
                        {item}
                      </span>
                      <span className="hover-text absolute left-0 top-1/2 -translate-y-1/2 text-white font-medium whitespace-nowrap opacity-0">
                        {item}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </nav>

            {/* RIGHT: Image Display */}
            <div className="w-full md:w-1/2 hidden md:flex items-center justify-center">
              {hoveredItem && (
                <img
                  src={imageMap[hoveredItem]}
                  alt={hoveredItem}
                  className="w-full max-w-md max-h-64 rounded-xl object-cover transition-all duration-500"
                />
              )}
            </div>
          </div>

          {/* Bottom decoration */}
          <div className="mt-8 pt-6 border-t border-gray-700/30">
            {/* Social Media Icons */}
            <div className="flex items-center justify-center space-x-6 mb-4">
              <button
                className="text-gray-400 hover:text-pink-400 transition-colors duration-300 p-2 hover:bg-white/5 rounded-lg"
                onMouseEnter={(e) =>
                  gsap.to(e.target, { scale: 1.2, rotation: 5, duration: 0.3 })
                }
                onMouseLeave={(e) =>
                  gsap.to(e.target, { scale: 1, rotation: 0, duration: 0.3 })
                }
              >
                <Instagram size={20} />
              </button>
              <button
                className="text-gray-400 hover:text-purple-400 transition-colors duration-300 p-2 hover:bg-white/5 rounded-lg"
                onMouseEnter={(e) =>
                  gsap.to(e.target, { scale: 1.2, rotation: -5, duration: 0.3 })
                }
                onMouseLeave={(e) =>
                  gsap.to(e.target, { scale: 1, rotation: 0, duration: 0.3 })
                }
              >
                <MessageCircle size={20} />
              </button>
              <button
                className="text-gray-400 hover:text-blue-400 transition-colors duration-300 p-2 hover:bg-white/5 rounded-lg"
                onMouseEnter={(e) =>
                  gsap.to(e.target, { scale: 1.2, rotation: 5, duration: 0.3 })
                }
                onMouseLeave={(e) =>
                  gsap.to(e.target, { scale: 1, rotation: 0, duration: 0.3 })
                }
              >
                <Twitter size={20} />
              </button>
              <button
                className="text-gray-400 hover:text-blue-600 transition-colors duration-300 p-2 hover:bg-white/5 rounded-lg"
                onMouseEnter={(e) =>
                  gsap.to(e.target, { scale: 1.2, rotation: -5, duration: 0.3 })
                }
                onMouseLeave={(e) =>
                  gsap.to(e.target, { scale: 1, rotation: 0, duration: 0.3 })
                }
              >
                <Linkedin size={20} />
              </button>
            </div>

            <div className="flex items-center justify-center space-x-4 text-gray-500 text-xs">
              <span>Stay Connected</span>
              <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
              <span>2025</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
