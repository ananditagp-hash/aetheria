import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { LifeAreaScorePublic, UserProfilePublic } from "../types";

// Use string union to avoid enum runtime import issues
type MoodKey =
  | "calm"
  | "alert"
  | "heavy"
  | "celebratory"
  | "restMode"
  | "checkIn"
  | "growth";

interface AppState {
  // User profile
  userProfile: UserProfilePublic | null;
  setUserProfile: (profile: UserProfilePublic | null) => void;

  // Life area scores (cached locally, sourced from backend)
  lifeAreaScores: LifeAreaScorePublic[];
  setLifeAreaScores: (scores: LifeAreaScorePublic[]) => void;

  // Life score (0-100)
  lifeScore: number;
  setLifeScore: (score: number) => void;

  // ARIA state
  ariaMood: MoodKey;
  setAriaMood: (mood: MoodKey) => void;

  // Onboarding
  onboardingComplete: boolean;
  setOnboardingComplete: (complete: boolean) => void;

  // Quick log sheet open state
  quickLogOpen: boolean;
  setQuickLogOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      userProfile: null,
      setUserProfile: (profile) => set({ userProfile: profile }),

      lifeAreaScores: [],
      setLifeAreaScores: (scores) => set({ lifeAreaScores: scores }),

      lifeScore: 0,
      setLifeScore: (score) => set({ lifeScore: score }),

      ariaMood: "calm",
      setAriaMood: (mood) => set({ ariaMood: mood }),

      onboardingComplete: false,
      setOnboardingComplete: (complete) =>
        set({ onboardingComplete: complete }),

      quickLogOpen: false,
      setQuickLogOpen: (open) => set({ quickLogOpen: open }),
    }),
    {
      name: "aetheria-app-store",
      partialize: (state) => ({
        onboardingComplete: state.onboardingComplete,
        ariaMood: state.ariaMood,
        lifeScore: state.lifeScore,
      }),
    },
  ),
);
