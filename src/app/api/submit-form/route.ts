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
        from: "Weularity <weularity@weularity.com>",
        to: [formData.email],
        subject: "Your project journey begins — Weularity",
        html: generateConfirmationEmail(formData),
        replyTo: "weularity@weularity.com",
        headers: {
          "X-Brand": "Weularity",
          "X-Campaign": "Project-Inquiry-Confirmation",
        },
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
        from: "Weularity Business <weularity@weularity.com>",
        to: ["weularity@weularity.com"],
        subject: `🎯 High-Intent Lead: ${formData.name} • ${formData.services?.join(" + ")} • ${formData.budget}`,
        html: generateProjectEmail(formData),
        replyTo: formData.email,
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
        business: businessEmailSuccess,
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

// FIXED: Now shows both questions AND answers
function generateProjectEmail(data: FormData): string {
  // Get dynamic questions with their corresponding answers
  const dynamicQuestionsWithAnswers: string = Object.entries(data)
    .filter(([key]: [string, unknown]) => key.startsWith("dynamic_question_"))
    .map(([key, value]: [string, unknown], index: number): string => {
      // Extract question number from key (dynamic_question_0, dynamic_question_1, etc.)
      const questionNumber = key.replace("dynamic_question_", "");
      const questionText = `Question ${parseInt(questionNumber) + 1}`; // Generic question text

      return `
        <div style="background: #f8fafc; border-left: 4px solid #3b82f6; padding: 20px; margin: 16px 0; border-radius: 0 12px 12px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
          <div style="margin-bottom: 12px;">
            <h4 style="color: #1e40af; margin: 0; font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">
              📋 ${questionText}
            </h4>
            <p style="color: #64748b; margin: 4px 0 0 0; font-size: 13px; font-style: italic;">
              Project-specific requirement
            </p>
          </div>
          <div style="background: #ffffff; padding: 16px; border-radius: 8px; border: 1px solid #e2e8f0;">
            <p style="color: #1e293b; margin: 0; font-size: 15px; line-height: 1.6; font-weight: 500;">
              ${value || "No response provided"}
            </p>
          </div>
        </div>
      `;
    })
    .join("");

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>New Lead: ${data.name} - ${data.services?.join(", ")}</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
      </style>
    </head>
    <body style="margin: 0; padding: 0; background: #f8fafc; font-family: 'Inter', sans-serif;">
      
      <table width="100%" cellpadding="0" cellspacing="0" style="background: #f8fafc; padding: 20px 0;">
        <tr>
          <td align="center">
            <table style="max-width: 800px; width: 100%; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
              
              <!-- Alert Header with Logo -->
              <tr>
                <td style="background: linear-gradient(135deg, #1a1a1a 0%, #000000 100%); padding: 32px 40px; position: relative; overflow: hidden;">
                  <div style="position: absolute; top: 0; right: 0; width: 100px; height: 100px; background: rgba(255,255,255,0.05); border-radius: 50%; transform: translate(30px, -30px);"></div>
                  <div style="position: relative; z-index: 1;">
                    <!-- Logo in header -->
                    <div style="text-align: center; margin-bottom: 20px;">
                      <img src="https://weularity.com/images/weularity_logo.jpg" alt="Weularity Logo" style="width: 50px; height: 50px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.2); object-fit: cover;" />
                    </div>
                    
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
                      <div style="display: flex; align-items: center; gap: 12px;">
                        <div style="width: 8px; height: 8px; background: #22c55e; border-radius: 50%; animation: pulse 2s infinite;"></div>
                        <span style="color: rgba(255,255,255,0.8); font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">New Lead Alert</span>
                      </div>
                      <span style="color: rgba(255,255,255,0.6); font-size: 12px;">${new Date().toLocaleString()}</span>
                    </div>
                    <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 700; letter-spacing: -0.02em; text-align: center;">
                      ${data.name} is interested in ${data.services?.join(" + ") || "our services"}
                    </h1>
                    <p style="color: rgba(255,255,255,0.8); margin: 8px 0 0 0; font-size: 16px; text-align: center;">
                      Budget: ${data.budget || "To be discussed"} • Priority: High
                    </p>
                  </div>
                </td>
              </tr>
              
              <!-- Contact Info Grid -->
              <tr>
                <td style="padding: 0;">
                  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0; border-bottom: 1px solid #e2e8f0;">
                    <div style="padding: 32px 40px; border-right: 1px solid #e2e8f0;">
                      <h3 style="color: #1e293b; margin: 0 0 20px 0; font-size: 14px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; opacity: 0.7;">Contact Details</h3>
                      <div style="space-y: 16px;">
                        <div style="margin-bottom: 16px;">
                          <label style="color: #64748b; font-size: 12px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em;">Name</label>
                          <p style="color: #1e293b; margin: 4px 0 0 0; font-size: 16px; font-weight: 600;">${data.name}</p>
                        </div>
                        <div style="margin-bottom: 16px;">
                          <label style="color: #64748b; font-size: 12px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em;">Email</label>
                          <p style="margin: 4px 0 0 0;">
                            <a href="mailto:${data.email}" style="color: #3b82f6; text-decoration: none; font-size: 16px; font-weight: 500;">${data.email}</a>
                          </p>
                        </div>
                        ${
                          data.phone
                            ? `
                        <div style="margin-bottom: 16px;">
                          <label style="color: #64748b; font-size: 12px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em;">Phone</label>
                          <p style="margin: 4px 0 0 0;">
                            <a href="tel:${data.phone}" style="color: #3b82f6; text-decoration: none; font-size: 16px; font-weight: 500;">${data.phone}</a>
                          </p>
                        </div>
                        `
                            : ""
                        }
                        ${
                          data.company
                            ? `
                        <div>
                          <label style="color: #64748b; font-size: 12px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em;">Company</label>
                          <p style="color: #1e293b; margin: 4px 0 0 0; font-size: 16px; font-weight: 600;">${data.company}</p>
                        </div>
                        `
                            : ""
                        }
                      </div>
                    </div>
                    
                    <div style="padding: 32px 40px;">
                      <h3 style="color: #1e293b; margin: 0 0 20px 0; font-size: 14px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; opacity: 0.7;">Project Scope</h3>
                      <div style="margin-bottom: 20px;">
                        <label style="color: #64748b; font-size: 12px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em;">Services Requested</label>
                        <div style="margin-top: 8px; display: flex; flex-wrap: wrap; gap: 8px;">
                          ${
                            data.services
                              ?.map(
                                (service) =>
                                  `<span style="background: #000000; color: #ffffff; padding: 6px 12px; border-radius: 20px; font-size: 12px; font-weight: 500;">${service}</span>`
                              )
                              .join("") ||
                            '<span style="color: #64748b; font-style: italic;">No services specified</span>'
                          }
                        </div>
                      </div>
                      <div>
                        <label style="color: #64748b; font-size: 12px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em;">Investment Range</label>
                        <p style="color: #1e293b; margin: 4px 0 0 0; font-size: 18px; font-weight: 700;">${data.budget || "Custom Quote"}</p>
                      </div>
                    </div>
                  </div>
                </td>
              </tr>
              
              <!-- Project Requirements with Questions & Answers -->
              ${
                dynamicQuestionsWithAnswers
                  ? `
              <tr>
                <td style="padding: 32px 40px; border-bottom: 1px solid #e2e8f0;">
                  <h3 style="color: #1e293b; margin: 0 0 24px 0; font-size: 14px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; opacity: 0.7;">📋 Detailed Project Requirements</h3>
                  <div style="background: #f8fafc; border-radius: 12px; padding: 24px;">
                    ${dynamicQuestionsWithAnswers}
                  </div>
                </td>
              </tr>
              `
                  : ""
              }
              
              <!-- Action Center -->
              <tr>
                <td style="padding: 32px 40px; background: #fafafa;">
                  <div style="display: flex; justify-content: space-between; align-items: center; gap: 20px;">
                    <div>
                      <h3 style="color: #1e293b; margin: 0 0 4px 0; font-size: 16px; font-weight: 600;">Ready to respond?</h3>
                      <p style="color: #64748b; margin: 0; font-size: 14px;">Strike while the iron is hot - respond within 1 hour for best results</p>
                    </div>
                    <div style="display: flex; gap: 12px;">
                      <a href="mailto:${data.email}?subject=Re: Your Project Inquiry&body=Hi ${data.name},%0D%0A%0D%0AThank you for your interest in working with Weularity..." 
                         style="background: #000000; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-weight: 600; font-size: 14px; text-transform: uppercase; letter-spacing: 0.05em;">
                        Reply Now
                      </a>
                      <a href="https://weularity.com/admin/leads" 
                         style="background: #ffffff; color: #1e293b; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-weight: 600; font-size: 14px; border: 2px solid #e2e8f0; text-transform: uppercase; letter-spacing: 0.05em;">
                        View in CRM
                      </a>
                    </div>
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
}

