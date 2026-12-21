
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "@/lib/axios";
import type { AxiosError } from "axios";

import type {
  Challenge,
  ChallengesResponse,
  ChallengesState,
} from "@/types/challanges";

// Initial State
const initialState: ChallengesState = {
  challenges: [],
  loading: false,
  error: null,
};

// Fetch All Active Challenges
export const fetchChallenges = createAsyncThunk<
  Challenge[],
  void,
  { rejectValue: string }
>(
  "challenges/fetchChallenges",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get<ChallengesResponse>(
        "/challenges"
      );

      return response.data.challenges;
    } catch (error) {
      const err = error as AxiosError<{ message?: string }>;

      return rejectWithValue(
        err.response?.data?.message ||
          err.message ||
          "Failed to fetch challenges"
      );
    }
  }
);

// Start Challenge Response
interface StartChallengeResponse {
  success: boolean;
  message: string;
  userChallenge: {
    _id: string;
    userId: string;
    challengeId: string;
    startDate: string;
    status: string;
  };
}

// Start Challenge API
export const startChallenge = createAsyncThunk<
  StartChallengeResponse,
  string,
  { rejectValue: string }
>(
  "challenges/startChallenge",
  async (challengeId, { rejectWithValue }) => {
    try {
      const response = await axios.post<StartChallengeResponse>(
        "/users/user-challenges",
        { challengeId }
      );

      return response.data;
    } catch (error) {
      const err = error as AxiosError<{ message?: string }>;

      return rejectWithValue(
        err.response?.data?.message ||
          err.message ||
          "Failed to start challenge"
      );
    }
  }
);

// Challenges Slice
const challengesSlice = createSlice({
  name: "challenges",
  initialState,

  reducers: {
    clearChallengesError: (state) => {
      state.error = null;
    },

    resetChallenges: (state) => {
      state.challenges = [];
      state.loading = false;
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // FETCH CHALLENGES
      .addCase(fetchChallenges.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchChallenges.fulfilled, (state, action) => {
        state.loading = false;
        state.challenges = action.payload;
        state.error = null;
      })

      .addCase(fetchChallenges.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || "Something went wrong";
      })

      // START CHALLENGE
      .addCase(startChallenge.pending, (state) => {
        state.error = null;
      })

      .addCase(startChallenge.fulfilled, (state, action) => {
        console.log(
          "Challenge started:",
          action.payload.userChallenge
        );
      })

      .addCase(startChallenge.rejected, (state, action) => {
        state.error =
          action.payload || "Failed to start challenge";
      });
  },
});

export const {
  clearChallengesError,
  resetChallenges,
} = challengesSlice.actions;

export default challengesSlice.reducer;
