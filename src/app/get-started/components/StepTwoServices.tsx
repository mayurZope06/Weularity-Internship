"use client";

import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { FormData } from "./MultiStepForm";

const serviceOptions = [
  { value: "web_dev", label: "Web & App Development" },
  { value: "branding", label: "Branding & Identity" },
  { value: "marketing", label: "Digital Marketing & Content" },
  { value: "uiux", label: "UI/UX Design" },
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
    // Removed unused getValues to fix the warning
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      ...formData,
      services: formData.services || [],
    },
  });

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
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h2 className="text-2xl font-semibold">Which services do you need?</h2>

      <Controller
        name="services"
        control={control}
        rules={{
          // Fixed: Added proper undefined check to prevent TypeScript error
          validate: (value: string[] | undefined) =>
            (value && value.length > 0) || "Please select at least one service",
        }}
        render={({ field }) => (
          <div className="space-y-4">
            {serviceOptions.map((option) => (
              <div key={option.value} className="flex items-center space-x-3">
                <Checkbox
                  id={option.value}
                  checked={field.value?.includes(option.value)}
                  onCheckedChange={(checked: boolean) => {
                    const currentValue = field.value || []; // Handle undefined case
                    const newValue = checked
                      ? [...currentValue, option.value]
                      : currentValue.filter((v: string) => v !== option.value);
                    field.onChange(newValue);
                  }}
                />
                <Label htmlFor={option.value}>{option.label}</Label>
              </div>
            ))}
            {errors.services && (
              <p className="text-sm text-red-500 mt-2">
                {errors.services.message as string}
              </p>
            )}
          </div>
        )}
      />

      <div className="flex justify-between pt-6">
        <button
          type="button"
          onClick={prevStep}
          className="text-gray-600 border border-gray-400 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Back
        </button>
        <button
          type="submit"
          className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
        >
          Next
        </button>
      </div>
    </form>
  );
}
