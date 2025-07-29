import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - Weularity Digital Agency India",
  description:
    "Privacy policy for Weularity digital agency services. Learn how we protect your data and respect your privacy.",
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-black text-white py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-light mb-8">Privacy Policy</h1>
          {/* Your privacy policy content */}
        </div>
      </div>
    </div>
  );
}
