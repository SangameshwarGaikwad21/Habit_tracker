
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "@/lib/axios";
import type { AxiosError } from "axios";
import { toast } from "sonner";

// ==================== INTERFACES ====================

interface RegisterPayload {
  username: string;
  email: string;
  password: string;
}

interface LoginPayload {
  email: string;
  password: string;
}

interface ForgotPasswordPayload {
  email: string;
}

interface ResetPasswordPayload {
  newPassword: string;
}

interface UpdateProfilePayload {
  username: string;
}

interface RegisteredUser {
  id: string;
  username: string;
  email: string;
  isVerified: boolean;
}

interface RegisterResponse {
  success: boolean;
  message: string;
  user: RegisteredUser;
}

interface LoginResponse {
  success: boolean;
  requiresOtp: boolean;
  message: string;
  email: string;
}

interface UserProfileResponse {
  success: boolean;
  message: string;
  user: RegisteredUser;
}

interface AuthMessageResponse {
  success: boolean;
  message: string;
}

interface AuthState {
  user: RegisteredUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  successMessage: string | null;
  pendingEmail: string | null;
  requiresOtp: boolean;
}

// ==================== INITIAL STATE ====================

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  successMessage: null,
  pendingEmail: null,
  requiresOtp: false,
};

// ==================== REGISTER USER ====================

export const registerUser = createAsyncThunk<
  RegisterResponse,
  RegisterPayload,
  { rejectValue: string }
>(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await axios.post<RegisterResponse>(
        "/users/signup",
        userData
      );

      if (!response.data.success) {
        const message =
          response.data.message || "Registration failed.";

        toast.error(message);
        return rejectWithValue(message);
      }

      toast.success("Account created successfully!");

      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>;

      const message =
        axiosError.response?.data?.message ||
        "Unable to create your account. Please try again.";

      toast.error(message);

      return rejectWithValue(message);
    }
  }
);

// ==================== LOGIN USER ====================

export const loginUser = createAsyncThunk<
  LoginResponse,
  LoginPayload,
  { rejectValue: string }
>(
  "auth/login",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await axios.post<LoginResponse>(
        "/users/login",
        userData
      );

      if (!response.data.success) {
        const message = response.data.message || "Login failed.";

        toast.error(message);
        return rejectWithValue(message);
      }

      toast.success("Login Successfully");

      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>;

      const message =
        axiosError.response?.data?.message ||
        "Invalid email or password. Please try again.";

      toast.error(message);

      return rejectWithValue(message);
    }
  }
);

// ==================== USER PROFILE ====================

export const UserProfile = createAsyncThunk<
  UserProfileResponse,
  void,
  { rejectValue: string }
>(
  "auth/userProfile",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get<UserProfileResponse>(
        "/users/profile"
      );

      if (!response.data.success) {
        return rejectWithValue(
          response.data.message || "Failed to fetch user profile."
        );
      }

      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>;

      return rejectWithValue(
        axiosError.response?.data?.message ||
          "Unable to fetch your profile. Please try again."
      );
    }
  }
);

// ==================== UPDATE USER PROFILE ====================

export const updateUserProfile = createAsyncThunk<
  UserProfileResponse,
  UpdateProfilePayload,
  { rejectValue: string }
>(
  "auth/updateUserProfile",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await axios.patch<UserProfileResponse>(
        "/users/update-profile",
        userData
      );

      if (!response.data.success) {
        const message =
          response.data.message || "Profile update failed.";

        toast.error(message);
        return rejectWithValue(message);
      }

      toast.success("Profile updated successfully!");

      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>;

      const message =
        axiosError.response?.data?.message ||
        "Unable to update your profile. Please try again.";

      toast.error(message);

      return rejectWithValue(message);
    }
  }
);

// ==================== FORGOT PASSWORD ====================

export const forgotPassword = createAsyncThunk<
  AuthMessageResponse,
  ForgotPasswordPayload,
  { rejectValue: string }
>(
  "auth/forgotPassword",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await axios.post<AuthMessageResponse>(
        "/users/forgot-password",
        userData
      );

      if (!response.data.success) {
        const message =
          response.data.message || "Failed to send reset OTP.";

        toast.error(message);
        return rejectWithValue(message);
      }

      toast.success("Password reset OTP sent!");

      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>;

      const message =
        axiosError.response?.data?.message ||
        "Unable to send reset OTP. Please try again.";

      toast.error(message);

      return rejectWithValue(message);
    }
  }
);

// ==================== RESET PASSWORD ====================

export const resetPassword = createAsyncThunk<
  AuthMessageResponse,
  ResetPasswordPayload,
  { rejectValue: string }
>(
  "auth/resetPassword",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await axios.post<AuthMessageResponse>(
        "/users/reset-password",
        userData
      );

      if (!response.data.success) {
        const message =
          response.data.message || "Password reset failed.";

        toast.error(message);
        return rejectWithValue(message);
      }

      toast.success("Password reset successfully!");

      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>;

      const message =
        axiosError.response?.data?.message ||
        "Unable to reset your password. Please try again.";

      toast.error(message);

      return rejectWithValue(message);
    }
  }
);

