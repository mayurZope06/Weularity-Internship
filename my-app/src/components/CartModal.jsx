"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Link from "next/link";

const CartModal = ({ isOpen, onClose }) => {
  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const sidebarVariants = {
    hidden: {
      x: "100%",
      opacity: 0,
    },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
    exit: {
      x: "100%",
      opacity: 0,
      transition: {
        duration: 0.25,
        ease: "easeIn",
      },
    },
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.1,
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  const cartIllustrationVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        delay: 0.2,
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            className="fixed inset-0 bg-black/50 z-[100]"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
          />

          {/* Sidebar */}
          <motion.div
            className="fixed top-0 right-0 h-full w-full sm:w-[400px] md:w-[450px] bg-white z-[101] shadow-2xl flex flex-col"
            variants={sidebarVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h2 className="text-2xl font-serif text-[#3b2a1a]">Your Cart</h2>
              <motion.button
                onClick={onClose}
                className="text-[#3b2a1a] hover:text-[#6b4f3a] transition-colors"
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <X size={24} />
              </motion.button>
            </div>

            {/* Cart Content */}
            <div className="flex-1 overflow-y-auto">
              <motion.div
                className="flex flex-col items-center py-8 px-6"
                variants={contentVariants}
                initial="hidden"
                animate="visible"
              >
                {/* Empty Cart Illustration */}
                <motion.div
                  className="mb-8 w-full flex justify-center"
                  variants={cartIllustrationVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <svg
                    width="200"
                    height="180"
                    viewBox="0 0 200 180"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full max-w-[200px] h-auto"
                  >
                    {/* Cart body */}
                    <rect
                      x="30"
                      y="60"
                      width="140"
                      height="100"
                      rx="4"
                      stroke="#6b4f3a"
                      strokeWidth="2"
                      fill="none"
                    />
                    {/* Cart interior lines */}
                    <line
                      x1="50"
                      y1="80"
                      x2="150"
                      y2="80"
                      stroke="#6b4f3a"
                      strokeWidth="1.5"
                    />
                    <line
                      x1="50"
                      y1="100"
                      x2="150"
                      y2="100"
                      stroke="#6b4f3a"
                      strokeWidth="1.5"
                    />
                    <line
                      x1="50"
                      y1="120"
                      x2="150"
                      y2="120"
                      stroke="#6b4f3a"
                      strokeWidth="1.5"
                    />
                    {/* Item in cart */}
                    <rect
                      x="70"
                      y="85"
                      width="40"
                      height="25"
                      fill="#f4ede7"
                      stroke="#6b4f3a"
                      strokeWidth="1"
                      rx="2"
                    />
                    {/* Cart handle */}
                    <path
                      d="M 30 60 Q 20 50 20 40 Q 20 30 30 30 L 50 30"
                      stroke="#6b4f3a"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                    />
                    {/* Abstract items above cart */}
                    <rect
                      x="120"
                      y="40"
                      width="25"
                      height="20"
                      fill="#c2a283"
                      rx="2"
                      opacity="0.7"
                    />
                    <rect
                      x="150"
                      y="35"
                      width="20"
                      height="15"
                      fill="#8b6f4f"
                      rx="2"
                      opacity="0.6"
                    />
                    <rect
                      x="135"
                      y="25"
                      width="18"
                      height="12"
                      fill="#f4ede7"
                      stroke="#6b4f3a"
                      strokeWidth="1"
                      rx="2"
                    />
                    {/* Cart wheels */}
                    <circle
                      cx="50"
                      cy="160"
                      r="8"
                      fill="#6b4f3a"
                    />
                    <circle
                      cx="50"
                      cy="160"
                      r="12"
                      fill="#f4ede7"
                      opacity="0.5"
                    />
                    <circle
                      cx="150"
                      cy="160"
                      r="8"
                      fill="#6b4f3a"
                    />
                    <circle
                      cx="150"
                      cy="160"
                      r="12"
                      fill="#f4ede7"
                      opacity="0.5"
                    />
                  </svg>
                </motion.div>

                {/* Empty Cart Message */}
                <motion.h3
                  className="text-xl font-serif text-[#6b4f3a] mb-3 text-center"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.4 }}
                >
                  Your cart is empty
                </motion.h3>

                <motion.p
                  className="text-sm text-[#7a5a44] mb-8 text-center px-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                >
                  Your cart is waiting. Time to start shopping!
                </motion.p>

                {/* Start Shopping Button */}
                <motion.div
                  className="w-full flex justify-center px-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.4 }}
                >
                  <Link href="/product" className="w-full max-w-[280px]">
                    <motion.button
                      onClick={onClose}
                      className="w-full bg-[#6b4f3a] text-white px-8 py-3 rounded-lg font-serif font-semibold text-base"
                      whileHover={{ scale: 1.05, backgroundColor: "#8b6f4f" }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      Start shopping
                    </motion.button>
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartModal;
