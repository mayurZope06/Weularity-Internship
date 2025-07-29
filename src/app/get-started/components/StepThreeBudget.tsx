"use client";

import { useFormContext } from "react-hook-form";
import {
  ArrowRight,
  ArrowLeft,
  DollarSign,
  TrendingUp,
  Star,
  Zap,
} from "lucide-react";
import { FormData } from "./MultiStepForm";

const budgetOptions = [
  {
    value: "Less than ₹20,000",
    label: "Starter Package",
    range: "Less than ₹20,000",
    description: "Perfect for small businesses and personal projects",
    features: [],
    icon: DollarSign,
    color: "", // Keep your original empty color
    iconColor: "text-white", // Keep your original white color
    popular: false,
  },
  {
    value: "Upto ₹50,000",
    label: "Professional Package",
    range: "Upto ₹50,000",
    description: "Ideal for growing businesses with comprehensive needs",
    features: [],
    icon: TrendingUp,
    color: "", // Keep your original empty color
    iconColor: "text-white", // Keep your original white color
    popular: true,
  },
  {
    value: "More than ₹50,000",
    label: "Enterprise Package",
    range: "More than ₹50,000",
    description: "Complete solutions for established businesses",
    features: [],
    icon: Star,
    color: "", // Keep your original empty color
    iconColor: "text-white", // Keep your original white color
    popular: false,
  },
];

interface StepThreeProps {
  formData: FormData;
  updateFormData: (newData: Partial<FormData>) => void;
  nextStep: () => void;
  prevStep: () => void;
}

export default function StepThreeBudget({
  formData,
  nextStep,
  prevStep,
}: StepThreeProps) {
  const {
    register,
    watch,
    formState: { isValid },
  } = useFormContext<FormData>();

  // Watch budget selection for progress indication
  const selectedBudget = watch("budget");
  const hasSelection = !!selectedBudget;

  return (
    <div className="space-y-6 sm:space-y-8 px-4 sm:px-0">
      {" "}
      {/* Added responsive spacing and padding */}
      {/* Step Header */}
      <div className="text-center mb-6 sm:mb-8">
        <div className="inline-flex items-center gap-2 sm:gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-3 sm:px-4 py-2 mb-4">
          <span className="text-xs font-medium text-gray-300">Step 3 of 4</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-white mb-3 px-2">
          What&apos;s Your Investment Range?
        </h2>
        <p className="text-base sm:text-lg text-gray-400 font-light px-2">
          Choose the budget range that works best for your project
        </p>
      </div>
      {/* Budget Options */}
      <div className="space-y-3 sm:space-y-4">
        {budgetOptions.map((option) => {
          const isSelected = selectedBudget === option.value;
          const IconComponent = option.icon;

          return (
            <label
              key={option.value}
              className={`relative group cursor-pointer block transition-all duration-300 ${
                isSelected
                  ? "scale-[1.01] sm:scale-[1.02]"
                  : "hover:scale-[1.005] sm:hover:scale-[1.01]"
              }`}
            >
              <input
                type="radio"
                value={option.value}
                {...register("budget")}
                className="sr-only"
              />

              <div
                className={`relative bg-white/5 border-2 rounded-xl p-4 sm:p-6 transition-all duration-300 ${
                  isSelected
                    ? "border-white/40 bg-white/10 shadow-xl"
                    : "border-white/20 hover:border-white/30 hover:bg-white/8"
                }`}
              >
                {/* Popular Badge */}
                {option.popular && (
                  <div className="absolute -top-2 sm:-top-3 left-4 sm:left-6 bg-black text-white text-xs font-medium px-2 sm:px-3 py-1 rounded-full">
                    Most Popular
                  </div>
                )}

                {/* Selection Indicator */}
                <div
                  className={`absolute top-3 right-3 sm:top-4 sm:right-4 w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 transition-all duration-300 ${
                    isSelected
                      ? "bg-white border-white"
                      : "border-white/40 group-hover:border-white/60"
                  }`}
                >
                  {isSelected && (
                    <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-black rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                  )}
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  {/* Package Icon */}
                  <div
                    className={`w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r ${option.color} rounded-lg flex items-center justify-center flex-shrink-0`}
                  >
                    <IconComponent
                      className={`w-5 h-5 sm:w-6 sm:h-6 ${option.iconColor}`}
                    />
                  </div>

                  {/* Package Details */}
                  <div className="flex-1 space-y-2 sm:space-y-3 pr-6 sm:pr-8">
                    <div>
                      <h3 className="text-base sm:text-lg font-medium text-white mb-1">
                        {option.label}
                      </h3>
                      <p className="text-lg sm:text-2xl font-light text-white mb-2">
                        {option.range}
                      </p>
                      <p className="text-xs sm:text-sm text-[#a7a4a4]">
                        {option.description}
                      </p>
                    </div>

                    {/* Features List */}
                    {option.features.length > 0 && (
                      <ul className="space-y-2">
                        {option.features.map((feature, index) => (
                          <li
                            key={index}
                            className="flex items-center gap-2 text-xs sm:text-sm text-gray-300"
                          >
                            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {/* Selected Overlay */}
                {isSelected && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl pointer-events-none" />
                )}
              </div>
            </label>
          );
        })}
      </div>
      {/* Additional Info */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-6 mt-6 sm:mt-8">
        <div className="flex items-start gap-3">
          <div className="w-7 h-7 sm:w-8 sm:h-8 bg-blue-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <svg
              className="w-3 h-3 sm:w-4 sm:h-4 text-blue-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div>
            <h4 className="text-white font-medium mb-2 text-sm sm:text-base">
              Why we ask about budget
            </h4>
            <p className="text-[#a7a4a4] text-xs sm:text-sm leading-relaxed">
              Understanding your budget helps us recommend the right solutions
              and create a proposal that maximizes value within your investment
              range. All budget discussions are confidential.
            </p>
          </div>
        </div>
      </div>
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
          onClick={nextStep}
          disabled={!hasSelection}
          className={`group relative flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-medium text-base sm:text-lg transition-all duration-300 order-1 sm:order-2 ${
            hasSelection
              ? "bg-white text-black hover:bg-gray-100 hover:scale-[1.02] shadow-2xl"
              : "bg-white/10 text-gray-500 cursor-not-allowed"
          }`}
        >
          <span className="text-sm sm:text-base">Complete Form</span>
          <ArrowRight
            className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 ${
              hasSelection ? "group-hover:translate-x-1" : ""
            }`}
          />
        </button>
      </div>
      {/* Form Footer */}
      <div className="text-center pt-3 sm:pt-4">
        <p className="text-xs text-gray-500 px-4">
          Your budget information helps us provide accurate proposals and is
          kept strictly confidential.
        </p>
      </div>
    </div>
  );
}
