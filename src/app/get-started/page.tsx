// src/app/get-started/page.tsx

import MultiStepForm from "./components/MultiStepForm";

export default function GetStartedPage() {
  return (
    <main className="min-h-screen bg-white px-4 py-12 md:px-8 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-light mb-8 text-center">
          Let’s Get Started With Your Project
        </h1>
        <p className="text-center text-gray-500 max-w-xl mx-auto mb-12">
          Tell us a bit about your business and what youre looking for — well
          handle the rest.
        </p>
        <MultiStepForm />
      </div>
    </main>
  );
}
