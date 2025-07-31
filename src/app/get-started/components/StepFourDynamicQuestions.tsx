"use client";

import { useState, useEffect, useMemo } from "react";
import {
  ArrowRight,
  ArrowLeft,
  MessageSquare,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import { serviceQuestions } from "../data/questions";
import { FormData } from "./MultiStepForm";

interface Props {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
  nextStep: () => void;
  prevStep: () => void;
}

interface QuestionData {
  question: string;
  type: "text" | "select" | "multi-select";
  options?: string[];
  optional?: boolean;
  service: string;
}

export default function StepFourDynamicQuestions({
  formData,
  updateFormData,
  nextStep,
  prevStep,
}: Props) {
  const selectedServices = formData.services || [];
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [questionsLoaded, setQuestionsLoaded] = useState(false);

  // Compose questions for selected services + universal questions
  const allQuestions: QuestionData[] = useMemo(() => {
    const serviceSpecificQuestions = selectedServices.flatMap((service) => {
      const questions = serviceQuestions[service] || [];
      return questions.map((q) => ({ ...q, service }));
    });

    const universalQuestions = (serviceQuestions["universal"] || []).map(
      (q) => ({
        ...q,
        service: "universal",
      })
    );

    return [...serviceSpecificQuestions, ...universalQuestions];
  }, [selectedServices]);

  // Count answered questions (non-empty answers)
  const answeredQuestions = Object.values(answers).filter(
    (answer) => answer.trim().length > 0
  ).length;
  const isComplete = answeredQuestions === allQuestions.length;

  // Reset loaded state when questions change
  useEffect(() => {
    setQuestionsLoaded(false);
  }, [allQuestions.length]);

  // Initialize answers from formData when questions available
  useEffect(() => {
    if (allQuestions.length > 0 && !questionsLoaded) {
      const initialAnswers: { [key: string]: string } = {};

      allQuestions.forEach((_, index) => {
        const fieldName = `dynamic_question_${index}`;
        const fieldValue = formData[fieldName];

        if (Array.isArray(fieldValue)) {
          // Multi-select stored as array, join for display
          initialAnswers[fieldName] = fieldValue.join(", ");
        } else {
          // Text or select stored as string
          initialAnswers[fieldName] = (fieldValue as string) || "";
        }
      });

      setAnswers(initialAnswers);
      setQuestionsLoaded(true);
    }
  }, [allQuestions, formData, questionsLoaded]);

  // Handle input changes for answers
  const handleInputChange = (index: number, value: string) => {
    const fieldName = `dynamic_question_${index}`;

    setAnswers((prev) => ({
      ...prev,
      [fieldName]: value,
    }));

    updateFormData({
      [fieldName]: value,
    });
  };

  // On next button, update formData fully and advance step
  const handleNext = () => {
    updateFormData(answers);
    nextStep();
  };

  // Color definitions for services (adjust to your theme)
  const getServiceColor = (service: string) => {
    const colors = {
      web_dev: {
        bg: "from-[#31343B] to-[#23272E]", // dark charcoal gradient
        text: "text-white",
      },
      branding: {
        bg: "from-[#23272E] to-[#181A1B]", // nearly black
        text: "text-white",
      },
      marketing: {
        bg: "from-[#484B52] to-[#31343B]", // steel grey to charcoal
        text: "text-white",
      },
      uiux: {
        bg: "from-[#585C63] to-[#383B42]", // mid grey to charcoal
        text: "text-white",
      },
      universal: {
        bg: "from-[#A3A7B0] to-[#6F6F6F]", // light pewter to medium grey
        text: "text-[#181A1B]", // dark grey text
      },
    };

    return colors[service as keyof typeof colors] || colors.universal;
  };

  return (
    <div className="space-y-6 sm:space-y-8 md:px-4 sm:px-0">
      {/* Header Section */}
      <div className="text-center mb-6 sm:mb-8">
        <div className="inline-flex items-center gap-2 sm:gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-3 sm:px-4 py-2 mb-4">
          <span className="text-xs font-medium text-gray-300">Step 4 of 4</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-white mb-3 px-2">
          Tell Us More About Your Project
        </h2>
        <p className="text-base sm:text-lg text-gray-400 font-light px-2">
          Help us understand your specific needs and requirements
        </p>
      </div>

      {/* No services selected fallback */}
      {allQuestions.length === 0 ? (
        <div className="text-center py-12 sm:py-16">
          <div className="w-12 h-12 sm:w-16 sm:h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-6 h-6 sm:w-8 sm:h-8 text-red-400" />
          </div>
          <h3 className="text-lg sm:text-xl font-medium text-white mb-2">
            No Services Selected
          </h3>
          <p className="text-gray-400 mb-6 text-sm sm:text-base px-4">
            Please go back and select at least one service to see relevant
            questions.
          </p>
          <button
            onClick={prevStep}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl hover:bg-white/20 transition-all duration-300 text-sm sm:text-base"
          >
            <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4" />
            Go Back to Services
          </button>
        </div>
      ) : (
        <div className="space-y-4 sm:space-y-6">
          {allQuestions.map((questionData, index) => {
            const fieldName = `dynamic_question_${index}`;
            const currentAnswer = answers[fieldName] || "";
            const isAnswered = currentAnswer.trim().length > 0;
            const serviceColor = getServiceColor(questionData.service);

            return (
              <div
                key={`${questionData.question}-${index}`}
                className={`bg-white/5 border border-white/20 rounded-xl p-4 sm:p-6 transition-all duration-300 ${
                  isAnswered
                    ? "border-white/40 bg-white/10"
                    : "hover:border-white/30"
                }`}
              >
                {/* Question Header */}
                <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-r ${serviceColor.bg} rounded-lg flex items-center justify-center flex-shrink-0 mt-1`}
                  >
                    <span className="text-xs font-bold text-white">
                      {index + 1}
                    </span>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded-full bg-gradient-to-r ${serviceColor.bg} ${serviceColor.text}`}
                      >
                        {questionData.service === "universal"
                          ? "General"
                          : questionData.service === "web_dev"
                            ? "Development"
                            : questionData.service === "branding"
                              ? "Branding"
                              : questionData.service === "marketing"
                                ? "Marketing"
                                : questionData.service === "uiux"
                                  ? "UI/UX"
                                  : questionData.service}
                      </span>
                      {isAnswered && (
                        <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-400" />
                      )}
                    </div>

                    <label className="block text-sm sm:text-lg font-medium text-white leading-relaxed">
                      {questionData.question}
                      {questionData.optional && (
                        <span className="text-xs text-gray-400 ml-1">
                          (Optional)
                        </span>
                      )}
                    </label>
                  </div>
                </div>

                {/* Answer Input */}
                <div className="relative">
                  {questionData.type === "text" ? (
                    <>
                      <textarea
                        className="w-full bg-white/5 border border-white/20 rounded-xl px-3 sm:px-4 py-3 sm:py-4 text-white placeholder-[#a7a4a4] focus:outline-none focus:ring-2 focus:ring-white/10 transition-all duration-300 resize-none text-sm sm:text-base"
                        rows={3}
                        value={currentAnswer}
                        onChange={(e) =>
                          handleInputChange(index, e.target.value)
                        }
                        placeholder="Share your thoughts, requirements, or any specific details..."
                      />
                      <div className="absolute bottom-2 sm:bottom-3 right-2 sm:right-3 text-xs text-[#a7a4a4]">
                        {currentAnswer.length} characters
                      </div>
                    </>
                  ) : questionData.type === "select" ? (
                    <select
                      className="w-full bg-[#2C2C2C] border border-white/20 rounded-xl px-3 py-3 text-[#a7a4a4] focus:outline-none focus:ring-2 focus:ring-white/10"
                      value={currentAnswer}
                      onChange={(e) => handleInputChange(index, e.target.value)}
                    >
                      <option value="">Select an option</option>
                      {questionData.options?.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  ) : questionData.type === "multi-select" ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {questionData.options?.map((opt) => (
                        <label
                          key={opt}
                          className="flex items-center gap-2 text-white text-sm"
                        >
                          <input
                            type="checkbox"
                            className="accent-[black] focus:ring-[#585C63]"
                            value={opt}
                            checked={currentAnswer.split(", ").includes(opt)}
                            onChange={(e) => {
                              const values = currentAnswer
                                .split(", ")
                                .filter((v) => v);
                              if (e.target.checked) {
                                values.push(opt);
                              } else {
                                const idx = values.indexOf(opt);
                                if (idx > -1) values.splice(idx, 1);
                              }
                              handleInputChange(index, values.join(", "));
                            }}
                          />
                          {opt}
                        </label>
                      ))}
                    </div>
                  ) : null}
                </div>

                {/* Answer status */}
                {isAnswered && (
                  <div className="flex items-center gap-2 mt-3 text-green-400 text-xs sm:text-sm">
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span>Answer provided</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Completion Status */}
      {allQuestions.length > 0 && (
        <div
          className={`p-3 sm:p-4 rounded-xl border transition-all duration-300 ${
            isComplete
              ? "bg-green-500/10 border-green-500/20 text-green-400"
              : "bg-blue-500/10 border-blue-500/20 text-blue-400"
          }`}
        >
          <div className="flex items-center gap-3">
            {isComplete ? (
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
            ) : (
              <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
            )}
            <div>
              <p className="font-medium text-sm sm:text-base">
                {isComplete
                  ? "All questions answered! Ready to proceed."
                  : `${allQuestions.length - answeredQuestions} question${
                      allQuestions.length - answeredQuestions !== 1 ? "s" : ""
                    } remaining`}
              </p>
              <p className="text-xs mt-1 opacity-80">
                The more details you provide, the better we can tailor our
                proposal to your needs.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex flex-col sm:flex-row justify-between gap-3 sm:gap-4 pt-6 sm:pt-8">
        <button
          type="button"
          onClick={prevStep}
          className="group inline-flex items-center justify-center gap-2 sm:gap-3 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl hover:bg-white/20 transition-all duration-300 font-medium order-2 sm:order-1"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-x-1 transition-transform duration-300" />
          <span className="text-sm sm:text-base">Previous Step</span>
        </button>

        <button
          type="button"
          onClick={handleNext}
          disabled={allQuestions.length === 0}
          className={`group relative flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-medium text-base sm:text-lg transition-all duration-300 order-1 sm:order-2 ${
            allQuestions.length > 0
              ? "bg-white text-black hover:bg-gray-100 hover:scale-[1.02] shadow-2xl"
              : "bg-white/10 text-gray-500 cursor-not-allowed"
          }`}
        >
          <span className="text-sm sm:text-base">Review & Submit</span>
          <ArrowRight
            className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 ${
              allQuestions.length > 0 ? "group-hover:translate-x-1" : ""
            }`}
          />
        </button>
      </div>

      <div className="text-center pt-3 sm:pt-4">
        <p className="text-xs text-gray-500 px-4">
          Optional questions can be skipped, but detailed answers help us
          provide better recommendations.
        </p>
      </div>
    </div>
  );
}
