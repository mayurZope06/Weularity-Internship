"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import {
  CheckCircle2,
  Mail,
  FileText,
  Calendar,
  Clock,
  Video,
  DollarSign,
  Search,
  Lightbulb,
  Zap,
  X,
  MessageCircle,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Users,
  Target,
} from "lucide-react";

function ThankYouContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [calendlyLoaded, setCalendlyLoaded] = useState(false);

  useEffect(() => {
    const nameParam = searchParams.get("name") || "there";
    setName(nameParam);

    const checkCalendly = () => {
      if (window.Calendly) {
        setCalendlyLoaded(true);
      } else {
        setTimeout(checkCalendly, 100);
      }
    };

    checkCalendly();
  }, [searchParams]);

  const handleScheduleCall = () => {
    setShowModal(true);
    document.body.style.overflow = "hidden";

    setTimeout(() => {
      if (window.Calendly) {
        const modalElement = document.querySelector("#calendly-modal-widget");
        if (modalElement) {
          modalElement.innerHTML = "";

          window.Calendly.initInlineWidget({
            url: "https://calendly.com/weularity/30min",
            parentElement: modalElement,
            prefill: {
              name: name !== "there" ? name : undefined,
            },
            utm: {
              utmSource: "website",
              utmMedium: "thank_you_page",
              utmCampaign: "strategy_call",
            },
          });
        }
      }
    }, 300);
  };

  const closeModal = () => {
    setShowModal(false);
    document.body.style.overflow = "unset";
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white relative">
      <div className="relative z-10">
        {/* Header Section - Centered Hero */}
        <div className="container mx-auto px-6 pt-20 pb-16">
          <div className="max-w-4xl mx-auto text-center">
            {/* Success Animation */}
            {/* <div className="relative mb-8">
              <div className="inline-flex items-center justify-center w-28 h-28 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full shadow-2xl shadow-green-500/25 relative">
                <CheckCircle2
                  className="w-14 h-14 text-white"
                  strokeWidth={2.5}
                />
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 animate-ping opacity-20"></div>
              </div>
            </div> */}

            {/* Hero Text */}
            <div className="space-y-6 mb-12">
              <h1 className="text-5xl md:text-7xl font-light tracking-tight">
                <span className="block text-white uppercase text-3xl md:text-4xl mb-3 font-normal">
                  Thank you,
                </span>
                <span className="bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
                  {name !== "there" ? name : "friend"}
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-[#6F6F6F] max-w-3xl mx-auto leading-relaxed">
                Your project inquiry has been received and our team is already
                excited to work with you.
              </p>
            </div>

            {/* Quick Status - Inline Style */}
            <div className="flex flex-wrap justify-center gap-8 mb-16">
              <div className="flex items-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-6 py-3">
                <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                </div>
                <span className="text-sm font-medium">Inquiry Received</span>
              </div>
              <div className="flex items-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-6 py-3">
                <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center">
                  <Mail className="w-4 h-4 text-blue-400" />
                </div>
                <span className="text-sm font-medium">Email Sent</span>
              </div>
              <div className="flex items-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-6 py-3">
                <div className="w-8 h-8 bg-purple-500/20 rounded-full flex items-center justify-center">
                  <Users className="w-4 h-4 text-purple-400" />
                </div>
                <span className="text-sm font-medium">Team Notified</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content - Two Column Layout */}
        <div className="container mx-auto px-6 pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Left Column - Call to Action */}
              <div className="space-y-8">
                {/* Primary CTA Card */}
                <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-3xl p-8 lg:p-10">
                  <div className="text-center space-y-6">
                    <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 text-sm">
                      <Sparkles className="w-4 h-4 text-yellow-400" />
                      <span>Next Step</span>
                    </div>

                    <div>
                      <h2 className="text-3xl lg:text-4xl font-light mb-4">
                        Let&apos;s talk about your vision
                      </h2>
                      <p className="text-[#6F6F6F] text-lg leading-relaxed">
                        Book a 30-minute strategy call to discuss your project
                        goals, timeline, and how we can bring your ideas to
                        life.
                      </p>
                    </div>

                    {/* CTA Button */}
                    <button
                      onClick={handleScheduleCall}
                      disabled={!calendlyLoaded}
                      className="group relative w-full bg-white text-black px-8 py-5 rounded-2xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-white/20 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                      <div className="relative flex items-center justify-center gap-3">
                        <Calendar className="w-6 h-6" />
                        {calendlyLoaded
                          ? "Schedule Your Strategy Call"
                          : "Loading Calendar..."}
                      </div>
                    </button>

                    {/* Call Details */}
                    <div className="flex justify-center gap-8 text-sm text-[#6f6f6f]">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        30 min
                      </div>
                      <div className="flex items-center gap-2">
                        <Video className="w-4 h-4" />
                        Google Meet
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4" />
                        Free
                      </div>
                    </div>
                  </div>
                </div>

                {/* Alternative Actions */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <button
                    onClick={() => router.push("/")}
                    className="flex items-center justify-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 text-white px-6 py-4 rounded-xl hover:bg-white/10 transition-all duration-300 text-sm font-medium"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Home
                  </button>
                  <button
                    onClick={() => router.push("/get-started")}
                    className="flex items-center justify-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 text-white px-6 py-4 rounded-xl hover:bg-white/10 transition-all duration-300 text-sm font-medium"
                  >
                    New Project
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right Column - What to Expect */}
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl lg:text-3xl font-light mb-2">
                    What happens next?
                  </h3>
                  <p className="text-[#6f6f6f]">
                    Here&apos;s what you can expect in the coming days
                  </p>
                </div>

                {/* Timeline Steps */}
                <div className="space-y-6">
                  {[
                    {
                      step: "Now",
                      title: "Project Analysis",
                      description:
                        "Our team reviews your requirements and prepares insights",
                      icon: <Search className="w-5 h-5" />,
                      status: "active",
                    },
                    {
                      step: "24h",
                      title: "Strategy Call",
                      description:
                        "We discuss your vision, goals, and our recommended approach",
                      icon: <Target className="w-5 h-5" />,
                      status: "upcoming",
                    },
                    {
                      step: "48h",
                      title: "Custom Proposal",
                      description:
                        "Detailed timeline, investment, and project roadmap",
                      icon: <FileText className="w-5 h-5" />,
                      status: "upcoming",
                    },
                    {
                      step: "1wk",
                      title: "Project Kickoff",
                      description:
                        "Begin execution with your dedicated project team",
                      icon: <Zap className="w-5 h-5" />,
                      status: "upcoming",
                    },
                  ].map((item, index) => (
                    <div key={index} className="flex gap-4 group">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                            item.status === "active"
                              ? "bg-green-500/20 border-2 border-green-500 text-green-400"
                              : "bg-white/10 border-2 border-white/20 text-[#6f6f6f] group-hover:border-white/40"
                          }`}
                        >
                          {item.icon}
                        </div>
                        {index < 3 && (
                          <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent mt-2"></div>
                        )}
                      </div>
                      <div className="flex-1 pb-8">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-semibold text-lg">
                            {item.title}
                          </h4>
                          <span className="text-xs px-2 py-1 bg-white/10 rounded-full text-white">
                            {item.step}
                          </span>
                        </div>
                        <p className="text-[#6f6f6f] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section - Alternative Contact */}
        <div className=" bg-[#0A0A0A] backdrop-blur-sm">
          <div className="container mx-auto px-6 py-16">
            <div className="max-w-4xl mx-auto text-center">
              <h3 className="text-2xl font-light mb-4">
                Can&apos;t wait? Get in touch directly
              </h3>
              <p className="text-[#6f6f6f] mb-8 max-w-2xl mx-auto">
                Prefer immediate contact or have urgent questions? We&apos;re
                here to help through your preferred channel.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
                <a
                  href="mailto:weularity@weularity.com?subject=Urgent: Alternative Meeting Request"
                  className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-6 py-4 rounded-xl hover:bg-white/20 transition-all duration-300 font-medium"
                >
                  <Mail className="w-5 h-5" />
                  Email Us
                </a>
                <a
                  href="https://wa.me/yourphonenumber?text=Hi! I just submitted a project inquiry and would love to discuss it."
                  className="flex items-center justify-center gap-3 bg-green-500/20 backdrop-blur-sm border border-green-500/30 text-green-400 px-6 py-4 rounded-xl hover:bg-green-500/30 transition-all duration-300 font-medium"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            onClick={closeModal}
          ></div>

          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-5xl h-[90vh] overflow-hidden animate-in fade-in duration-300 zoom-in-95">
            <div className="bg-[#1B1B1B] px-8 py-6 text-white relative flex-shrink-0">
              <button
                onClick={closeModal}
                className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4 mb-4">
                <img
                  src="/images/weularity_logo.jpg"
                  alt="Weularity"
                  className="w-14 h-14 rounded-full object-cover border-2 border-white/20 shadow-xl"
                />
                <div>
                  <h2 className="text-2xl font-light">
                    Book Your Strategy Call
                  </h2>
                  <p className="text-gray-300 text-sm">
                    with the Weularity Team
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6 text-sm text-gray-300">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  30 minutes
                </div>
                <div className="flex items-center gap-2">
                  <Video className="w-4 h-4" />
                  Google Meet
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  1-on-1 Session
                </div>
              </div>
            </div>

            <div className="flex-1 bg-white overflow-hidden">
              <div
                id="calendly-modal-widget"
                className="w-full h-full"
                style={{
                  minHeight: "calc(90vh - 140px)",
                  height: "calc(90vh - 140px)",
                }}
              >
                <div className="h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-black mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading your calendar...</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

declare global {
  interface Window {
    Calendly: {
      initInlineWidget: (options: {
        url: string;
        parentElement: HTMLElement | null;
        prefill?: {
          name?: string;
          email?: string;
        };
        utm?: {
          utmSource?: string;
          utmMedium?: string;
          utmCampaign?: string;
        };
      }) => void;
    };
  }
}

export default function ThankYouPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-20 w-20 border-4 border-gray-800 border-t-white mx-auto mb-6"></div>
            <p className="text-gray-400 text-lg">Loading...</p>
          </div>
        </div>
      }
    >
      <ThankYouContent />
    </Suspense>
  );
}
