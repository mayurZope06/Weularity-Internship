import { useState, useEffect } from "react";
import { serviceQuestions } from "../data/questions";
import { FormData } from "./MultiStepForm";

interface Props {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
  nextStep: () => void;
  prevStep: () => void;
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

  // Get questions for selected services
  const serviceSpecificQuestions = selectedServices.flatMap(
    (service) => serviceQuestions[service] || []
  );

  // Get universal questions
  const universalQuestions = serviceQuestions["universal"] || [];

  // Combine all questions
  const allQuestions = [...serviceSpecificQuestions, ...universalQuestions];

  // Fixed: Initialize answers from formData with proper type handling
  useEffect(() => {
    if (allQuestions.length > 0 && !questionsLoaded) {
      const initialAnswers: { [key: string]: string } = {};

      allQuestions.forEach((_, index) => {
        const fieldName = `dynamic_question_${index}`;
        const fieldValue = formData[fieldName];

        // Fixed: Safely handle both string and string[] types
        if (Array.isArray(fieldValue)) {
          initialAnswers[fieldName] = fieldValue.join(", ");
        } else {
          initialAnswers[fieldName] = (fieldValue as string) || "";
        }
      });

      setAnswers(initialAnswers);
      setQuestionsLoaded(true);
    }
  }, [allQuestions, formData, questionsLoaded]); // Added missing dependencies

  const handleInputChange = (index: number, value: string) => {
    const fieldName = `dynamic_question_${index}`;

    // Update local state
    setAnswers((prev) => ({
      ...prev,
      [fieldName]: value,
    }));

    // Update parent form data
    updateFormData({
      [fieldName]: value,
    });
  };

  const handleNext = () => {
    // Ensure all answers are saved before proceeding
    updateFormData(answers);
    console.log("Moving to step 5 with answers:", answers);
    nextStep();
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Let&apos;s get more details</h2>

      {allQuestions.length === 0 ? (
        <p className="text-gray-500">
          No questions available for selected services.
        </p>
      ) : (
        <div className="space-y-4">
          {allQuestions.map((question, index) => {
            const fieldName = `dynamic_question_${index}`;
            return (
              <div key={index}>
                <label className="block text-sm font-medium mb-1 text-gray-700">
                  {question}
                </label>
                <textarea
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  rows={3}
                  value={answers[fieldName] || ""}
                  onChange={(e) => handleInputChange(index, e.target.value)}
                  placeholder="Please provide your answer..."
                />
              </div>
            );
          })}
        </div>
      )}

      <div className="flex justify-between pt-6">
        <button
          type="button"
          onClick={prevStep}
          className="text-gray-600 border border-gray-400 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Back
        </button>
        <button
          type="button"
          onClick={handleNext}
          className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
        >
          Next
        </button>
      </div>
    </div>
  );
}
