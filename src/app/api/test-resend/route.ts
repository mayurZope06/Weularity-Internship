import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function GET() {
  try {
    console.log("🔍 Testing Resend API Key...");
    console.log("API Key exists:", !!process.env.RESEND_API_KEY);
    console.log(
      "API Key starts with:",
      process.env.RESEND_API_KEY?.substring(0, 10)
    );

    const resend = new Resend(process.env.RESEND_API_KEY);

    const result = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: ["delivered@resend.dev"], // Resend's test email
      subject: "🧪 API Key Test",
      text: "Your API key is working correctly!",
    });

    console.log("✅ Test email sent:", result);

    return NextResponse.json({
      success: true,
      emailId: result.data?.id,
      message: "API key is working!",
    });
  } catch (error) {
    console.error("❌ API key test failed:", error);

    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
