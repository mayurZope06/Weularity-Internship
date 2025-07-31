"use client";

import { useState } from "react";
import {
  ArrowLeft,
  Check,
  User,
  Mail,
  Phone,
  Building2,
  DollarSign,
  CheckCircle,
  Send,
  AlertCircle,
  Edit,
} from "lucide-react";
import { FormData } from "./MultiStepForm";
import { serviceQuestions } from "../data/questions";

interface Props {
  formData: FormData;
  prevStep: () => void;
  onSubmit: (data: FormData) => Promise<void>;
}

export default function StepFiveReview({
  formData,
  prevStep,
  onSubmit,
}: Props) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const selectedServices = formData.services || [];

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await onSubmit(formData);
    } catch (error) {
      setSubmitError("Something went wrong. Please try again.");
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Function to get questions and answers for a specific service
  const getServiceQuestionsAndAnswers = (service: string) => {
    const questions = serviceQuestions[service] || [];
    const serviceSpecificQuestions = selectedServices.flatMap(
      (s) => serviceQuestions[s] || []
    );

    return questions.map((question) => {
      const questionIndex = serviceSpecificQuestions.indexOf(question);
      return {
        question: question.question, // <- only pass the string here
        answer:
          formData[`dynamic_question_${questionIndex}`] || "No answer provided",
      };
    });
  };

  // Get universal questions and answers
  const getUniversalQuestionsAndAnswers = () => {
    const serviceSpecificQuestions = selectedServices.flatMap(
      (service) => serviceQuestions[service] || []
    );
    const universalQuestions = serviceQuestions["universal"] || [];

    return universalQuestions.map((question) => {
      const questionIndex =
        serviceSpecificQuestions.length + universalQuestions.indexOf(question);
      return {
        question: question.question, // <- only string
        answer:
          formData[`dynamic_question_${questionIndex}`] || "No answer provided",
      };
    });
  };

  // Get service display names and colors
  const getServiceDetails = (service: string) => {
    const serviceMap = {
      web_dev: {
        name: "Web & App Development",
        color: "from-[#31343B] to-[#23272E]",
        textColor: "text-white",
      },
      branding: {
        name: "Branding & Identity",
        color: "from-[#23272E] to-[#181A1B]",
        textColor: "text-white",
      },
      marketing: {
        name: "Digital Marketing & Content",
        color: "from-[#484B52] to-[#31343B]",
        textColor: "text-white",
      },
      uiux: {
        name: "UI/UX Design",
        color: "from-[#585C63] to-[#383B42]",
        textColor: "text-white",
      },
    };
    return (
      serviceMap[service as keyof typeof serviceMap] || {
        name: service,
        color: "from-gray-500/20 to-gray-600/20",
        textColor: "text-gray-400",
      }
    );
  };

  // Calculate completion percentage
  const totalFields = 6; // name, email, phone, company, services, budget
  const filledFields = [
    formData.name,
    formData.email,
    formData.phone,
    formData.company,
    selectedServices.length > 0,
    formData.budget,
  ].filter(Boolean).length;
  const completionPercentage = (filledFields / totalFields) * 100;

  return (
    <div className="space-y-6 sm:space-y-8 md:px-4 sm:px-0">
      {" "}
      {/* Added responsive spacing and padding */}
      {/* Step Header */}
      <div className="text-center mb-6 sm:mb-8">
        <div className="inline-flex items-center gap-2 sm:gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-3 sm:px-4 py-2 mb-4">
          <span className="text-xs font-medium text-gray-300">Final Step</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-white mb-3 px-2">
          Review Your Submission
        </h2>
        <p className="text-base sm:text-lg text-[#6f6f6f] font-light px-2">
          Please review all details before submitting your project request
        </p>
      </div>
      {/* Contact Information */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg sm:text-xl font-medium text-white flex items-center gap-2 sm:gap-3">
            <User className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            <span className="text-sm sm:text-base">Contact Information</span>
          </h3>
          <button
            onClick={prevStep}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-start gap-2 sm:gap-3">
              <User className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 mt-1 flex-shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-xs text-[#a7a4a4] uppercase tracking-wider">
                  Full Name
                </p>
                <p className="text-white font-medium text-sm sm:text-base break-words">
                  {formData.name || "Not provided"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2 sm:gap-3">
              <Mail className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 mt-1 flex-shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-xs text-[#a7a4a4] uppercase tracking-wider">
                  Email Address
                </p>
                <p className="text-white font-medium text-sm sm:text-base break-all">
                  {formData.email || "Not provided"}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-start gap-2 sm:gap-3">
              <Phone className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 mt-1 flex-shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-xs text-[#a7a4a4] uppercase tracking-wider">
                  Phone Number
                </p>
                <p className="text-white font-medium text-sm sm:text-base">
                  {formData.phone || "Not provided"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2 sm:gap-3">
              <Building2 className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 mt-1 flex-shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-xs text-[#a7a4a4] uppercase tracking-wider">
                  Company
                </p>
                <p className="text-white font-medium text-sm sm:text-base break-words">
                  {formData.company || "Not provided"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Project Details */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-6">
        <h3 className="text-lg sm:text-xl font-medium text-white flex items-center gap-2 sm:gap-3 mb-4">
          <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          <span className="text-sm sm:text-base">Project Details</span>
        </h3>

        <div className="space-y-4 sm:space-y-6">
          {/* Selected Services */}
          <div>
            <p className="text-xs text-[#a7a4a4] uppercase tracking-wider mb-3">
              Services Selected
            </p>
            {selectedServices.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {selectedServices.map((service) => {
                  const serviceDetails = getServiceDetails(service);
                  return (
                    <span
                      key={service}
                      className={`inline-flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-medium bg-gradient-to-r ${serviceDetails.color} ${serviceDetails.textColor} border border-white/10`}
                    >
                      <Check className="w-2 h-2 sm:w-3 sm:h-3" />
                      <span className="truncate">{serviceDetails.name}</span>
                    </span>
                  );
                })}
              </div>
            ) : (
              <p className="text-gray-400 text-sm">No services selected</p>
            )}
          </div>

          {/* Budget */}
          <div>
            <p className="text-xs text-[#a7a4a4] uppercase tracking-wider mb-2">
              Investment Range
            </p>
            <div className="flex items-center gap-2 sm:gap-3">
              <DollarSign className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 flex-shrink-0" />
              <span className="text-white font-medium text-base sm:text-lg">
                {formData.budget || "Not specified"}
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* Service-specific Questions */}
      {selectedServices.map((service) => {
        const questionsAndAnswers = getServiceQuestionsAndAnswers(service);
        if (questionsAndAnswers.length === 0) return null;

        const serviceDetails = getServiceDetails(service);

        return (
          <div
            key={service}
            className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-6"
          >
            <h3 className="text-lg sm:text-xl font-medium text-white flex items-center gap-2 sm:gap-3 mb-4">
              <div
                className={`w-5 h-5 sm:w-6 sm:h-6 bg-gradient-to-r ${serviceDetails.color} rounded-lg flex items-center justify-center flex-shrink-0`}
              >
                <Check className="w-2 h-2 sm:w-3 sm:h-3 text-white" />
              </div>
              <span className="text-sm sm:text-base">
                {serviceDetails.name} Requirements
              </span>
            </h3>

            <div className="space-y-3 sm:space-y-4">
              {questionsAndAnswers.map((item, index) => (
                <div
                  key={index}
                  className="border-b border-white/10 pb-3 sm:pb-4 last:border-b-0 last:pb-0"
                >
                  <p className="text-xs sm:text-sm font-medium text-gray-300 mb-2">
                    {item.question}
                  </p>
                  <div className="bg-white/5 border border-white/10 rounded-lg p-2 sm:p-3">
                    <p className="text-white text-xs sm:text-sm leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
      {/* Universal Questions */}
      {(() => {
        const universalQA = getUniversalQuestionsAndAnswers();
        if (universalQA.length === 0) return null;

        return (
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-6">
            <h3 className="text-lg sm:text-xl font-medium text-white flex items-center gap-2 sm:gap-3 mb-4">
              <div className="w-5 h-5 sm:w-6 sm:h-6 bg-gradient-to-r from-gray-500/20 to-gray-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Check className="w-2 h-2 sm:w-3 sm:h-3 text-white" />
              </div>
              <span className="text-sm sm:text-base">General Requirements</span>
            </h3>

            <div className="space-y-3 sm:space-y-4">
              {universalQA.map((item, index) => (
                <div
                  key={index}
                  className="border-b border-white/10 pb-3 sm:pb-4 last:border-b-0 last:pb-0"
                >
                  <p className="text-xs sm:text-sm font-medium text-gray-300 mb-2">
                    {item.question}
                  </p>
                  <div className="bg-white/5 border border-white/10 rounded-lg p-2 sm:p-3">
                    <p className="text-white text-xs sm:text-sm leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })()}
      {/* Error Message */}
      {submitError && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 sm:p-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-400 flex-shrink-0" />
            <p className="text-red-400 text-xs sm:text-sm">{submitError}</p>
          </div>
        </div>
      )}
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-between gap-3 sm:gap-4 pt-6 sm:pt-8 border-t border-white/10">
        <button
          onClick={prevStep}
          disabled={isSubmitting}
          className="group inline-flex items-center justify-center gap-2 sm:gap-3 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl hover:bg-white/20 transition-all duration-300 font-medium disabled:opacity-50 order-2 sm:order-1"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-x-1 transition-transform duration-300" />
          <span className="text-sm sm:text-base">Previous Step</span>
        </button>

        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className={`group relative flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-medium text-base sm:text-lg transition-all duration-300 order-1 sm:order-2 ${
            isSubmitting
              ? "bg-white/10 text-gray-500 cursor-not-allowed"
              : "bg-white text-black hover:bg-gray-100 hover:scale-[1.02] shadow-2xl"
          }`}
        >
          {isSubmitting ? (
            <>
              <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-sm sm:text-base">Submitting...</span>
            </>
          ) : (
            <>
              <span className="text-sm sm:text-base">
                Submit Project Request
              </span>
              <Send className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </>
          )}
        </button>
      </div>
      {/* Form Footer */}
      <div className="text-center pt-3 sm:pt-4">
        <p className="text-xs text-gray-500 px-4">
          By submitting this form, you agree to our terms of service and privacy
          policy.
        </p>
      </div>
    </div>
  );
}