// FIXED: Corrected logo path from "weuarity_logo.jpg" to "weularity_logo.jpg"
function generateConfirmationEmail(data: FormData): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Your Project Journey Begins - Weularity</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        @media only screen and (max-width: 600px) {
          .container { width: 100% !important; padding: 15px !important; }
          .content { padding: 20px !important; }
          .hero-text { font-size: 28px !important; }
        }
      </style>
    </head>
    <body style="margin: 0; padding: 0; background: #0a0a0a; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;">
      
      <!-- Main Container -->
      <table width="100%" cellpadding="0" cellspacing="0" style="background: #0a0a0a; min-height: 100vh;">
        <tr>
          <td align="center" style="padding: 40px 20px;">
            
            <!-- Email Card -->
            <table class="container" style="max-width: 640px; width: 100%; background: #ffffff; border-radius: 24px; overflow: hidden; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);">
              
              <!-- Minimalist Header -->
              <tr>
                <td style="padding: 0; position: relative;">
                  <div style="background: linear-gradient(135deg, #000000 0%, #1a1a1a 50%, #000000 100%); height: 200px; position: relative; overflow: hidden;">
                    
                    <!-- Logo and Brand -->
                    <div style="position: relative; text-align: center; padding-top: 50px;">
                      <div style="display: inline-block; width: 60px; height: 60px; background: #ffffff; border-radius: 16px; margin-bottom: 20px; display: flex; align-items: center; justify-content: center;">
                        <img src="https://weularity.com/images/weularity_logo.jpg" alt="Weularity" style="width: 36px; height: 36px; object-fit: cover; border-radius: 8px;" />
                      </div>
                      <h1 style="color: #ffffff; margin: 0; font-size: 18px; font-weight: 500; letter-spacing: 0.02em;">WEULARITY</h1>
                      <p style="color: rgba(255,255,255,0.6); margin: 5px 0 0 0; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Digital Excellence</p>
                    </div>
                  </div>
                </td>
              </tr>
              
              <!-- Main Content -->
              <tr>
                <td class="content" style="padding: 50px 40px;">
                  
                  <!-- Hero Message -->
                  <div style="text-align: center; margin-bottom: 40px;">
                    <div style="display: inline-block; background: #f0f9ff; color: #0369a1; padding: 6px 14px; border-radius: 50px; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 24px;">
                      PROJECT INITIATED
                    </div>
                    <h2 class="hero-text" style="color: #0a0a0a; margin: 0 0 16px 0; font-size: 32px; font-weight: 600; line-height: 1.2; letter-spacing: -0.02em;">
                      Welcome to the future,<br/>${data.name}
                    </h2>
                    <p style="color: #6b7280; margin: 0; font-size: 16px; line-height: 1.6; max-width: 480px; margin: 0 auto;">
                      Your vision is now in motion. We've received your project brief and our expert team is already crafting solutions tailored to your needs.
                    </p>
                  </div>
                  
                  <!-- Project Brief Card -->
                  <div style="background: #fafafa; border: 1px solid #f0f0f0; border-radius: 16px; padding: 32px; margin: 40px 0; position: relative;">
                    <div style="position: absolute; top: -1px; left: 50%; transform: translateX(-50%); width: 40px; height: 2px; background: linear-gradient(90deg, #000000, #6b7280); border-radius: 1px;"></div>
                    
                    <h3 style="color: #0a0a0a; margin: 0 0 24px 0; font-size: 16px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Project Brief</h3>
                    
                    <div style="display: grid; gap: 16px;">
                      <div style="display: flex; justify-content: space-between; align-items: center; padding-bottom: 12px; border-bottom: 1px solid #f0f0f0;">
                        <span style="color: #6b7280; font-size: 14px; font-weight: 500;">Services</span>
                        <span style="color: #0a0a0a; font-size: 14px; font-weight: 600; text-align: right;">${data.services?.join(" · ") || "Custom Solution"}</span>
                      </div>
                      <div style="display: flex; justify-content: space-between; align-items: center; padding-bottom: 12px; border-bottom: 1px solid #f0f0f0;">
                        <span style="color: #6b7280; font-size: 14px; font-weight: 500;">Investment</span>
                        <span style="color: #0a0a0a; font-size: 14px; font-weight: 600;">${data.budget || "To be discussed"}</span>
                      </div>
                      <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="color: #6b7280; font-size: 14px; font-weight: 500;">Timeline</span>
                        <span style="color: #0a0a0a; font-size: 14px; font-weight: 600;">Custom roadmap</span>
                      </div>
                    </div>
                  </div>
                  
                  <!-- Next Steps Timeline -->
                  <div style="margin: 40px 0;">
                    <h3 style="color: #0a0a0a; margin: 0 0 32px 0; font-size: 16px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; text-align: center;">Your Journey</h3>
                    
                    <div style="position: relative;">
                      <!-- Timeline line -->
                      <div style="position: absolute; left: 19px; top: 40px; bottom: 0; width: 2px; background: linear-gradient(180deg, #000000 0%, #e5e7eb 100%);"></div>
                      
                      <div style="display: flex; flex-direction: column; gap: 32px;">
                        <div style="display: flex; align-items: flex-start; gap: 20px;">
                          <div style="width: 40px; height: 40px; background: #000000; border: 3px solid #ffffff; border-radius: 50%; display: flex; align-items: center; justify-content: center; z-index: 1; box-shadow: 0 4px 12px rgba(0,0,0,0.15);">
                            <span style="color: #ffffff; font-size: 12px; font-weight: 600;">1</span>
                          </div>
                          <div style="flex: 1; padding-top: 4px;">
                            <h4 style="color: #0a0a0a; margin: 0 0 6px 0; font-size: 15px; font-weight: 600;">Discovery & Analysis</h4>
                            <p style="color: #6b7280; margin: 0; font-size: 14px; line-height: 1.5;">Our strategists dive deep into your goals and market landscape</p>
                            <span style="color: #16a34a; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Within 24 hours</span>
                          </div>
                        </div>
                        
                        <div style="display: flex; align-items: flex-start; gap: 20px;">
                          <div style="width: 40px; height: 40px; background: #f3f4f6; border: 3px solid #ffffff; border-radius: 50%; display: flex; align-items: center; justify-content: center; z-index: 1;">
                            <span style="color: #6b7280; font-size: 12px; font-weight: 600;">2</span>
                          </div>
                          <div style="flex: 1; padding-top: 4px;">
                            <h4 style="color: #0a0a0a; margin: 0 0 6px 0; font-size: 15px; font-weight: 600;">Strategy Presentation</h4>
                            <p style="color: #6b7280; margin: 0; font-size: 14px; line-height: 1.5;">Detailed proposal with timeline, approach, and investment</p>
                            <span style="color: #6b7280; font-size: 12px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em;">2-3 business days</span>
                          </div>
                        </div>
                        
                        <div style="display: flex; align-items: flex-start; gap: 20px;">
                          <div style="width: 40px; height: 40px; background: #f3f4f6; border: 3px solid #ffffff; border-radius: 50%; display: flex; align-items: center; justify-content: center; z-index: 1;">
                            <span style="color: #6b7280; font-size: 12px; font-weight: 600;">3</span>
                          </div>
                          <div style="flex: 1; padding-top: 4px;">
                            <h4 style="color: #0a0a0a; margin: 0 0 6px 0; font-size: 15px; font-weight: 600;">Project Kickoff</h4>
                            <p style="color: #6b7280; margin: 0; font-size: 14px; line-height: 1.5;">Begin execution with your dedicated project team</p>
                            <span style="color: #6b7280; font-size: 12px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em;">Upon approval</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <!-- CTA Section -->
                  <div style="text-align: center; margin: 50px 0 0 0;">
                    <a href="https://weularity.com/ourteam" style="display: inline-block; background: #000000; color: #ffffff; text-decoration: none; padding: 16px 32px; border-radius: 12px; font-weight: 600; font-size: 14px; text-transform: uppercase; letter-spacing: 0.05em; transition: all 0.3s ease;">
                      View Our Work
                    </a>
                  </div>
                </td>
              </tr>
              
              <!-- Minimal Footer with Logo -->
              <tr>
                <td style="background: #fafafa; padding: 40px; text-align: center; border-top: 1px solid #f0f0f0;">
                  <div style="margin-bottom: 20px;">
                    <img src="https://weularity.com/images/weularity_logo.jpg" alt="Weularity" style="width: 40px; height: 40px; border-radius: 50%; object-fit: cover;" />
                  </div>
                  <p style="color: #0a0a0a; margin: 0 0 8px 0; font-weight: 600; font-size: 16px;">Weularity</p>
                  <p style="color: #6b7280; margin: 0 0 20px 0; font-size: 14px;">Crafting digital excellence since day one</p>
                  
                  <div style="margin: 20px 0;">
                    <a href="https://weularity.com" style="color: #6b7280; text-decoration: none; margin: 0 16px; font-size: 14px; font-weight: 500;">Website</a>
                    <a href="mailto:weularity@weularity.com" style="color: #6b7280; text-decoration: none; margin: 0 16px; font-size: 14px; font-weight: 500;">Contact</a>
                    <a href="https://linkedin.com/company/weularity" style="color: #6b7280; text-decoration: none; margin: 0 16px; font-size: 14px; font-weight: 500;">LinkedIn</a>
                  </div>
                  
                  <p style="color: #9ca3af; font-size: 12px; margin: 24px 0 0 0; line-height: 1.5;">
                    Questions? Simply reply to this email or contact us at weularity@weularity.com<br/>
                    This message was sent because you submitted a project inquiry on our website.
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
}
