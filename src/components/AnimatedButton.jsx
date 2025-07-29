"use client";

import { useEffect, useRef } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import gsap from "gsap";

export default function AnimatedButton({
  label = "GET IN TOUCH",
  href = "/contact",
  iconBg = "#707070",
  textColor = "white",
  textBg = "black",
}) {
  const wrapperRef = useRef(null);
  const topTextRef = useRef(null);
  const bottomTextRef = useRef(null);
  const boxRef = useRef(null);
  const tlRef = useRef(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const topText = topTextRef.current;
    const bottomText = bottomTextRef.current;
    const box = boxRef.current;

    const onEnter = () => {
      tlRef.current?.kill();
      const tl = gsap.timeline();
      tl.to(
        topText,
        { y: -12, opacity: 0, duration: 0.4, ease: "power2.out" },
        0
      );
      tl.fromTo(
        bottomText,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
        0
      );
      tl.to(
        box,
        { rotate: 180, scale: 0.8, duration: 0.4, ease: "power2.out" },
        0
      );
      tlRef.current = tl;
    };

    const onLeave = () => {
      tlRef.current?.kill();
      const tl = gsap.timeline();
      tl.to(
        bottomText,
        { y: 12, opacity: 0, duration: 0.4, ease: "power2.inOut" },
        0
      );
      tl.fromTo(
        topText,
        { y: -12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: "power2.inOut" },
        0
      );
      tl.to(
        box,
        { rotate: 0, scale: 1, duration: 0.4, ease: "power2.inOut" },
        0
      );
      tlRef.current = tl;
    };

    wrapper.addEventListener("mouseenter", onEnter);
    wrapper.addEventListener("mouseleave", onLeave);

    return () => {
      wrapper.removeEventListener("mouseenter", onEnter);
      wrapper.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="flex items-center cursor-pointer  rounded-full overflow-hidden"
    >
      {/* Icon Box */}
      <div
        ref={boxRef}
        className="w-12 h-12 flex items-center justify-center border-t border-b border-l border-white rounded-l-full"
        style={{ backgroundColor: iconBg }}
      >
        <FiArrowUpRight className="text-white text-xl" />
      </div>

      {/* Text */}
      <a
        href={href}
        className="h-12 w-[140px] flex items-center border-t border-b border-r border-white text-sm font-light overflow-hidden relative px-6 rounded-r-full"
        style={{
          backgroundColor: textBg,
          color: textColor,
          fontFamily: "Instrument Sans",
          fontSize: "clamp(14px, 1px, 1px)",
        }}
      >
        <span ref={topTextRef} className="absolute">
          {label}
        </span>
        <span ref={bottomTextRef} className="absolute opacity-0">
          {label}
        </span>
      </a>
    </div>
  );
}
