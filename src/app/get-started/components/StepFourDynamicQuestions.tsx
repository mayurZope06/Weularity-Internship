import { useState, useEffect, useMemo } from "react";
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

  // Generate questions based on selected services
  const allQuestions = useMemo(() => {
    console.log("Generating questions for services:", selectedServices);

    const serviceSpecificQuestions = selectedServices.flatMap((service) => {
      const questions = serviceQuestions[service] || [];
      console.log(`Questions for ${service}:`, questions);
      return questions;
    });

    const universalQuestions = serviceQuestions["universal"] || [];
    const combined = [...serviceSpecificQuestions, ...universalQuestions];

    console.log("All questions:", combined);
    return combined;
  }, [selectedServices]);

  // Reset questions loaded when questions change
  useEffect(() => {
    console.log("Questions changed, resetting questionsLoaded");
    setQuestionsLoaded(false);
  }, [allQuestions.length]); // Use length to avoid infinite re-renders

  // Initialize answers when questions are available
  useEffect(() => {
    if (allQuestions.length > 0 && !questionsLoaded) {
      console.log("Initializing answers for", allQuestions.length, "questions");

      const initialAnswers: { [key: string]: string } = {};

      allQuestions.forEach((_, index) => {
        const fieldName = `dynamic_question_${index}`;
        const fieldValue = formData[fieldName];

        if (Array.isArray(fieldValue)) {
          initialAnswers[fieldName] = fieldValue.join(", ");
        } else {
          initialAnswers[fieldName] = (fieldValue as string) || "";
        }
      });

      console.log("Initial answers:", initialAnswers);
      setAnswers(initialAnswers);
      setQuestionsLoaded(true);
    }
  }, [allQuestions, formData, questionsLoaded]);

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

  const handleNext = () => {
    updateFormData(answers);
    console.log("Proceeding to review with answers:", answers);
    nextStep();
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Let&apos;s get more details</h2>

      {/* Debug info */}
      <div className="text-sm text-gray-500 bg-gray-100 p-2 rounded">
        Debug: Services: {selectedServices.join(", ")} | Questions:{" "}
        {allQuestions.length}
      </div>

      {allQuestions.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">
            Please go back and select at least one service to see relevant
            questions.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {allQuestions.map((question, index) => {
            const fieldName = `dynamic_question_${index}`;
            return (
              <div key={`${question}-${index}`} className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  <span className="text-blue-600">Q{index + 1}:</span>{" "}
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
          disabled={allQuestions.length === 0}
          className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </div>
  );
}
