
export interface Challenge {
  _id: string;
  title: string;
  slug: string;
  description: string;
  duration: number;
  rules: string[];
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// API response
export interface ChallengesResponse {
  success: boolean;
  count: number;
  challenges: Challenge[];
}

// Redux state
export interface ChallengesState {
  challenges: Challenge[];
  loading: boolean;
  error: string | null;
}

// User joined challenge
export interface UserChallenge {
  _id: string;
  userId: string;
  challengeId: string;
  startDate: string;
  endDate: string;
  currentDay: number;
  completedDays: number;
  status: "active" | "completed" | "failed";
}
