"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { User, Mail, Phone, Building2, ArrowRight } from "lucide-react";

const EMAIL_API_KEY = process.env.NEXT_PUBLIC_ABSTRACT_EMAIL_API_KEY!;
const PHONE_API_KEY = process.env.NEXT_PUBLIC_ABSTRACT_PHONE_API_KEY!;

const EMAIL_VALIDATION_URL = "https://emailvalidation.abstractapi.com/v1/";
const PHONE_VALIDATION_URL = "https://phonevalidation.abstractapi.com/v1/";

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
    setError,
    clearErrors,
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

  const [isValidating, setIsValidating] = useState(false);

  // Email validation function
  async function validateEmail(email: string) {
    const res = await fetch("/api/validate-email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    if (!res.ok) {
      throw new Error("Email validation API error");
    }

    return await res.json();
  }

  async function validatePhone(phone: string) {
    const res = await fetch("/api/validate-phone", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ phone, country: "IN" }), // customize country as needed
    });

    if (!res.ok) {
      throw new Error("Phone validation API error");
    }

    return await res.json();
  }

  const onSubmit = async (data: ContactSchema) => {
    setIsValidating(true);
    clearErrors(["email", "phone"]);

    try {
      // Validate email
      const emailResult = await validateEmail(data.email);

      /*
        Key checks from Abstract API email validation response:
        - deliverability should be "DELIVERABLE"
        - is_valid_format.value should be true
        - (optionally check disposable or spam traps)
      */
      if (
        emailResult.deliverability !== "DELIVERABLE" ||
        emailResult.is_valid_format?.value === false
      ) {
        setError("email", {
          type: "manual",
          message:
            "Email is invalid, don't use fake one. Please enter your real email address.",
        });
        setIsValidating(false);
        return;
      }

      // Validate phone
      const phoneResult = await validatePhone(data.phone);

      // Check if phone number is valid
      if (phoneResult.valid !== true) {
        setError("phone", {
          type: "manual",
          message:
            "Phone number is invalid. Please enter your real phone number.",
        });
        setIsValidating(false);
        return;
      }

      // Both valid: update form data & proceed to next step
      updateFormData(data);
      nextStep();
    } catch (error) {
      console.error("Validation error:", error);
      // Optionally set a form-level or toast error message here
    } finally {
      setIsValidating(false);
    }
  };

  // Optional: For progress meter or UI
  const watchedValues = watch();
  const filledFields = Object.values(watchedValues).filter(
    (value) => value && value.length > 0
  ).length;
  const progressPercentage = (filledFields / 4) * 100;

  return (
    <div className="space-y-6 sm:space-y-8 md:px-4 sm:px-0">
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
              disabled={isValidating}
            />
          </div>
          {errors.name && (
            <p className="text-red-400 text-xs sm:text-sm flex items-center gap-2 mt-2">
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
              disabled={isValidating}
            />
          </div>
          {errors.email && (
            <p className="text-red-400 text-xs sm:text-sm flex items-center gap-2 mt-2">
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
              disabled={isValidating}
            />
          </div>
          {errors.phone && (
            <p className="text-red-400 text-xs sm:text-sm flex items-center gap-2 mt-2">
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
              disabled={isValidating}
            />
          </div>
          {errors.company && (
            <p className="text-red-400 text-xs sm:text-sm flex items-center gap-2 mt-2">
              {errors.company.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-4 sm:pt-6">
          <button
            type="submit"
            disabled={!isValid || isValidating}
            className={`group relative w-full flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-medium text-base sm:text-lg transition-all duration-300 ${
              isValid && !isValidating
                ? "bg-white text-black hover:bg-gray-100 hover:scale-[1.02] shadow-2xl"
                : "bg-white/10 text-[#a7a4a4] cursor-not-allowed"
            }`}
          >
            <span className="text-sm sm:text-base">
              {isValidating ? "Validating..." : "Continue to Next Step"}
            </span>
            <ArrowRight
              className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 ${
                isValid && !isValidating ? "group-hover:translate-x-1" : ""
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
