// src/app/work/page.js
"use client";

import { useState, useEffect } from "react";
import ImageCard from "@/components/ImageCard";
import { projects } from "./data/projectData";

export default function WorkPage() {
  const [visibleCount, setVisibleCount] = useState(6);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [windowWidth, setWindowWidth] = useState(0);

  const [totalProjects, setTotalProjects] = useState(0);

  useEffect(() => {
    setTotalProjects(projects.filter((project) => project.featured).length);
  }, []);

  useEffect(() => {
    setWindowWidth(window.innerWidth);

    function handleResize() {
      setWindowWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Decide size based on width breakpoint (e.g., 768px)
  const cardSize = windowWidth < 768 ? "xlarge" : "large";

  // Get unique categories
  const categories = [
    "All",
    ...new Set(projects.map((project) => project.category)),
  ];

  // Transform projects
  const transformedProjects = projects.map((project) => ({
    id: project.id,
    title: project.title,
    img:
      project.images?.hero ||
      project.image ||
      `images/projects/${project.id}/hero.jpg`,
    categories: project.services || [project.category],
  }));

  useEffect(() => {
    let result = [];

    if (selectedCategory === "All") {
      result = transformedProjects;
    } else {
      result = transformedProjects.filter(
        (project) =>
          project.categories.includes(selectedCategory) ||
          projects.find((p) => p.id === project.id)?.category ===
            selectedCategory,
      );
    }

    setFilteredProjects(result);
    setVisibleCount(6); 
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Simple Header Section */}
      <div className="container mx-auto px-6 pt-20 pb-16">
        <div className="max-w-6xl mx-auto">
          {/* Clean Hero Text */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3 mb-8">
              <span className="text-sm font-medium">Our Work</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-light tracking-tight mb-8">
              <span className="block">Work That</span>
              <span className="block bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                Speaks
              </span>
            </h1>

            <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-12">
              Crafting digital experiences that drive results and exceed
              expectations.
            </p>

            {/* CTA Button */}
            {/* <button className="inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-medium hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:scale-105">
              <span>Start Your Project</span>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </button> */}
          </div>
        </div>
      </div>

      {/* Projects Grid Section */}
      <div className="container mx-auto px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          {/* Category Filter */}
          <div className="flex justify-center mb-16">
            <div
              className="inline-flex bg-white/5 backdrop-blur-sm border border-white/10 rounded-full p-2 gap-2 
                  overflow-x-auto no-scrollbar max-w-full whitespace-nowrap"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 whitespace-normal
          ${
            selectedCategory === category
              ? "bg-white text-black"
              : "text-[#a7a4a4] hover:text-white hover:bg-white/10"
          }`}
                  style={{ minWidth: "max-content" }} // Ensure button width fits content on very small screens
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Masonry Grid Layout - Projects align properly */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 md:gap-y-8">
            {filteredProjects.slice(0, visibleCount).map((project) => (
              <div key={project.id} className="w-full">
                {/* Your existing ImageCard component */}
                <ImageCard p={project} size={cardSize} />
              </div>
            ))}
          </div>

          {/* Load More Button */}
          {visibleCount < filteredProjects.length && (
            <div className="text-center mt-16">
              <button
                onClick={() => setVisibleCount(filteredProjects.length)}
                className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full hover:bg-white/20 transition-all duration-300 font-medium"
              >
                <span>Load More Projects</span>
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Stats Section */}
      <div className="border-t border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl md:text-4xl font-light mb-2 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                  {totalProjects}
                </div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">
                  Projects
                </div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-light mb-2 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                  25+
                </div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">
                  Happy Clients
                </div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-light mb-2 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                  4.9
                </div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">
                  Client Rating
                </div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-light mb-2 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                  100%
                </div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">
                  Success Rate
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-6">
            Ready to Create
            <span className="block bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Something Amazing?
            </span>
          </h2>

          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Let's discuss your project and bring your vision to life with our
            expertise.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-black px-8 py-4 rounded-full font-medium hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:scale-105">
              Start Your Project
            </button>
            <button className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full hover:bg-white/20 transition-all duration-300 font-medium">
              View Process
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
