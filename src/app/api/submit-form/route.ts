import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// Define proper interfaces for type safety
interface FormData {
  name?: string;
  email: string;
  phone?: string;
  company?: string;
  services?: string[];
  budget?: string;
  [key: string]: unknown; // For dynamic questions
}

// Remove this unused interface to eliminate the warning
// interface DynamicQuestion {
//   key: string;
//   value: unknown;
// }

export async function POST(request: NextRequest) {
  console.log("🚀 Form submission started");

  try {
    const formData: FormData = await request.json();
    console.log("📋 Form data received:", {
      name: formData.name,
      email: formData.email,
      services: formData.services,
    });

    let userEmailSuccess = false;
    let businessEmailSuccess = false;

    // Send confirmation email to user
    console.log("📧 Sending confirmation email to user...");
    try {
      const userEmail = await resend.emails.send({
        from: "noreply@weularity.com",
        to: [formData.email],
        subject: "✅ Thank you for your project inquiry!",
        html: generateConfirmationEmail(formData),
      });

      if (userEmail.data?.id) {
        console.log("✅ User email sent successfully:", userEmail.data.id);
        userEmailSuccess = true;
      } else {
        console.log("⚠️ User email response:", userEmail);
        console.log("❌ User email failed - no email ID returned");
      }
    } catch (userError) {
      console.error("❌ User email error details:", userError);
      console.error(
        "❌ User email error message:",
        (userError as Error).message
      );
    }

    // Send notification email to Weularity
    console.log("📧 Sending notification to Weularity...");
    try {
      const businessEmail = await resend.emails.send({
        from: "noreply@weularity.com",
        to: ["weularity@weularity.com"],
        subject: `🚀 New Project Inquiry from ${formData.name}`,
        html: generateProjectEmail(formData),
      });

      if (businessEmail.data?.id) {
        console.log(
          "✅ Business email sent successfully:",
          businessEmail.data.id
        );
        businessEmailSuccess = true;
      } else {
        console.log("⚠️ Business email response:", businessEmail);
        console.log("❌ Business email failed - no email ID returned");
      }
    } catch (businessError) {
      console.error("❌ Business email error details:", businessError);
      console.error(
        "❌ Business email error message:",
        (businessError as Error).message
      );
    }

    console.log("📊 Email Summary:", {
      userEmailSuccess,
      businessEmailSuccess,
    });

    return NextResponse.json({
      success: true,
      message: "Form submitted",
      emailStatus: {
        userEmail: userEmailSuccess,
        businessEmail: businessEmailSuccess,
      },
    });
  } catch (error) {
    console.error("💥 Form submission error:", error);
    return NextResponse.json(
      {
        error: "Form submission failed",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

// Fixed: Removed problematic type predicate
function generateProjectEmail(data: FormData): string {
  // Fixed: Simplified filter without type predicate that was causing compilation error
  const dynamicQuestions: string = Object.entries(data)
    .filter(([key]: [string, unknown]) => key.startsWith("dynamic_question_"))
    .map(
      ([, value]: [string, unknown]): string =>
        `<p><strong>Answer:</strong> ${value}</p>`
    )
    .join("");

  return `
    <!DOCTYPE html>
    <html>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #2c3e50;">🚀 New Project Inquiry</h2>
          
          <h3>👤 Contact Information</h3>
          <div style="background: #f8f9fa; padding: 15px; border-radius: 5px; margin-bottom: 20px;">
            <p><strong>Name:</strong> ${data.name || "Not provided"}</p>
            <p><strong>Email:</strong> ${data.email || "Not provided"}</p>
            <p><strong>Phone:</strong> ${data.phone || "Not provided"}</p>
            <p><strong>Company:</strong> ${data.company || "Not provided"}</p>
          </div>
          
          <h3>💼 Project Details</h3>
          <div style="background: #f8f9fa; padding: 15px; border-radius: 5px; margin-bottom: 20px;">
            <p><strong>Services:</strong> ${data.services?.join(", ") || "None specified"}</p>
            <p><strong>Budget:</strong> ${data.budget || "Not specified"}</p>
          </div>
          
          <h3>📝 Project Requirements</h3>
          <div style="background: #f8f9fa; padding: 15px; border-radius: 5px;">
            ${dynamicQuestions || "<p>No additional requirements provided.</p>"}
          </div>
          
          <p style="color: #7f8c8d; font-size: 12px; margin-top: 30px;">
            <em>Submitted at: ${new Date().toLocaleString()}</em>
          </p>
        </div>
      </body>
    </html>
  `;
}

// Fixed: Replaced 'any' with proper FormData interface
function generateConfirmationEmail(data: FormData): string {
  return `
    <!DOCTYPE html>
    <html>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #27ae60;">✅ Thank you for your inquiry, ${data.name}!</h2>
          
          <p>We've received your project details and will get back to you within 24 hours.</p>
          
          <div style="background: #e8f5e8; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <h3 style="margin-top: 0;">📋 Your Submitted Information:</h3>
            <p><strong>Services Requested:</strong> ${data.services?.join(", ") || "None specified"}</p>
            <p><strong>Budget Range:</strong> ${data.budget || "Not specified"}</p>
          </div>
          
          <div style="background: #f8f9fa; padding: 15px; border-radius: 5px;">
            <h4>What happens next?</h4>
            <ul>
              <li>📊 Our team will review your requirements</li>
              <li>💡 We'll prepare a detailed proposal</li>
              <li>📞 We'll schedule a consultation call</li>
              <li>📧 You'll receive our response within 24 hours</li>
            </ul>
          </div>
          
          <p style="margin-top: 30px;">
            Best regards,<br>
            <strong>Weularity Team</strong>
          </p>
        </div>
      </body>
    </html>
  `;
}
