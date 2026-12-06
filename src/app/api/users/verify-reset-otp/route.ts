
import User from "@/models/user.models";
import { ConnectionTODB } from "@/config/Db";
import { NextRequest, NextResponse } from "next/server";
import { createHash, randomBytes } from "crypto";

export async function POST(request: NextRequest) {
  try {
    await ConnectionTODB();

    const { email, otp } = await request.json();

    if (
      typeof email !== "string" ||
      typeof otp !== "string" ||
      !email.trim() ||
      !/^\d{6}$/.test(otp)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Valid email and six-digit OTP are required.",
        },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    const otpHash = createHash("sha256")
      .update(otp)
      .digest("hex");

    // Generate a temporary reset authorization token
    const resetSession = randomBytes(32).toString("hex");

    const resetSessionHash = createHash("sha256")
      .update(resetSession)
      .digest("hex");

    const resetSessionExpiry = new Date(
      Date.now() + 10 * 60 * 1000
    );

    // Atomically consume OTP and create reset authorization
    const user = await User.findOneAndUpdate(
      {
        email: normalizedEmail,
        forgotPasswordToken: otpHash,
        forgotPasswordExpiry: { $gt: new Date() },
      },
      {
        $unset: {
          forgotPasswordToken: 1,
          forgotPasswordExpiry: 1,
        },
        $set: {
          resetPasswordSession: resetSessionHash,
          resetPasswordSessionExpiry: resetSessionExpiry,
        },
      },
      { new: true }
    );

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid or expired OTP.",
        },
        { status: 400 }
      );
    }

    const response = NextResponse.json(
      {
        success: true,
        message: "OTP verified. You can now reset your password.",
      },
      { status: 200 }
    );

    // Keep authorization in an HTTP-only cookie
    response.cookies.set("passwordResetToken", resetSession, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/api/users/reset-password",
      maxAge: 10 * 60,
    });

    return response;

  } catch (error: unknown) {
    console.error("Verify reset OTP error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to verify OTP. Please try again.",
      },
      { status: 500 }
    );
  }
}
