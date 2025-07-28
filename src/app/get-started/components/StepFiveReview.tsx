"use client";

import { useState } from "react";
import { FormData } from "./MultiStepForm";
import { serviceQuestions } from "../data/questions";

interface Props {
  formData: FormData;
  prevStep: () => void;
  onSubmit: (data: FormData) => Promise<void>; // This was missing!
}

export default function StepFiveReview({
  formData,
  prevStep,
  onSubmit,
}: Props) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const selectedServices = formData.services || [];

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await onSubmit(formData);
    } catch (error) {
      setSubmitError("Something went wrong. Please try again.");
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Function to get questions and answers for a specific service
  const getServiceQuestionsAndAnswers = (service: string) => {
    const questions = serviceQuestions[service] || [];
    const serviceSpecificQuestions = selectedServices.flatMap(
      (s) => serviceQuestions[s] || []
    );

    return questions.map((question) => {
      const questionIndex = serviceSpecificQuestions.indexOf(question);
      return {
        question,
        answer:
          formData[`dynamic_question_${questionIndex}`] || "No answer provided",
      };
    });
  };

  // Get universal questions and answers
  const getUniversalQuestionsAndAnswers = () => {
    const serviceSpecificQuestions = selectedServices.flatMap(
      (service) => serviceQuestions[service] || []
    );
    const universalQuestions = serviceQuestions["universal"] || [];

    return universalQuestions.map((question) => {
      const questionIndex =
        serviceSpecificQuestions.length + universalQuestions.indexOf(question);
      return {
        question,
        answer:
          formData[`dynamic_question_${questionIndex}`] || "No answer provided",
      };
    });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Review Your Details</h2>

      {/* Basic Information */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="text-lg font-medium mb-3">Contact Information</h3>
        <div className="space-y-2 text-sm">
          <p>
            <strong>Name:</strong> {formData.name || "Not provided"}
          </p>
          <p>
            <strong>Email:</strong> {formData.email || "Not provided"}
          </p>
          <p>
            <strong>Phone:</strong> {formData.phone || "Not provided"}
          </p>
          <p>
            <strong>Company:</strong> {formData.company || "Not provided"}
          </p>
        </div>
      </div>

      {/* Services and Budget */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="text-lg font-medium mb-3">Project Details</h3>
        <div className="space-y-2 text-sm">
          <p>
            <strong>Services Selected:</strong>{" "}
            {selectedServices.length > 0
              ? selectedServices.join(", ")
              : "None selected"}
          </p>
          <p>
            <strong>Budget:</strong> {formData.budget || "Not specified"}
          </p>
        </div>
      </div>

      {/* Service-specific Questions */}
      {selectedServices.map((service) => {
        const questionsAndAnswers = getServiceQuestionsAndAnswers(service);
        if (questionsAndAnswers.length === 0) return null;

        return (
          <div key={service} className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-medium mb-3 capitalize">
              {service.replace("-", " ")} Requirements
            </h3>
            <div className="space-y-3">
              {questionsAndAnswers.map((item, index) => (
                <div
                  key={index}
                  className="border-b border-gray-200 pb-2 last:border-b-0"
                >
                  <p className="text-sm font-medium text-gray-700 mb-1">
                    {item.question}
                  </p>
                  <p className="text-sm text-gray-600 bg-white p-2 rounded border">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {/* Universal Questions */}
      {(() => {
        const universalQA = getUniversalQuestionsAndAnswers();
        if (universalQA.length === 0) return null;

        return (
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-medium mb-3">General Requirements</h3>
            <div className="space-y-3">
              {universalQA.map((item, index) => (
                <div
                  key={index}
                  className="border-b border-gray-200 pb-2 last:border-b-0"
                >
                  <p className="text-sm font-medium text-gray-700 mb-1">
                    {item.question}
                  </p>
                  <p className="text-sm text-gray-600 bg-white p-2 rounded border">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );
      })()}

      {/* Error Message */}
      {submitError && (
        <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
          <p className="text-red-600 text-sm">{submitError}</p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-between mt-6 pt-4 border-t">
        <button
          onClick={prevStep}
          disabled={isSubmitting}
          className="bg-gray-200 text-black px-6 py-2 rounded-md hover:bg-gray-300 transition-colors disabled:opacity-50"
        >
          Back
        </button>

        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition-colors disabled:opacity-50 flex items-center gap-2"
        >
          {isSubmitting ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Submitting...
            </>
          ) : (
            "Confirm & Submit"
          )}
        </button>
      </div>
    </div>
  );
}
