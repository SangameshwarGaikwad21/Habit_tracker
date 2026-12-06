
import User from "@/models/user.models";
import { ConnectionTODB } from "@/config/Db";
import { NextRequest, NextResponse } from "next/server";
import { randomInt, createHash } from "crypto";
import { sendVerificationEmail } from "@/helpers/sendVerification";

export async function POST(request: NextRequest) {
  try {
    await ConnectionTODB();

    const { email } = await request.json();

    // Validate email
    if (typeof email !== "string" || !email.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Email is required.",
        },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Find user
    const user = await User.findOne({
      email: normalizedEmail,
    });

    // Use the same response whether the account exists or not
    const genericResponse = {
      success: true,
      message:
        "If an account exists with this email, a password reset code will be sent.",
    };

    if (!user) {
      return NextResponse.json(genericResponse, { status: 200 });
    }

    // Generate a secure six-digit reset OTP
    const resetOtp = randomInt(100000, 1000000).toString();

    // Hash OTP before storing it
    const forgotPasswordToken = createHash("sha256")
      .update(resetOtp)
      .digest("hex");

    // OTP expires after 10 minutes
    const forgotPasswordExpiry = new Date(
      Date.now() + 10 * 60 * 1000
    );

    user.forgotPasswordToken = forgotPasswordToken;
    user.forgotPasswordExpiry = forgotPasswordExpiry;

    await user.save();

    // Send reset OTP
    const emailResponse = await sendVerificationEmail(
      user.email,
      user.username,
      resetOtp,
      "Habit Tracker - Password Reset OTP"
    );

    if (!emailResponse.success) {
      // Clear reset OTP if email sending fails
      await User.updateOne(
        {
          _id: user._id,
          forgotPasswordToken,
        },
        {
          $unset: {
            forgotPasswordToken: 1,
            forgotPasswordExpiry: 1,
          },
        }
      );

      console.error(
        "Password reset email delivery failed:",
        emailResponse.message
      );
    }

    return NextResponse.json(genericResponse, {
      status: 200,
    });

  } catch (error: unknown) {
    console.error("Forgot password error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to process your request. Please try again.",
      },
      { status: 500 }
    );
  }
}