// ==================== LOGOUT USER ====================

export const logoutUser = createAsyncThunk<
  AuthMessageResponse,
  void,
  { rejectValue: string }
>(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.post<AuthMessageResponse>(
        "/users/logout"
      );

      if (!response.data.success) {
        const message =
          response.data.message || "Logout failed.";

        toast.error(message);
        return rejectWithValue(message);
      }

      toast.success("Logged out successfully!");

      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>;

      const message =
        axiosError.response?.data?.message ||
        "Unable to logout. Please try again.";

      toast.error(message);

      return rejectWithValue(message);
    }
  }
);

// ==================== AUTH SLICE ====================

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    clearAuthMessages: (state) => {
      state.error = null;
      state.successMessage = null;
    },

    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      state.successMessage = null;
      state.pendingEmail = null;
      state.requiresOtp = false;
    },
  },

  extraReducers: (builder) => {

    // ---------- REGISTER ----------

    builder.addCase(registerUser.pending, (state) => {
      state.isLoading = true;
      state.error = null;
      state.successMessage = null;
    });

    builder.addCase(registerUser.fulfilled, (state, action) => {
      state.isLoading = false;
      state.successMessage = action.payload.message;
    });

    builder.addCase(registerUser.rejected, (state, action) => {
      state.isLoading = false;
      state.error =
        action.payload || "Registration failed. Please try again.";
    });

    // ---------- LOGIN ----------

    builder.addCase(loginUser.pending, (state) => {
      state.isLoading = true;
      state.error = null;
      state.successMessage = null;
    });

    builder.addCase(loginUser.fulfilled, (state, action) => {
      state.isLoading = false;
      state.pendingEmail = action.payload.email;
      state.requiresOtp = action.payload.requiresOtp;
      state.successMessage = action.payload.message;
      state.isAuthenticated = false;
    });

    builder.addCase(loginUser.rejected, (state, action) => {
      state.isLoading = false;
      state.isAuthenticated = false;
      state.error =
        action.payload || "Login failed. Please try again.";
    });

    // ---------- USER PROFILE ----------

    builder.addCase(UserProfile.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });

    builder.addCase(UserProfile.fulfilled, (state, action) => {
      state.isLoading = false;
      state.user = action.payload.user;
      state.isAuthenticated = true;
    });

    builder.addCase(UserProfile.rejected, (state, action) => {
      state.isLoading = false;
      state.user = null;
      state.isAuthenticated = false;
      state.error =
        action.payload || "Failed to fetch user profile.";
    });

    // ---------- UPDATE PROFILE ----------

    builder.addCase(updateUserProfile.pending, (state) => {
      state.isLoading = true;
      state.error = null;
      state.successMessage = null;
    });

    builder.addCase(updateUserProfile.fulfilled, (state, action) => {
      state.isLoading = false;
      state.user = action.payload.user;
      state.successMessage = action.payload.message;
    });

    builder.addCase(updateUserProfile.rejected, (state, action) => {
      state.isLoading = false;
      state.error =
        action.payload || "Unable to update profile.";
    });

    // ---------- FORGOT PASSWORD ----------

    builder.addCase(forgotPassword.pending, (state) => {
      state.isLoading = true;
      state.error = null;
      state.successMessage = null;
    });

    builder.addCase(forgotPassword.fulfilled, (state, action) => {
      state.isLoading = false;
      state.successMessage = action.payload.message;
    });

    builder.addCase(forgotPassword.rejected, (state, action) => {
      state.isLoading = false;
      state.error =
        action.payload || "Failed to send reset OTP.";
    });

    // ---------- RESET PASSWORD ----------

    builder.addCase(resetPassword.pending, (state) => {
      state.isLoading = true;
      state.error = null;
      state.successMessage = null;
    });

    builder.addCase(resetPassword.fulfilled, (state, action) => {
      state.isLoading = false;
      state.successMessage = action.payload.message;
    });

    builder.addCase(resetPassword.rejected, (state, action) => {
      state.isLoading = false;
      state.error =
        action.payload || "Password reset failed.";
    });

    // ---------- LOGOUT ----------

    builder.addCase(logoutUser.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });

    builder.addCase(logoutUser.fulfilled, (state, action) => {
      state.isLoading = false;
      state.user = null;
      state.isAuthenticated = false;
      state.pendingEmail = null;
      state.requiresOtp = false;
      state.successMessage = action.payload.message;
    });

    builder.addCase(logoutUser.rejected, (state, action) => {
      state.isLoading = false;
      state.error =
        action.payload || "Logout failed. Please try again.";
    });
  },
});

// ==================== EXPORTS ====================

export const {
  clearAuthMessages,
  logout,
} = authSlice.actions;

export default authSlice.reducer;
