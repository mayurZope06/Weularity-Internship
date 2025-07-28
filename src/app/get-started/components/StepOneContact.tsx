"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"), // Changed from fullName to name
  email: z.string().email("Invalid email"),
  phone: z.string().min(6, "Phone number is too short"),
  company: z.string().min(2, "Company name is required"),
});

type ContactSchema = z.infer<typeof contactSchema>;

interface StepOneContactProps {
  formData: Partial<ContactSchema>;
  updateFormData: (data: Partial<ContactSchema>) => void; // Made it Partial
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
    formState: { errors },
  } = useForm<ContactSchema>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: formData.name || "", // Changed from fullName to name
      email: formData.email || "",
      phone: formData.phone || "",
      company: formData.company || "",
    },
  });

  const onSubmit = (data: ContactSchema) => {
    console.log("Step 1 submitting data:", data); // Debug log
    updateFormData(data);
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label className="block text-sm mb-1">Full Name</label>
        <input
          {...register("name")} // Changed from fullName to name
          className="w-full border px-4 py-2 rounded-md"
          placeholder="John Doe"
        />
        {errors.name && ( // Changed from fullName to name
          <p className="text-red-500 text-sm">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm mb-1">Email Address</label>
        <input
          {...register("email")}
          className="w-full border px-4 py-2 rounded-md"
          placeholder="john@example.com"
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm mb-1">Phone Number</label>
        <input
          {...register("phone")}
          className="w-full border px-4 py-2 rounded-md"
          placeholder="+91 9876543210"
        />
        {errors.phone && (
          <p className="text-red-500 text-sm">{errors.phone.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm mb-1">Company Name</label>
        <input
          {...register("company")}
          className="w-full border px-4 py-2 rounded-md"
          placeholder="Weularity Pvt Ltd"
        />
        {errors.company && (
          <p className="text-red-500 text-sm">{errors.company.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="mt-4 px-6 py-2 bg-black text-white rounded-md"
      >
        Next
      </button>
    </form>
  );
}
