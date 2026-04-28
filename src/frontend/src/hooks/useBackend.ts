import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  AriaMood,
  CommunicationStyle,
  InsightType,
  LifeAreaId,
  OnboardingAnswers,
} from "../backend";

// ─── Actor accessor ──────────────────────────────────────────────────────────

function useBackendActor() {
  return useActor(createActor);
}

/** Expose actor readiness so layouts can gate navigation on it */
export function useActorReady() {
  const { actor, isFetching } = useBackendActor();
  return { actorReady: !!actor && !isFetching, isFetching };
}

// ─── ARIA ─────────────────────────────────────────────────────────────────────

export function useAriaState() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["aria-state"],
    queryFn: () => actor!.getAriaState(),
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useAriaInsights(areaId: LifeAreaId | null = null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["aria-insights", areaId],
    queryFn: () => actor!.getAriaInsights(areaId),
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function useSetAriaMood() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (mood: AriaMood) => {
      if (!actor) return Promise.reject(new Error("Actor not ready"));
      return actor.setAriaMood(mood);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["aria-state"] }),
  });
}

export function useSetAriaCommunicationStyle() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (style: CommunicationStyle) => {
      if (!actor) return Promise.reject(new Error("Actor not ready"));
      return actor.setAriaCommunicationStyle(style);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["aria-state"] }),
  });
}

export function useRecordAriaWheelReading() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => {
      if (!actor) return Promise.reject(new Error("Actor not ready"));
      return actor.recordAriaWheelReading();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["aria-state"] }),
  });
}

export function useAddAriaInsight() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      text,
      areaId,
      insightType,
    }: {
      text: string;
      areaId: LifeAreaId | null;
      insightType: InsightType;
    }) => {
      if (!actor) return Promise.reject(new Error("Actor not ready"));
      return actor.addAriaInsight(text, areaId, insightType);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["aria-insights"] }),
  });
}

// ─── Life Areas ───────────────────────────────────────────────────────────────

export function useLifeAreaScores() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["life-area-scores"],
    queryFn: () => actor!.getLifeAreaScores(),
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useLifeScore() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["life-score"],
    queryFn: async () => {
      const score = await actor!.getLifeScore();
      return Number(score);
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useUpdateLifeAreaScore() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ areaId, score }: { areaId: LifeAreaId; score: bigint }) => {
      if (!actor) return Promise.reject(new Error("Actor not ready"));
      return actor.updateLifeAreaScore(areaId, score);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["life-area-scores"] });
      qc.invalidateQueries({ queryKey: ["life-score"] });
    },
  });
}

export function useLifeAreaHistory(
  areaId: LifeAreaId | null,
  sinceNano: bigint,
) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["life-area-history", areaId, sinceNano.toString()],
    queryFn: () => actor!.getLifeAreaHistory(areaId, sinceNano),
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function useLifeAreaGoals() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["life-area-goals"],
    queryFn: () => actor!.getLifeAreaGoals(),
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function useSetLifeAreaGoal() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      areaId,
      targetScore,
      intention,
    }: {
      areaId: LifeAreaId;
      targetScore: bigint;
      intention: string;
    }) => {
      if (!actor) return Promise.reject(new Error("Actor not ready"));
      return actor.setLifeAreaGoal(areaId, targetScore, intention);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["life-area-goals"] }),
  });
}

// ─── Quick Logs ───────────────────────────────────────────────────────────────

export function useQuickLogs(areaId: LifeAreaId | null = null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["quick-logs", areaId],
    queryFn: () => actor!.getQuickLogs(areaId),
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useAddQuickLog() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ areaId, text }: { areaId: LifeAreaId; text: string }) => {
      if (!actor) return Promise.reject(new Error("Actor not ready"));
      return actor.addQuickLog(areaId, text);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["quick-logs"] }),
  });
}

// ─── User Profile ─────────────────────────────────────────────────────────────

export function useUserProfile() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["user-profile"],
    queryFn: () => actor!.getCallerUserProfile(),
    enabled: !!actor && !isFetching,
    staleTime: 120_000,
  });
}

export function useSaveUserProfile() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (name: string) => {
      if (!actor) return Promise.reject(new Error("Actor not ready"));
      return actor.saveCallerUserProfile(name);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["user-profile"] }),
  });
}

export function useCompleteOnboarding() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (answers: OnboardingAnswers) => {
      if (!actor) return Promise.reject(new Error("Actor not ready"));
      return actor.completeOnboarding(answers);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["user-profile"] }),
  });
}

export function useSetThemePreference() {
  const { actor } = useBackendActor();
  return useMutation({
    mutationFn: (theme: string) => {
      if (!actor) return Promise.reject(new Error("Actor not ready"));
      return actor.setThemePreference(theme);
    },
  });
}

// ─── Body Pillar ──────────────────────────────────────────────────────────────

export function useBodyEntries(sinceNano: bigint) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["body-entries", sinceNano.toString()],
    queryFn: () => actor!.getBodyEntries(sinceNano),
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function useLogBodyEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      sleepQuality,
      energyLevel,
      exerciseMinutes,
      nutritionAwareness,
      hrv,
    }: {
      sleepQuality: bigint;
      energyLevel: bigint;
      exerciseMinutes: bigint;
      nutritionAwareness: bigint;
      hrv: number | null;
    }) => {
      if (!actor) return Promise.reject(new Error("Actor not ready"));
      return actor.logBodyEntry(
        sleepQuality,
        energyLevel,
        exerciseMinutes,
        nutritionAwareness,
        hrv,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["body-entries"] }),
  });
}

// ─── Money Pillar ─────────────────────────────────────────────────────────────

export function useSpendingEntries(sinceNano: bigint) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["spending-entries", sinceNano.toString()],
    queryFn: () => actor!.getSpendingEntries(sinceNano),
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function useLogSpending() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      amount,
      category,
      note,
    }: {
      amount: number;
      category: string;
      note: string;
    }) => {
      if (!actor) return Promise.reject(new Error("Actor not ready"));
      return actor.logSpending(amount, category, note);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["spending-entries"] }),
  });
}

export function useSubscriptions() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["subscriptions"],
    queryFn: () => actor!.getSubscriptions(),
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function useAddSubscription() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      name,
      monthlyAmount,
    }: { name: string; monthlyAmount: number }) => {
      if (!actor) return Promise.reject(new Error("Actor not ready"));
      return actor.addSubscription(name, monthlyAmount);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["subscriptions"] }),
  });
}

export function useUpdateSubscription() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      usageScore,
      active,
      monthlyAmount,
    }: {
      id: bigint;
      usageScore: bigint | null;
      active: boolean | null;
      monthlyAmount: number | null;
    }) => {
      if (!actor) return Promise.reject(new Error("Actor not ready"));
      return actor.updateSubscription(id, usageScore, active, monthlyAmount);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["subscriptions"] }),
  });
}

export function useSavingsGoal() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["savings-goal"],
    queryFn: () => actor!.getSavingsGoal(),
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function useUpsertSavingsGoal() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      targetAmount,
      progress,
    }: {
      targetAmount: number | null;
      progress: number | null;
    }) => {
      if (!actor) return Promise.reject(new Error("Actor not ready"));
      return actor.upsertSavingsGoal(targetAmount, progress);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["savings-goal"] }),
  });
}
