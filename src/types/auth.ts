
 // ==================== USER INTERFACE ====================

export interface IUser {
  _id: string;
  name: string;
  email: string;
  image?: string;
  isEmailVerified?: boolean;
}

// ==================== AUTH STATE ====================

export interface AuthState {
  user: IUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isInitialized: boolean;
  error: string | null;
  successMessage: string | null;
  pendingEmail: string | null;
  requiresOtp: boolean;
}

// ==================== REGISTER ====================

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

// ==================== LOGIN ====================

export interface LoginPayload {
  email: string;
  password: string;
}

// ==================== EMAIL VERIFICATION ====================

export interface VerifyEmailPayload {
  email: string;
  otp: string;
}

// ==================== FORGOT PASSWORD ====================

export interface ForgotPasswordPayload {
  email: string;
}

// ==================== VERIFY RESET OTP ====================

export interface VerifyResetOtpPayload {
  email: string;
  otp: string;
}

// ==================== RESET PASSWORD ====================

export interface ResetPasswordPayload {
  newPassword: string;
}

// ==================== UPDATE PROFILE ====================

export interface UpdateProfilePayload {
  name: string;
  image?: string;
}

// ==================== AUTH RESPONSE ====================

export interface AuthResponse {
  success?: boolean;
  message: string;
  user?: IUser;
}

// ==================== LOGIN RESPONSE ====================

export interface LoginResponse extends AuthResponse {
  requiresOtp?: boolean;
  email?: string;
}

// ==================== USER PROFILE RESPONSE ====================

export interface UserProfileResponse extends AuthResponse {
  user: IUser;
}

// ==================== LOGOUT RESPONSE ====================

export interface LogoutResponse {
  success: boolean;
  message: string;
}
