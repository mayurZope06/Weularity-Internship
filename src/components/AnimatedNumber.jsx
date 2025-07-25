"use client";

import React, { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";

// Single digit animation component
const GsapDigit = ({ number, className, direction = "up" }) => {
  const digitContainerRef = useRef(null);
  const singleDigitRef = useRef(null);
  const [digitHeight, setDigitHeight] = useState(0);

  const isDownward = direction === "down";
  const digitOrder = isDownward
    ? [...Array(10).keys()].reverse()
    : [...Array(10).keys()];

  useEffect(() => {
    if (singleDigitRef.current) {
      setDigitHeight(singleDigitRef.current.offsetHeight);
    }
  }, [className]);

  useEffect(() => {
    if (digitContainerRef.current && digitHeight > 0) {
      const targetIndex = isDownward ? 9 - number : number;

      gsap.to(digitContainerRef.current, {
        y: -targetIndex * digitHeight,
        duration: 2.5,
        ease: "power3.inOut",
      });
    }
  }, [number, digitHeight, isDownward]);

  return (
    <div
      style={{ height: digitHeight > 0 ? `${digitHeight}px` : "auto" }}
      className="overflow-hidden"
    >
      <div ref={digitContainerRef} className="flex flex-col">
        {digitOrder.map((i, index) => (
          <span
            key={i}
            ref={index === 0 ? singleDigitRef : null}
            className={`flex items-center justify-center ${className}`}
          >
            {i}
          </span>
        ))}
      </div>
    </div>
  );
};

// Full animated number component
const AnimatedNumber = ({ value = 0, className = "" }) => {
  const stringValue = String(value).padStart(2, "0");
  const digits = stringValue.split("").map(Number);

  return (
    <div className="flex items-baseline gap-1">
      {digits.map((digit, index) => (
        <GsapDigit
          key={index}
          number={digit}
          className={className}
          direction={index === 0 ? "up" : "down"}
        />
      ))}
    </div>
  );
};

export default AnimatedNumber;
