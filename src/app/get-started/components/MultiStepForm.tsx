"use client";

import { useState, useMemo } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { useRouter } from "next/navigation";
import StepOneContact from "./StepOneContact";
import StepTwoServices from "./StepTwoServices";
import StepThreeBudget from "./StepThreeBudget";
import StepFourDynamicQuestions from "./StepFourDynamicQuestions";
import StepFiveReview from "./StepFiveReview";

export interface FormData {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  services?: string[];
  budget?: string;
  hasDomain?: string;
  targetAudience?: string;
  [key: string]: string | string[] | undefined;
}

const TOTAL_STEPS = 5;

export default function MultiStepForm() {
  const [step, setStep] = useState(1);
  const router = useRouter();

  const methods = useForm<FormData>({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      services: [],
      budget: "",
      hasDomain: "",
      targetAudience: "",
    },
  });

  const { getValues, setValue } = methods;

  const updateFormData = useMemo(() => {
    return (newData: Partial<FormData>) => {
      Object.entries(newData).forEach(([key, value]) => {
        setValue(key, value);
      });
    };
  }, [setValue]);

  const nextStep = () => {
    setStep((prev) => Math.min(prev + 1, TOTAL_STEPS));
  };

  const prevStep = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  // Handle final form submission
  const handleFinalSubmit = async (data: FormData) => {
    try {
      const response = await fetch("/api/submit-form", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      // Redirect to thank you page
      router.push("/thank-you");
    } catch (error) {
      console.error("Submission error:", error);
      throw error;
    }
  };

  // FIXED: Add step dependency back to make formData reactive
  const formData = useMemo(() => {
    const currentData = getValues();
    console.log("Current step:", step, "Form data:", currentData); // Debug log
    return currentData;
  }, [getValues, step]); // Added step dependency back

  return (
    <FormProvider {...methods}>
      <div className="bg-white p-6 shadow-xl rounded-2xl transition-all duration-500">
        {step === 1 && (
          <StepOneContact
            formData={formData}
            updateFormData={updateFormData}
            nextStep={nextStep}
          />
        )}

        {step === 2 && (
          <StepTwoServices
            formData={formData}
            updateFormData={updateFormData}
            nextStep={nextStep}
            prevStep={prevStep}
          />
        )}

        {step === 3 && (
          <StepThreeBudget
            formData={formData}
            updateFormData={updateFormData}
            nextStep={nextStep}
            prevStep={prevStep}
          />
        )}

        {step === 4 && (
          <StepFourDynamicQuestions
            formData={formData}
            updateFormData={updateFormData}
            nextStep={nextStep}
            prevStep={prevStep}
          />
        )}

        {step === 5 && (
          <StepFiveReview
            formData={formData}
            prevStep={prevStep}
            onSubmit={handleFinalSubmit}
          />
        )}
      </div>
    </FormProvider>
  );
}
