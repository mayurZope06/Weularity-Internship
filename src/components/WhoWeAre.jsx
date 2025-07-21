import React from 'react';
import { ArrowRight } from 'lucide-react';

const WhoWeAre = () => {
  return (
    <section className="bg-black text-white min-h-screen relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="grid grid-cols-12 gap-px h-full">
            {Array.from({ length: 144 }).map((_, i) => (
              <div key={i} className="border-r border-gray-800 last:border-r-0" />
            ))}
          </div>
          <div className="absolute inset-0">
            {Array.from({ length: 20 }).map((_, i) => (
              <div 
                key={i} 
                className="border-t border-gray-800 w-full absolute" 
                style={{ top: `${(i * 100) / 19}%` }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        {/* Top-left label */}
        <div className="absolute top-32 left-0">
          <h1 className="text-3xl font-light tracking-wide text-gray-300">
            Who we are -
          </h1>
        </div>

        {/* Main content aligned to the right */}
        <div className="flex justify-end items-center min-h-screen">
          <div className="max-w-3xl space-y-8 text-left">
            <h1 className="text-4xl md:text-5xl lg:text-5xl font-light leading-tight tracking-tight">
              TRANSFORMING YOUR DIGITAL BRAND WITH AN IMPACTFUL DESIGN BRANDING TO DRIVE SUCCESS.
            </h1>
            <p className="text-lg md:text-xl text-gray-400 font-light">
              We specialize in transforming your digital brand through impactful design and 
              strategic branding. Our creative approach ensures your brand stands out, connects, and converts.
            </p>
            <div className="flex justify-start">
              <button className="group inline-flex items-center space-x-3 border border-white/30 hover:border-white/60 px-6 py-3 rounded-full transition-all duration-300 hover:bg-white/5">
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                <span className="text-lg font-medium tracking-wide">About Us</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative lines */}
      <div className="absolute top-1/4 left-0 w-px h-32 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
      <div className="absolute bottom-1/4 right-0 w-px h-32 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
      <div className="absolute top-8 right-8 w-16 h-16 border-t border-r border-white/10" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-b border-l border-white/10" />
    </section>
  );
};

export default WhoWeAre;



