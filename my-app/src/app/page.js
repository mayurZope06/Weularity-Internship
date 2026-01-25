"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import { products } from "./product/data/productData";
import CartModal from "../components/CartModal";

export default function Page() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsCartOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="bg-[#F1EBE7] min-h-screen">
      {/* Navbar */}
      <nav className="h-20 bg-[#f6efe9] flex items-center justify-between px-16">
        <div className="text-black text-3xl font-serif">CARESKIN</div>

        <div className="flex items-center gap-4">
          <button className="w-10 h-10 rounded-full bg-[#6b4f3a] flex items-center justify-center text-white">
            <Search size={18} />
          </button>

          <motion.button
            onClick={openCart}
            className="relative w-10 h-10 rounded-full bg-[#6b4f3a] flex items-center justify-center text-white"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ShoppingBag size={18} />
            <span className="absolute -top-1 -right-1 w-4 h-4 text-[10px] bg-white text-[#6b4f3a] rounded-full flex items-center justify-center font-semibold">
              0
            </span>
          </motion.button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative w-full h-[420px]">
        <img
          src="https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=2070&auto=format&fit=crop"
          alt="Skincare hero"
          className="w-full h-full object-cover"
        />
      </section>

      {/* Products Section */}
      <section className="px-16 py-20 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.slug}
              className="group relative bg-white rounded-2xl p-8 pb-24 text-center overflow-hidden"
            >
              <img
                src={product.image}
                alt={product.title}
                className="mx-auto h-48 object-contain"
              />

              <div className="mt-6 text-[#6b4f3a]">
                <p className="text-sm">
                  $ {product.price}.00 USD
                  <span className="line-through ml-2 opacity-60">
                    $ {product.oldPrice}.00 USD
                  </span>
                </p>
                <h3 className="mt-3 text-lg leading-snug">{product.title}</h3>
              </div>

              {/* Hover Button */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <Link href={`/product/${product.slug}`}>
                  <button className="bg-[#f6efe9] text-[#6b4f3a] px-10 py-3 rounded-md font-serif hover:bg-[#695240] hover:text-[#f6efe9]">
                    Shop now
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#c2a283] text-white">
        <div className="px-16 py-10">
          <p className="text-sm tracking-wide">
            Designed by <span className="underline">Weularity</span>
          </p>
        </div>
      </footer>

      {/* Cart Modal */}
      <CartModal isOpen={isCartOpen} onClose={closeCart} />
    </div>
  );
}
