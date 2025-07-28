"use client";

import { useFormContext } from "react-hook-form";
import { FormData } from "./MultiStepForm";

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
  const { register } = useFormContext<FormData>();

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Whats your budget?</h2>
      <div className="space-y-4">
        <label className="flex items-center space-x-2">
          <input
            type="radio"
            value="Less than $500"
            {...register("budget")}
            defaultChecked={formData.budget === "Less than $500"}
          />
          <span>Less than $500</span>
        </label>
        <label className="flex items-center space-x-2">
          <input
            type="radio"
            value="$500 - $1000"
            {...register("budget")}
            defaultChecked={formData.budget === "$500 - $1000"}
          />
          <span>$500 - $1000</span>
        </label>
        <label className="flex items-center space-x-2">
          <input
            type="radio"
            value="More than $1000"
            {...register("budget")}
            defaultChecked={formData.budget === "More than $1000"}
          />
          <span>More than $1000</span>
        </label>
      </div>

      <div className="mt-6 flex justify-between">
        <button onClick={prevStep} className="px-4 py-2 bg-gray-300 rounded">
          Back
        </button>
        <button
          onClick={nextStep}
          className="px-4 py-2 bg-black text-white rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
}
