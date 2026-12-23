
import jwt from "jsonwebtoken";

import User from "@/models/user.models";
import { ConnectionTODB } from "@/config/Db";

interface TokenPayload {
  userId: string;
}

export async function getCurrentUser(token?: string) {
  try {
    if (!token) return null;

    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET is missing");
    }

    const decoded = jwt.verify(token, secret) as TokenPayload;

    if (!decoded.userId) return null;

    await ConnectionTODB();

    const user = await User.findById(decoded.userId).select(
      "-password -loginOtpHash -loginOtpExpiry -verificationToken -verificationTokenExpiry -forgotPasswordToken -forgotPasswordExpiry"
    );

    return user;
  } catch (error) {
    console.error("Get current user error:", error);
    return null;
  }
}
