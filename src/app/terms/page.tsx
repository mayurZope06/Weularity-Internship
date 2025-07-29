import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service - Weularity Digital Agency India",
  description:
    "Terms of service for Weularity digital agency. Review our service terms and conditions.",
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-black text-white py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-light mb-8">Terms of Service</h1>
          {/* Your terms content */}
        </div>
      </div>
    </div>
  );
}
