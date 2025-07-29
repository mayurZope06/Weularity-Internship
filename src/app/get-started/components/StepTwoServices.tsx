"use client";

import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  Code,
  Palette,
  TrendingUp,
  Smartphone,
} from "lucide-react";
import { FormData } from "./MultiStepForm";

const serviceOptions = [
  {
    value: "web_dev",
    label: "Web & App Development",
    description: "Custom websites, web apps, and mobile applications",
    icon: Code,
    color: "", // Keep your original empty color
    iconColor: "text-white", // Keep your original white color
  },
  {
    value: "branding",
    label: "Branding & Identity",
    description: "Logo design, brand guidelines, and visual identity",
    icon: Palette,
    color: "", // Keep your original empty color
    iconColor: "text-white", // Fixed the typo but kept white
  },
  {
    value: "marketing",
    label: "Digital Marketing & Content",
    description: "SEO, social media, content strategy, and campaigns",
    icon: TrendingUp,
    color: "", // Keep your original empty color
    iconColor: "text-white", // Keep your original white color
  },
  {
    value: "uiux",
    label: "UI/UX Design",
    description: "User interface design and user experience optimization",
    icon: Smartphone,
    color: "", // Keep your original empty color
    iconColor: "text-white", // Keep your original white color
  },
];

interface StepTwoServicesProps {
  formData: FormData;
  updateFormData: (data: FormData) => void;
  nextStep: () => void;
  prevStep: () => void;
}

export default function StepTwoServices({
  formData,
  updateFormData,
  nextStep,
  prevStep,
}: StepTwoServicesProps) {
  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isValid },
  } = useForm<FormData>({
    mode: "onChange",
    defaultValues: {
      ...formData,
      services: formData.services || [],
    },
  });

  // Watch services for progress indication
  const watchedServices = watch("services");
  const selectedCount = watchedServices?.length || 0;
  const progressPercentage = Math.min(
    (selectedCount / serviceOptions.length) * 100,
    100
  );

  useEffect(() => {
    if (formData.services) {
      setValue("services", formData.services);
    }
  }, [formData.services, setValue]);

  const onSubmit = (data: FormData) => {
    updateFormData(data);
    nextStep();
  };

  return (
    <div className="space-y-6 sm:space-y-8 md:px-4 sm:px-0">
      {" "}
      {/* Added responsive spacing and padding */}
      {/* Step Header */}
      <div className="text-center mb-6 sm:mb-8">
        <div className="inline-flex items-center gap-2 sm:gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-3 sm:px-4 py-2 mb-4">
          <span className="text-xs font-medium text-gray-300">Step 2 of 4</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-white mb-3 px-2">
          Which Services Do You Need?
        </h2>
        <p className="text-base sm:text-lg text-gray-400 font-light px-2">
          Select all services that match your project requirements
        </p>
      </div>
      {/* Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 sm:space-y-6"
      >
        <Controller
          name="services"
          control={control}
          rules={{
            validate: (value: string[] | undefined) =>
              (value && value.length > 0) ||
              "Please select at least one service",
          }}
          render={({ field }) => (
            <div className="space-y-3 sm:space-y-4">
              {serviceOptions.map((option) => {
                const isSelected = field.value?.includes(option.value);
                const IconComponent = option.icon;

                return (
                  <div
                    key={option.value}
                    className={`relative group cursor-pointer transition-all duration-300 ${
                      isSelected
                        ? "scale-[1.01] sm:scale-[1.02]"
                        : "hover:scale-[1.005] sm:hover:scale-[1.01]"
                    }`}
                    onClick={() => {
                      const currentValue = field.value || [];
                      const newValue = isSelected
                        ? currentValue.filter((v: string) => v !== option.value)
                        : [...currentValue, option.value];
                      field.onChange(newValue);
                    }}
                  >
                    <div
                      className={`relative bg-white/5 border-2 rounded-xl p-4 sm:p-6 transition-all duration-300 ${
                        isSelected
                          ? "border-white/40 bg-white/10 shadow-xl"
                          : "border-white/20 hover:border-white/30 hover:bg-white/8"
                      }`}
                    >
                      {/* Selection Indicator */}
                      <div
                        className={`absolute top-3 right-3 sm:top-4 sm:right-4 w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 transition-all duration-300 ${
                          isSelected
                            ? "bg-white border-white"
                            : "border-white/40 group-hover:border-white/60"
                        }`}
                      >
                        {isSelected && (
                          <Check className="w-3 h-3 sm:w-4 sm:h-4 text-black absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                        )}
                      </div>

                      {/* Service Icon - ORIGINAL STYLING PRESERVED */}
                      <div
                        className={`w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r ${option.color} rounded-lg flex items-center justify-center mb-3 sm:mb-4`}
                      >
                        <IconComponent
                          className={`w-5 h-5 sm:w-6 sm:h-6 ${option.iconColor}`}
                        />
                      </div>

                      {/* Service Content */}
                      <div className="space-y-1 sm:space-y-2">
                        <h3 className="text-base sm:text-lg font-medium text-white">
                          {option.label}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                          {option.description}
                        </p>
                      </div>

                      {/* Selected Badge */}
                      {isSelected && (
                        <div className="absolute top-0 left-0 bg-black text-white text-xs font-medium px-2 sm:px-3 py-1 rounded-br-lg rounded-tl-xl">
                          Selected
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Error Message */}
              {errors.services && (
                <div className="text-red-400 text-xs sm:text-sm flex items-center gap-2 mt-4 p-3 sm:p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                  <svg
                    className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {errors.services.message as string}
                </div>
              )}
            </div>
          )}
        />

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
            type="submit"
            disabled={!isValid || selectedCount === 0}
            className={`group relative flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-medium text-base sm:text-lg transition-all duration-300 order-1 sm:order-2 ${
              isValid && selectedCount > 0
                ? "bg-white text-black hover:bg-gray-100 hover:scale-[1.02] shadow-2xl"
                : "bg-white/10 text-gray-500 cursor-not-allowed"
            }`}
          >
            <span className="text-sm sm:text-base">Continue</span>
            <ArrowRight
              className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 ${
                isValid && selectedCount > 0 ? "group-hover:translate-x-1" : ""
              }`}
            />
          </button>
        </div>

        {/* Form Footer */}
        <div className="text-center pt-3 sm:pt-4">
          <p className="text-xs text-gray-500 px-4">
            You can always adjust your service selection during our consultation
            call.
          </p>
        </div>
      </form>
    </div>
  );
}
