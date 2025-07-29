"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { User, Mail, Phone, Building2, ArrowRight } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(6, "Phone number is too short"),
  company: z.string().min(2, "Company name is required"),
});

type ContactSchema = z.infer<typeof contactSchema>;

interface StepOneContactProps {
  formData: Partial<ContactSchema>;
  updateFormData: (data: Partial<ContactSchema>) => void;
  nextStep: () => void;
}

export default function StepOneContact({
  formData,
  updateFormData,
  nextStep,
}: StepOneContactProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    watch,
  } = useForm<ContactSchema>({
    resolver: zodResolver(contactSchema),
    mode: "onChange",
    defaultValues: {
      name: formData.name || "",
      email: formData.email || "",
      phone: formData.phone || "",
      company: formData.company || "",
    },
  });

  // Watch all form values for progress indication
  const watchedValues = watch();
  const filledFields = Object.values(watchedValues).filter(
    (value) => value && value.length > 0
  ).length;
  const progressPercentage = (filledFields / 4) * 100;

  const onSubmit = (data: ContactSchema) => {
    console.log("Step 1 submitting data:", data);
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
          <span className="text-xs font-medium text-gray-300">Step 1 of 4</span>
        </div>
        <h2 className="text-xl sm:text-3xl md:text-4xl font-light text-white mb-3 px-2">
          Let&apos;s Get To Know You
        </h2>
        <p className="text-sm sm:text-lg text-[#a7a4a4] font-light px-2">
          Tell us about yourself and your company
        </p>
      </div>
      {/* Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5 sm:space-y-6"
      >
        {/* Name Field */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-white mb-2 sm:mb-3">
            Full Name *
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center pointer-events-none">
              <User className="h-4 w-4 sm:h-5 sm:w-5 text-[#a7a4a4]" />
            </div>
            <input
              {...register("name")}
              className={`w-full bg-white/5 border ${
                errors.name
                  ? "border-red-500/50 focus:border-red-500"
                  : "border-white/20 focus:border-white/40"
              } rounded-xl pl-10 sm:pl-12 pr-4 py-3 sm:py-4 text-white placeholder-[#a7a4a4] focus:outline-none focus:ring-2 focus:ring-white/10 transition-all duration-300 text-sm sm:text-base`}
              placeholder="Enter your full name"
              type="text"
            />
          </div>
          {errors.name && (
            <p className="text-red-400 text-xs sm:text-sm flex items-center gap-2 mt-2">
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
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Email Field */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-white mb-2 sm:mb-3">
            Email Address *
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center pointer-events-none">
              <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-[#a7a4a4]" />
            </div>
            <input
              {...register("email")}
              className={`w-full bg-white/5 border ${
                errors.email
                  ? "border-red-500/50 focus:border-red-500"
                  : "border-white/20 focus:border-white/40"
              } rounded-xl pl-10 sm:pl-12 pr-4 py-3 sm:py-4 text-white placeholder-[#a7a4a4] focus:outline-none focus:ring-2 focus:ring-white/10 transition-all duration-300 text-sm sm:text-base`}
              placeholder="your.email@example.com"
              type="email"
            />
          </div>
          {errors.email && (
            <p className="text-red-400 text-xs sm:text-sm flex items-center gap-2 mt-2">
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
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Phone Field */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-white mb-2 sm:mb-3">
            Phone Number *
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center pointer-events-none">
              <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-[#a7a4a4]" />
            </div>
            <input
              {...register("phone")}
              className={`w-full bg-white/5 border ${
                errors.phone
                  ? "border-red-500/50 focus:border-red-500"
                  : "border-white/20 focus:border-white/40"
              } rounded-xl pl-10 sm:pl-12 pr-4 py-3 sm:py-4 text-white placeholder-[#a7a4a4] focus:outline-none focus:ring-2 focus:ring-white/10 transition-all duration-300 text-sm sm:text-base`}
              placeholder="+91 98765 43210"
              type="tel"
            />
          </div>
          {errors.phone && (
            <p className="text-red-400 text-xs sm:text-sm flex items-center gap-2 mt-2">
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
              {errors.phone.message}
            </p>
          )}
        </div>

        {/* Company Field */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-white mb-2 sm:mb-3">
            Company Name *
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center pointer-events-none">
              <Building2 className="h-4 w-4 sm:h-5 sm:w-5 text-[#a7a4a4]" />
            </div>
            <input
              {...register("company")}
              className={`w-full bg-white/5 border ${
                errors.company
                  ? "border-red-500/50 focus:border-red-500"
                  : "border-white/20 focus:border-white/40"
              } rounded-xl pl-10 sm:pl-12 pr-4 py-3 sm:py-4 text-white placeholder-[#a7a4a4] focus:outline-none focus:ring-2 focus:ring-white/10 transition-all duration-300 text-sm sm:text-base`}
              placeholder="Your Company Name"
              type="text"
            />
          </div>
          {errors.company && (
            <p className="text-red-400 text-xs sm:text-sm flex items-center gap-2 mt-2">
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
              {errors.company.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-4 sm:pt-6">
          <button
            type="submit"
            disabled={!isValid}
            className={`group relative w-full flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-medium text-base sm:text-lg transition-all duration-300 ${
              isValid
                ? "bg-white text-black hover:bg-gray-100 hover:scale-[1.02] shadow-2xl"
                : "bg-white/10 text-[#a7a4a4] cursor-not-allowed"
            }`}
          >
            <span className="text-sm sm:text-base">Continue to Next Step</span>
            <ArrowRight
              className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 ${
                isValid ? "group-hover:translate-x-1" : ""
              }`}
            />
          </button>
        </div>

        {/* Form Footer */}
        <div className="text-center pt-3 sm:pt-4">
          <p className="text-xs text-[#a7a4a4] px-4">
            Your information is secure and will only be used to contact you
            about your project.
          </p>
        </div>
      </form>
    </div>
  );
}
