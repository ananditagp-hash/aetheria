import { useCallback, useMemo } from "react";
import { LIFE_AREAS } from "../types";
import type { LifeAreaId, LifeAreaScorePublic } from "../types";
import {
  useLifeAreaGoals,
  useLifeAreaScores,
  useLifeScore,
  useUpdateLifeAreaScore,
} from "./useBackend";

export interface EnrichedLifeArea {
  id: LifeAreaId;
  label: string;
  emoji: string;
  layer: "inner" | "relationship" | "external";
  color: string;
  score: number; // 0-10
  scoreRecord: LifeAreaScorePublic | undefined;
}

export function useLifeAreas() {
  const { data: scores = [], isLoading: scoresLoading } = useLifeAreaScores();
  const { data: goals = [], isLoading: goalsLoading } = useLifeAreaGoals();
  const { data: lifeScore, isLoading: lifeScoreLoading } = useLifeScore();
  const updateScore = useUpdateLifeAreaScore();

  const scoreMap = useMemo(() => {
    const map = new Map<LifeAreaId, LifeAreaScorePublic>();
    for (const s of scores) {
      map.set(s.areaId, s);
    }
    return map;
  }, [scores]);

  const goalMap = useMemo(() => {
    const map = new Map<LifeAreaId, bigint>();
    for (const g of goals) {
      map.set(g.areaId, g.targetScore);
    }
    return map;
  }, [goals]);

  const enrichedAreas: EnrichedLifeArea[] = useMemo(
    () =>
      LIFE_AREAS.map((area) => {
        const scoreRecord = scoreMap.get(area.id);
        return {
          ...area,
          score: scoreRecord ? Number(scoreRecord.score) : 0,
          scoreRecord,
        };
      }),
    [scoreMap],
  );

  const getAreaScore = useCallback(
    (id: LifeAreaId) => {
      const found = enrichedAreas.find((a) => a.id === id);
      return found?.score ?? 0;
    },
    [enrichedAreas],
  );

  const getAreaGoal = useCallback(
    (id: LifeAreaId) => {
      return goalMap.get(id) ?? null;
    },
    [goalMap],
  );

  const updateAreaScore = useCallback(
    (areaId: LifeAreaId, score: number) => {
      updateScore.mutate({ areaId, score: BigInt(Math.round(score)) });
    },
    [updateScore],
  );

  const innerAreas = useMemo(
    () => enrichedAreas.filter((a) => a.layer === "inner"),
    [enrichedAreas],
  );

  const relationshipAreas = useMemo(
    () => enrichedAreas.filter((a) => a.layer === "relationship"),
    [enrichedAreas],
  );

  const externalAreas = useMemo(
    () => enrichedAreas.filter((a) => a.layer === "external"),
    [enrichedAreas],
  );

  const averageByLayer = useMemo(
    () => ({
      inner:
        innerAreas.reduce((sum, a) => sum + a.score, 0) /
        Math.max(innerAreas.length, 1),
      relationship:
        relationshipAreas.reduce((sum, a) => sum + a.score, 0) /
        Math.max(relationshipAreas.length, 1),
      external:
        externalAreas.reduce((sum, a) => sum + a.score, 0) /
        Math.max(externalAreas.length, 1),
    }),
    [innerAreas, relationshipAreas, externalAreas],
  );

  return {
    areas: enrichedAreas,
    innerAreas,
    relationshipAreas,
    externalAreas,
    lifeScore: lifeScore ?? 0,
    averageByLayer,
    getAreaScore,
    getAreaGoal,
    updateAreaScore,
    isLoading: scoresLoading || goalsLoading || lifeScoreLoading,
    isUpdating: updateScore.isPending,
  };
}
