// Re-export all types and enums directly from backend (single source of truth)
export type {
  AriaInsight,
  AriaStatePublic,
  BodyEntry,
  LifeAreaGoalPublic,
  LifeAreaHistoryEntry,
  LifeAreaScorePublic,
  OnboardingAnswers,
  QuickLogEntry,
  SavingsGoalPublic,
  SpendingEntry,
  SubscriptionRecordPublic,
  Timestamp,
  UserId,
  UserProfilePublic,
} from "../backend";

export {
  AriaMood,
  CommunicationStyle,
  InsightType,
  LifeAreaId,
  UserRole,
} from "../backend";

export type Theme =
  | "midnight"
  | "dawn"
  | "forest"
  | "deep-water"
  | "sakura"
  | "dusk"
  | "sand"
  | "slate";

export interface ThemeOption {
  id: Theme;
  name: string;
  icon: string;
  dark: boolean;
}

export const THEMES: ThemeOption[] = [
  { id: "midnight", name: "Midnight", icon: "🌑", dark: true },
  { id: "dawn", name: "Dawn", icon: "☀️", dark: false },
  { id: "forest", name: "Forest", icon: "🌲", dark: true },
  { id: "deep-water", name: "Deep Water", icon: "🌊", dark: true },
  { id: "sakura", name: "Sakura", icon: "🌸", dark: false },
  { id: "dusk", name: "Dusk", icon: "🌙", dark: true },
  { id: "sand", name: "Sand", icon: "🏜️", dark: false },
  { id: "slate", name: "Slate", icon: "⬛", dark: true },
];

import { LifeAreaId } from "../backend";

export interface LifeAreaMeta {
  id: LifeAreaId;
  label: string;
  emoji: string;
  layer: "inner" | "relationship" | "external";
  color: string;
}

export const LIFE_AREAS: LifeAreaMeta[] = [
  {
    id: LifeAreaId.mind,
    label: "Mind",
    emoji: "🧠",
    layer: "inner",
    color: "#4ade80",
  },
  {
    id: LifeAreaId.health,
    label: "Health",
    emoji: "💪",
    layer: "inner",
    color: "#34d399",
  },
  {
    id: LifeAreaId.spirit,
    label: "Spirit",
    emoji: "✨",
    layer: "inner",
    color: "#6ee7b7",
  },
  {
    id: LifeAreaId.creativity,
    label: "Creativity",
    emoji: "🎨",
    layer: "inner",
    color: "#a7f3d0",
  },
  {
    id: LifeAreaId.love,
    label: "Love",
    emoji: "❤️",
    layer: "relationship",
    color: "#f9a8d4",
  },
  {
    id: LifeAreaId.family,
    label: "Family",
    emoji: "👨‍👩‍👧",
    layer: "relationship",
    color: "#fca5a5",
  },
  {
    id: LifeAreaId.friendship,
    label: "Friendship",
    emoji: "🤝",
    layer: "relationship",
    color: "#fdba74",
  },
  {
    id: LifeAreaId.community,
    label: "Community",
    emoji: "🌍",
    layer: "relationship",
    color: "#fcd34d",
  },
  {
    id: LifeAreaId.career,
    label: "Career",
    emoji: "💼",
    layer: "external",
    color: "#93c5fd",
  },
  {
    id: LifeAreaId.finance,
    label: "Finance",
    emoji: "💰",
    layer: "external",
    color: "#a5b4fc",
  },
  {
    id: LifeAreaId.adventure,
    label: "Adventure",
    emoji: "🗺️",
    layer: "external",
    color: "#c4b5fd",
  },
  {
    id: LifeAreaId.environment,
    label: "Environment",
    emoji: "🏡",
    layer: "external",
    color: "#d8b4fe",
  },
];
