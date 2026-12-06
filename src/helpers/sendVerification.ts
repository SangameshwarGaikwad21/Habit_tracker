
import { resend } from "@/config/resend";
import VerificationEmail from "../../emails/emailVerification";

interface ApiResponse {
  success: boolean;
  message: string;
}

export async function sendVerificationEmail(
  email: string,
  username: string,
  verifyCode: string,
  subject = "Habit Tracker - Email Verification Code"
): Promise<ApiResponse> {
  try {
    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL!,
      to: email,
      subject,
      react: VerificationEmail({
        username,
        otp: verifyCode,
      }),
    });

    if (error) {
      console.error("Resend error:", error);

      return {
        success: false,
        message: "Failed to send email.",
      };
    }

    console.log("Email sent:", data?.id);

    return {
      success: true,
      message: "Email sent successfully.",
    };
  } catch (error) {
    console.error("Email sending error:", error);

    return {
      success: false,
      message: "Failed to send email.",
    };
  }
}
