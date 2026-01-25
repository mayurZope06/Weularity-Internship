"use client";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen text-white">
      {/* TOP SECTION (Hero + Products Gradient) */}
      <div
        style={{
          background: "radial-gradient(circle at top, #4a4a48, #2f2e2c)",
        }}
      >
        {/* NAVBAR */}
        <nav className="fixed top-0 left-0 w-full h-[80px] px-6 md:px-16 flex items-center justify-between bg-transparent z-50">
          <div className="flex items-center gap-5">
            <h1 className="text-2xl font-bold tracking-widest text-white">
              KETO
            </h1>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-sm tracking-wider text-white">CART 0</span>
            <div className="flex flex-col gap-[6px] cursor-pointer">
              <span className="w-6 h-[2px] bg-white"></span>
              <span className="w-6 h-[2px] bg-white"></span>
            </div>
          </div>
        </nav>

        {/* HERO */}
        <section className="w-full py-12 md:py-20 pt-[100px] min-h-[60vh]">
          <div className="relative w-full h-full flex justify-center items-center">
            <Image
              src="/hero.png"
              alt="Hero"
              width={1920}
              height={1080}
              className="w-full h-auto object-contain"
              priority
            />
          </div>
        </section>

        {/* TITLE */}
        <section className="w-full flex justify-center items-center pb-16">
          {" "}
          <h2 className="text-[32px] sm:text-[48px] md:text-[64px] font-bold tracking-[0.4em] text-transparent stroke-text">
            {" "}
            BOX&nbsp;FRUIT&nbsp;MIX&nbsp;SNACK{" "}
          </h2>{" "}
        </section>

        {/* PRODUCTS */}
        <section className="px-6 md:px-20 pb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <Product
              slug="keto-strawberries"
              img="/p1.png"
              title="KETO STRAWBERRIES"
              type="Keto Fruit"
              price="$25.00 USD"
            />
            <Product
              slug="keto-salad"
              img="/p2.png"
              title="KETO SALAD"
              type="Keto Mix"
              price="$25.00 USD"
            />
            <Product
              slug="keto-snack-blueberries"
              img="/p3.png"
              title="KETO SNACK BLUEBERRIES"
              type="Keto Snack"
              price="$20.00 USD"
            />
            <Product
              slug="keto-snack-citrus-fruits"
              img="/p4.png"
              title="KETO SNACK CITRUS FRUITS"
              type="Keto Snack"
              price="$35.00 USD"
            />
            <Product
              slug="keto-cherries"
              img="/p5.png"
              title="KETO CHERRIES"
              type="Keto Fruit"
              price="$25.00 USD"
            />
            <Product
              slug="keto-egg-mix"
              img="/p6.png"
              title="KETO EGG MIX"
              type="Keto Mix"
              price="$30.00 USD"
            />
            <Product
              slug="keto-box"
              img="/p7.png"
              title="KETO BOX"
              type="Keto Box"
              price="$35.00 USD"
            />
            <Product
              slug="keto-tropical-mix"
              img="/p8.png"
              title="KETO TROPICAL MIX"
              type="Keto Fruit"
              price="$20.00 USD"
            />
            <Product
              slug="keto-snack-strawberries"
              img="/p9.png"
              title="KETO SNACK STRAWBERRIES"
              type="Keto Snack"
              price="$37.00 USD"
            />
          </div>
        </section>
      </div>

      {/* FOOTER (Bottom Gradient, NO LINE) */}
      <footer
        className="w-full py-10 text-center text-sm text-gray-300"
        style={{ background: "#363636" }}
      >
        Created by <span className="text-white font-semibold">Weularity</span>
      </footer>

      {/* Stroke text */}
      <style jsx global>{`
        .stroke-text {
          -webkit-text-stroke: 1px white;
          color: transparent;
        }
      `}</style>
    </main>
  );
}

/* Product Card */
function Product({ slug, img, title, type, price }) {
  return (
    <div>
      <Link href={`/product/${slug}`} className="block">
        <div className="bg-[#2b2a28] p-10 rounded-lg flex justify-center">
          <Image
            src={img}
            alt={title}
            width={250}
            height={250}
            className="object-contain"
          />
        </div>
      </Link>
      <div className="mt-6 flex justify-between items-start">
        <div>
          <h3 className="font-bold text-xl text-white">{title}</h3>
          <p className="text-gray-400 mt-1">{type}</p>
        </div>
        <span className="text-white">{price}</span>
      </div>
    </div>
  );
}
