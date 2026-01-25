"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Store, Product } from "../../../types";
import { useCart } from "../../../components/Cart/CartContext";

/* ================= HELPERS ================= */

function formatUsd(value: number | string) {
  const n = Number(value);
  if (Number.isNaN(n)) return String(value);
  return `$ ${n.toFixed(2)} USD`;
}

function kindDisplay(kind?: string) {
  if (!kind) return "";
  return kind.charAt(0).toUpperCase() + kind.slice(1).toLowerCase();
}

/* ================= COMPONENT ================= */

export default function KetoProduct({
  store,
  product,
}: {
  store: Store;
  product: Product;
}) {
  const { addToCart } = useCart();
  const [qty, setQty] = useState<number>(1);

  if (!product) {
    return (
      <main
        className="min-h-screen text-white flex items-center justify-center px-6"
        style={{ background: "radial-gradient(circle at top, #4a4a48, #2f2e2c)" }}
      >
        <div className="text-center max-w-md">
          <h1 className="text-3xl font-extrabold tracking-widest uppercase">
            Product not found
          </h1>
          <p className="mt-3 text-white/70">
            The product you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link
            href={`/store/${store.username}`}
            className="inline-block mt-8 bg-white text-black px-6 py-3 font-bold tracking-[0.2em] uppercase"
          >
            Back home
          </Link>
        </div>
      </main>
    );
  }

  const title = String(product.title || "").toUpperCase();
  const isKetoTitle = title.startsWith("KETO ");
  const titleLine1 = isKetoTitle ? "KETO" : title.split(" ")[0] || title;
  const titleLine2 = isKetoTitle ? title.replace(/^KETO\s+/, "") : title;

  return (
    <main
      className="min-h-screen text-white"
      style={{ background: "radial-gradient(circle at top, #4a4a48, #2f2e2c)" }}
    >
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full h-[80px] px-6 md:px-16 flex items-center justify-between bg-transparent z-50">
        <Link
          href={`/store/${store.username}`}
          className="text-2xl font-bold tracking-widest text-white"
        >
          {store.name}
        </Link>

        <div className="flex items-center gap-6">
          <span className="text-sm tracking-wider text-white">CART</span>
          <div className="flex flex-col gap-[6px] cursor-pointer">
            <span className="w-6 h-[2px] bg-white"></span>
            <span className="w-6 h-[2px] bg-white"></span>
          </div>
        </div>
      </nav>

      {/* CONTENT */}
      <section className="px-6 md:px-16 pt-[110px] pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16 items-center">
          {/* LEFT: IMAGE */}
          <div className="w-full max-w-[720px] mx-auto lg:mx-0">
            <div className="relative bg-[#2b2a28]/70 rounded-lg overflow-hidden p-8 sm:p-10 md:p-12">
              <div className="relative aspect-square w-full">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 46vw"
                  className="object-contain"
                />
              </div>

              <div className="absolute left-8 sm:left-10 bottom-8 sm:bottom-10">
                <div className="text-2xl sm:text-3xl font-extrabold tracking-widest">
                  KETO
                </div>
                <div className="text-2xl sm:text-3xl font-serif italic text-white/70 -mt-1">
                  {kindDisplay(product.kind)}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: DETAILS */}
          <div className="w-full max-w-[760px] mx-auto lg:mx-0">
            <div className="uppercase font-extrabold leading-[0.92] tracking-tight">
              <div className="text-[44px] sm:text-[56px] md:text-[72px]">
                {titleLine1}
              </div>
              <div className="text-[52px] sm:text-[64px] md:text-[84px]">
                {titleLine2}
              </div>
            </div>

            <div className="mt-10 text-xl font-extrabold tracking-wider uppercase">
              {product.kind}
            </div>

            <div className="mt-4 flex items-center gap-5">
              {product.oldPrice && (
                <div className="text-2xl sm:text-3xl font-semibold line-through text-white/70">
                  {formatUsd(product.oldPrice)}
                </div>
              )}

              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-white/80 flex items-center justify-center font-extrabold text-lg">
                %
              </div>
            </div>

            <div className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-wide">
              {formatUsd(product.price)}
            </div>

            {product.description && (
              <p className="mt-6 text-white/75 max-w-[560px] leading-relaxed">
                {product.description}
              </p>
            )}

            <div className="mt-12">
              <div className="text-sm font-extrabold tracking-[0.25em] uppercase">
                Quantity
              </div>

              <div className="mt-3 flex items-center gap-10">
                <input
                  type="number"
                  min={1}
                  value={qty}
                  onChange={(e) =>
                    setQty(Math.max(1, Number(e.target.value)))
                  }
                  className="w-[180px] h-[54px] bg-transparent border border-white/45 text-white px-5 text-lg outline-none"
                />

                <div className="w-[14px] h-[14px] border-2 border-white rounded-full opacity-80" />
              </div>

              <button
                type="button"
                onClick={() => addToCart(product, qty)}
                className="mt-8 w-full sm:w-[360px] h-[54px] bg-white text-black font-extrabold tracking-[0.18em] uppercase hover:opacity-90 transition-opacity"
              >
                Add to cart
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
