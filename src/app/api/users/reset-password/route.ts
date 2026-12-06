
import User from "@/models/user.models";
import { ConnectionTODB } from "@/config/Db";
import { NextRequest, NextResponse } from "next/server";
import { createHash } from "crypto";
import bcrypt from "bcryptjs";

export async function POST(request: NextRequest) {
  try {
    await ConnectionTODB();

    const { newPassword } = await request.json();

    // Validate new password
    if (
      typeof newPassword !== "string" ||
      newPassword.length < 8
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Password must contain at least 8 characters.",
        },
        { status: 400 }
      );
    }

    // Get reset authorization from HTTP-only cookie
    const resetSession = request.cookies.get(
      "passwordResetToken"
    )?.value;

    if (!resetSession) {
      return NextResponse.json(
        {
          success: false,
          message: "Password reset session is missing or expired.",
        },
        { status: 401 }
      );
    }

    // Hash authorization token
    const resetSessionHash = createHash("sha256")
      .update(resetSession)
      .digest("hex");

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 12);

    // Atomically update password and consume reset authorization
    const user = await User.findOneAndUpdate(
      {
        resetPasswordSession: resetSessionHash,
        resetPasswordSessionExpiry: { $gt: new Date() },
      },
      {
        $set: {
          password: hashedPassword,
        },
        $unset: {
          resetPasswordSession: 1,
          resetPasswordSessionExpiry: 1,
        },
      },
      { new: true }
    );

    if (!user) {
      const response = NextResponse.json(
        {
          success: false,
          message: "Invalid or expired password reset session.",
        },
        { status: 401 }
      );

      response.cookies.delete("passwordResetToken");

      return response;
    }

    const response = NextResponse.json(
      {
        success: true,
        message: "Password reset successfully. Please login with your new password.",
      },
      { status: 200 }
    );

    response.cookies.delete("passwordResetToken");

    return response;

  } catch (error: unknown) {
    console.error("Reset password error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to reset password. Please try again.",
      },
      { status: 500 }
    );
  }
}
