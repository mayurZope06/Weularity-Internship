"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ThankYouPage() {
  const router = useRouter();
  const [countdown, setCountdown] = useState(10);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          router.push("/");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="mb-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-10 h-10 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Thank You!</h1>
          <p className="text-gray-600">
            Your project inquiry has been submitted successfully.
          </p>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h3 className="font-semibold mb-2">What happens next?</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>✅ Our team will review your requirements</li>
            <li>✅ We'll prepare a detailed proposal</li>
            <li>✅ You'll receive an email within 24 hours</li>
            <li>✅ We'll schedule a consultation call</li>
          </ul>
        </div>

        <div className="space-y-4">
          <p className="text-sm text-gray-500">
            Redirecting to homepage in {countdown} seconds...
          </p>

          <div className="flex gap-3">
            <button
              onClick={() => router.push("/")}
              className="flex-1 bg-black text-white py-2 px-4 rounded-lg hover:bg-gray-800"
            >
              Back to Home
            </button>
            <button
              onClick={() => router.push("/get-started")}
              className="flex-1 border border-gray-300 py-2 px-4 rounded-lg hover:bg-gray-50"
            >
              Submit Another
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
