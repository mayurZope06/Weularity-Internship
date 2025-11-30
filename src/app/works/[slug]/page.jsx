// src/app/work/[slug]/page.js - Updated Content Sections
"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { projects } from "../data/projectData";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Quote, ExternalLink, Code } from "lucide-react";

export default function CaseStudyPage() {
  const params = useParams();
  const router = useRouter();
  const [project, setProject] = useState(null);
  const [relatedProjects, setRelatedProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const foundProject = projects.find((p) => p.id === params.slug);
    if (foundProject) {
      setProject(foundProject);

      // Get 2 other projects for "More Works"
      const otherProjects = projects
        .filter((p) => p.id !== foundProject.id)
        .slice(0, 2);
      setRelatedProjects(otherProjects);
    }
    setLoading(false);
  }, [params.slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] text-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-light mb-4">Project Not Found</h1>
          <button
            onClick={() => router.push("/work")}
            className="bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition-all duration-300"
          >
            Back to Work
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      {/* Main Content */}
      <div className="pt-24">
        {/* Project Title - Centered, Large, Uppercase */}
        <div className="text-center mb-16">
          <h1 className="text-2xl md:text-8xl lg:text-9xl font-light tracking-wider uppercase">
            {project.title}
          </h1>
        </div>

        {/* Hero Image - 90% width, reduced height */}
        <div className="mb-16">
          {/* Quick Access Live Link */}
          {project.links?.live && (
            <div className="w-full flex justify-center mb-16 px-6">
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 
                 bg-white text-black 
                 px-6 py-3 md:px-10 md:py-4 
                 rounded-full font-medium 
                 hover:bg-gray-200 
                 transition-all duration-300 text-base md:text-lg
                 max-w-xs w-full"
              >
                Visit Live Website
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          )}

          <div className="w-[90%] mx-auto">
            <div className="relative aspect-[8/3] w-full rounded-lg overflow-hidden">
              <Image
                src={`/${project.images?.hero || project.image || `images/projects/${project.id}/hero.jpg`}`}
                alt={project.title}
                fill
                className="object-cover" // try object-center, object-[20%]
                priority
              />
            </div>
          </div>
        </div>

        {/* Project Details Below Image */}
        <div className="container mx-auto px-6 mb-32">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center md:text-left">
              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-4 font-medium">
                  Client
                </h3>
                <p className="text-md md:text-xl font-light text-white">
                  {project.client}
                </p>
              </div>

              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-4 font-medium">
                  Year
                </h3>
                <p className="text-md md:text-xl font-light text-white">
                  {project.year}
                </p>
              </div>

              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-4 font-medium">
                  Services
                </h3>
                <p className="text-md md:text-xl font-light text-white">
                  {(project.services || [project.category])
                    .slice(0, 2)
                    .join(", ")}
                </p>
              </div>

              <div>
                <h3 className="text-xs  uppercase tracking-[0.2em] text-gray-500 mb-4 font-medium">
                  Category
                </h3>
                <p className="text-md md:text-xl font-light text-white">
                  {project.category}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Content Sections - Fixed Layout with Same Width as Overview */}
        <div className="w-[90%]  mx-auto">
          {/* Overview Section */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-42 mb-24">
            {/* Left Column - Main Heading */}
            <div className="md:col-span-3">
              <h2 className="text-4xl md:text-5xl font-light tracking-tight sticky top-32">
                Overview
              </h2>
            </div>

            {/* Right Column - Keep this exact width */}
            <div className="   md:col-span-6">
              {" "}
              {/* Reduced from col-span-9 to col-span-6 */}
              <h3 className="text-2xl md:text-3xl font-light mb-8 text-white">
                {project.caseStudy?.overview?.heading || "Project Genesis"}
              </h3>
              <p className="text-md md:text-2xl text-gray-300 leading-relaxed font-light">
                {project.caseStudy?.overview?.content ||
                  "This project represents a comprehensive digital transformation, focusing on creating innovative solutions that drive meaningful results and exceptional user experiences."}
              </p>
            </div>
          </div>

          {/* Challenge Section - Same width as Overview */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-42 mb-24">
            {/* Left Column - Main Heading */}
            <div className="md:col-span-3">
              <h2 className="text-4xl md:text-5xl font-light tracking-tight sticky top-32">
                Challenge
              </h2>
            </div>

            {/* Right Column - Same width as Overview */}
            <div className="md:col-span-6">
              {" "}
              {/* Same as Overview - col-span-6 */}
              <h3 className="text-2xl md:text-3xl font-light mb-8 text-white">
                {project.caseStudy?.challenge?.heading || "The Challenge"}
              </h3>
              <p className="text-md md:text-2xl text-gray-300 leading-relaxed font-light">
                {project.caseStudy?.challenge?.content ||
                  "The client needed a complete digital transformation that would modernize their brand presence while maintaining their core identity."}
              </p>
            </div>
          </div>

          {/* Review Section - Same width as Overview */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-42 mb-24">
            {/* Left Column - Main Heading */}
            <div className="md:col-span-3">
              <h2 className="text-4xl md:text-5xl font-light tracking-tight sticky top-32">
                Review
              </h2>
            </div>

            {/* Right Column - Same width as Overview */}
            <div className="md:col-span-6">
              {" "}
              {/* Same as Overview - col-span-6 */}
              <h3 className="text-2xl md:text-3xl font-light mb-8 text-white">
                {project.caseStudy?.review?.heading || "Client Feedback"}
              </h3>
              {/* Quote Block */}
              <div className="relative bg-white/5 border-l-4 border-white/30 p-8 md:p-12 rounded-r-lg">
                {/* Quote Icon */}
                <div className="absolute top-6 left-6 opacity-20">
                  <Quote className="w-8 h-8 text-white" />
                </div>

                <blockquote className="relative">
                  <p className="text-md md:text-2xl text-white leading-relaxed font-light italic mb-8">
                    {project.caseStudy?.review?.content ||
                      "Working with this team was an exceptional experience. They understood our vision immediately and delivered beyond our expectations."}
                  </p>

                  <footer className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center bg-gradient-to-r from-white/20 to-white/10">
                      <img
                        src={
                          project.caseStudy?.review?.img ||
                          "/default-avatar.png"
                        }
                        alt={project.caseStudy?.review?.author || "Client"}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-white font-medium">
                        {project.caseStudy?.review?.author ||
                          "Client Representative"}
                      </p>
                      <p className="text-gray-400 text-sm">
                        {project.caseStudy?.review?.position ||
                          `${project.client} Team`}
                      </p>
                    </div>
                  </footer>
                </blockquote>
              </div>
            </div>
          </div>

          {/* Solution Section - Same width as Overview */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-42 mb-24">
            {/* Left Column - Main Heading */}
            <div className="md:col-span-3">
              <h2 className="text-4xl md:text-5xl font-light tracking-tight sticky top-32">
                Solution
              </h2>
            </div>

            {/* Right Column - Same width as Overview */}
            <div className="md:col-span-6">
              {" "}
              {/* Same as Overview - col-span-6 */}
              <h3 className="text-2xl md:text-3xl font-light mb-8 text-white">
                {project.caseStudy?.solution?.heading || "Our Solution"}
              </h3>
              <p className="text-md md:text-2xl text-gray-300 leading-relaxed font-light mb-12">
                {project.caseStudy?.solution?.content ||
                  "Our solution involved a comprehensive approach that addressed both immediate needs and long-term goals."}
              </p>
              {/* Solution Images/Gallery */}
              {project.images?.gallery && (
                <div className="grid md:grid-cols-1 gap-8 mt-12">
                  {project.images.gallery.slice(0, 2).map((image, index) => (
                    <div
                      key={index}
                      className="relative aspect-[16/9] w-full rounded-lg overflow-hidden"
                    >
                      <Image
                        src={`/${image}`}
                        alt={`${project.title} solution ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Tech Stack Section - Same width as Overview */}
          {project.tech && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-42 mb-24">
              {/* Left Column - Main Heading */}
              <div className="md:col-span-3">
                <h2 className="text-4xl md:text-5xl font-light tracking-tight sticky top-32">
                  Tech Stack
                </h2>
              </div>

              {/* Right Column - Same width as Overview */}
              <div className="md:col-span-6">
                {" "}
                {/* Same as Overview - col-span-6 */}
                <h3 className="text-2xl md:text-3xl font-light mb-8 text-white">
                  Technologies Used
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {project.tech.map((tech, index) => (
                    <div
                      key={index}
                      className="bg-white/5 border border-white/10 rounded-lg p-4 flex items-center gap-3 hover:bg-white/10 transition-colors duration-300"
                    >
                      <Code className="w-5 h-5 text-gray-400" />
                      <span className="text-white font-light">{tech}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Project Links Section - Same width as Overview */}
          {project.links &&
            (project.links.live ||
              project.links.github ||
              project.links.behance) && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-42 mb-32">
                {/* Left Column - Main Heading */}
                <div className="md:col-span-3">
                  <h2 className="text-4xl md:text-5xl font-light tracking-tight sticky top-32">
                    Links
                  </h2>
                </div>

                {/* Right Column - Same width as Overview */}
                <div className="md:col-span-6">
                  {" "}
                  {/* Same as Overview - col-span-6 */}
                  <h3 className="text-2xl md:text-3xl font-light mb-8 text-white">
                    Project Resources
                  </h3>
                  <div className="space-y-4">
                    {project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between group bg-white/5 border border-white/10 rounded-lg p-6 hover:bg-white/10 transition-all duration-300"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-lg flex items-center justify-center">
                            <ExternalLink className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <p className="text-white font-medium text-lg">
                              View Live Site
                            </p>
                            <p className="text-gray-400 text-sm">
                              See the project in action
                            </p>
                          </div>
                        </div>
                        <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />
                      </a>
                    )}

                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between group bg-white/5 border border-white/10 rounded-lg p-6 hover:bg-white/10 transition-all duration-300"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-gray-500/20 to-gray-600/20 rounded-lg flex items-center justify-center">
                            <Code className="w-6 h-6 text-gray-400" />
                          </div>
                          <div>
                            <p className="text-white font-medium text-lg">
                              Source Code
                            </p>
                            <p className="text-gray-400 text-sm">
                              View on GitHub
                            </p>
                          </div>
                        </div>
                        <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />
                      </a>
                    )}

                    {project.links.behance && (
                      <a
                        href={project.links.behance}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between group bg-white/5 border border-white/10 rounded-lg p-6 hover:bg-white/10 transition-all duration-300"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-purple-500/20 to-purple-600/20 rounded-lg flex items-center justify-center">
                            <ExternalLink className="w-6 h-6 text-purple-400" />
                          </div>
                          <div>
                            <p className="text-white font-medium text-lg">
                              Design Portfolio
                            </p>
                            <p className="text-gray-400 text-sm">
                              View on Behance
                            </p>
                          </div>
                        </div>
                        <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}
        </div>

        {/* More Works Section */}
        <div className="border-t border-white/10 bg-white/5 pt-20 pb-24">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4">
                  More Works
                </h2>
                <p className="text-xl text-gray-400 font-light">
                  Explore other projects from our portfolio
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                {relatedProjects.map((relatedProject, index) => (
                  <Link
                    key={relatedProject.id}
                    href={`/works/${relatedProject.id}`}
                    className="group cursor-pointer"
                  >
                    <div className="relative aspect-[4/3] rounded-lg overflow-hidden mb-6">
                      <Image
                        src={`/${relatedProject.images?.hero || relatedProject.image || `images/projects/${relatedProject.id}/hero.jpg`}`}
                        alt={relatedProject.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                    </div>

                    <div className="space-y-3">
                      <span className="text-xs uppercase tracking-wider text-gray-500">
                        {relatedProject.category}
                      </span>

                      <h3 className="text-2xl md:text-3xl font-light tracking-tight group-hover:text-gray-300 transition-colors duration-300 uppercase">
                        {relatedProject.title}
                      </h3>

                      <p className="text-gray-400 leading-relaxed font-light">
                        {relatedProject.subtitle ||
                          "Transforming digital experiences through innovative design."}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              {/* View All Projects Link */}
              <div className="text-center mt-16">
                <button
                  onClick={() => router.push("/works")}
                  className="text-white hover:text-gray-300 transition-colors duration-300 text-lg font-light uppercase tracking-wider"
                >
                  View All Projects
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
