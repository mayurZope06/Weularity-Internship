"use client";

import React, { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";

// Single digit animation component
const GsapDigit = ({
  number,
  className,
  direction = "up",
  shouldAnimate = false,
  isVisible = false,
}) => {
  const digitContainerRef = useRef(null);
  const singleDigitRef = useRef(null);
  const [digitHeight, setDigitHeight] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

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
    if (
      digitContainerRef.current &&
      digitHeight > 0 &&
      shouldAnimate &&
      isVisible &&
      !hasAnimated
    ) {
      const targetIndex = isDownward ? 9 - number : number;

      // Set initial position to show 0 (or 9 for downward)
      const initialIndex = isDownward ? 0 : 0;
      gsap.set(digitContainerRef.current, {
        y: -initialIndex * digitHeight,
      });

      // Animate to target number
      gsap.to(digitContainerRef.current, {
        y: -targetIndex * digitHeight,
        duration: 2.5,
        ease: "power3.inOut",
        delay: Math.random() * 0.3, // Small random delay for staggered effect
      });

      setHasAnimated(true);
    }
  }, [number, digitHeight, isDownward, shouldAnimate, isVisible, hasAnimated]);

  // Set initial position without animation when component mounts
  useEffect(() => {
    if (digitContainerRef.current && digitHeight > 0 && !shouldAnimate) {
      const targetIndex = isDownward ? 9 - number : number;
      gsap.set(digitContainerRef.current, {
        y: -targetIndex * digitHeight,
      });
    }
  }, [digitHeight, number, isDownward, shouldAnimate]);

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
            style={{
              opacity: digitHeight > 0 ? 1 : 0, // Hide until height is measured
            }}
          >
            {i}
          </span>
        ))}
      </div>
    </div>
  );
};

// Custom hook for intersection observer
const useInView = (options = {}) => {
  const [isInView, setIsInView] = useState(false);
  const [hasBeenInView, setHasBeenInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (!hasBeenInView) {
            setHasBeenInView(true);
          }
        } else {
          setIsInView(false);
        }
      },
      {
        threshold: 0.3, // Trigger when 30% of element is visible
        rootMargin: "-50px 0px", // Trigger slightly before element is fully visible
        ...options,
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [hasBeenInView]);

  return [ref, isInView, hasBeenInView];
};

// Full animated number component
const AnimatedNumber = ({
  value = 0,
  className = "",
  animateOnView = true,
  threshold = 0.3,
  rootMargin = "-50px 0px",
}) => {
  const [containerRef, isInView, hasBeenInView] = useInView({
    threshold,
    rootMargin,
  });

  const stringValue = String(value).padStart(2, "0");
  const digits = stringValue.split("").map(Number);

  const shouldAnimate = animateOnView ? hasBeenInView : true;

  return (
    <div ref={containerRef} className="flex items-baseline gap-1">
      {digits.map((digit, index) => (
        <GsapDigit
          key={index}
          number={digit}
          className={className}
          direction={index === 0 ? "up" : "down"}
          shouldAnimate={shouldAnimate}
          isVisible={isInView}
        />
      ))}
    </div>
  );
};

export default AnimatedNumber;
