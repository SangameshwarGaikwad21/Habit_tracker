
import mongoose, { Schema } from "mongoose";

export const userSchema = new Schema(
  {
    username: {
      type: String,
      required: [true, "Username is required"],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: [true, "Password is required"],
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    isAdmin: {
      type: Boolean,
      default: false,
    },

    // Email verification
    verificationToken: {
      type: String,
    },

    verificationTokenExpiry: {
      type: Date,
    },

    // Legacy login OTP fields
    // Remove after updating dependent APIs
    loginOtpHash: {
      type: String,
    },

    loginOtpExpiry: {
      type: Date,
    },

    // Forgot password OTP
    forgotPasswordToken: {
      type: String,
    },

    forgotPasswordExpiry: {
      type: Date,
    },

    // Temporary password reset authorization
    resetPasswordSession: {
      type: String,
    },

    resetPasswordSessionExpiry: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

const User =
  mongoose.models.users ||
  mongoose.model("users", userSchema);

export default User;
