"use client";

import { cn } from "../../../lib/utils";
import { LucideIcon } from "lucide-react";
import Link from "next/link";
import * as React from "react";

interface FlipCardProps extends React.HTMLAttributes<HTMLDivElement> {
  icon: LucideIcon; // Lucide React icon component
  title: string;
  description: string;
  subtitle?: string; // Optional heading inside back
  rotate?: "x" | "y";
  slug: string;
}

export default function FlipCard({
  icon: Icon,
  title,
  description,
  subtitle,
  rotate = "y",
  slug,
  className,
  ...props
}: FlipCardProps) {
  const rotationClass = {
    x: [
      "group-hover:[transform:rotateX(180deg)]",
      "[transform:rotateX(180deg)]",
    ],
    y: [
      "group-hover:[transform:rotateY(180deg)]",
      "[transform:rotateY(180deg)]",
    ],
  };

  const self = rotationClass[rotate];

  return (
    <div
      className={cn("group w-full max-w-lg [perspective:1000px]", className)}
      {...props}
    >
      <div
        className={cn(
          "relative md:h-[550px] h-[420px]  w-full rounded-xl transition-all duration-700 [transform-style:preserve-3d]",
          self[0]
        )}
      >
        {/* Front */}
        <div className="absolute h-full w-full rounded-sm bg-[#151517] p-12 [backface-visibility:hidden] flex flex-col">
          {/* Icon at top */}
          <div className="w-12 h-12 rounded-lg  flex items-center justify-center mb-auto">
            <Icon size={44} className="text-white" />
          </div>

          {/* Content at bottom */}
          <div className="text-white">
            <h2 className="text-4xl font-bold tracking-tight text-white mb-4 leading-tight">
              {title}
            </h2>

            <p className="text-[#A1A1A2] text-lg leading-relaxed font-light mb-6">
              {description}
            </p>

            <Link
              href={`/services/${slug}`}
              className="flex items-center gap-2 text-sm font-medium text-white hover:text-gray-300 transition-colors group/link"
            >
              <span className="text-xl group-hover/link:translate-x-1 transition-transform">
                →
              </span>
              Learn More
            </Link>
          </div>
        </div>

        {/* Back */}
        <div
          className={cn(
            "absolute h-full w-full rounded-sm bg-[#1F1F1F] p-8 text-white [backface-visibility:hidden] flex flex-col",
            self[1]
          )}
        >
          {/* Icon at top */}
          <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-auto">
            <Icon size={24} className="text-white" />
          </div>

          {/* Content at bottom */}
          <div>
            {subtitle && (
              <h3 className="text-xl font-bold mb-4 text-white">{subtitle}</h3>
            )}
            <p className="text-gray-300 text-sm leading-relaxed font-light mb-6">
              {description}
            </p>

            <Link
              href={`/services/${slug}`}
              className="flex items-center gap-2 text-sm font-medium text-white hover:text-gray-300 transition-colors group/link"
            >
              <span className="text-xl group-hover/link:translate-x-1 transition-transform">
                →
              </span>
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
