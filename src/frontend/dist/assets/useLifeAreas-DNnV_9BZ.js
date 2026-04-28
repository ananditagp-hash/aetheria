import { B as useLifeAreaScores, v as useLifeAreaGoals, D as useLifeScore, E as useUpdateLifeAreaScore, r as reactExports } from "./index-DjarlSE5.js";
import { L as LIFE_AREAS } from "./index-BOKtvPtL.js";
function useLifeAreas() {
  const { data: scores = [], isLoading: scoresLoading } = useLifeAreaScores();
  const { data: goals = [], isLoading: goalsLoading } = useLifeAreaGoals();
  const { data: lifeScore, isLoading: lifeScoreLoading } = useLifeScore();
  const updateScore = useUpdateLifeAreaScore();
  const scoreMap = reactExports.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    for (const s of scores) {
      map.set(s.areaId, s);
    }
    return map;
  }, [scores]);
  const goalMap = reactExports.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    for (const g of goals) {
      map.set(g.areaId, g.targetScore);
    }
    return map;
  }, [goals]);
  const enrichedAreas = reactExports.useMemo(
    () => LIFE_AREAS.map((area) => {
      const scoreRecord = scoreMap.get(area.id);
      return {
        ...area,
        score: scoreRecord ? Number(scoreRecord.score) : 0,
        scoreRecord
      };
    }),
    [scoreMap]
  );
  const getAreaScore = reactExports.useCallback(
    (id) => {
      const found = enrichedAreas.find((a) => a.id === id);
      return (found == null ? void 0 : found.score) ?? 0;
    },
    [enrichedAreas]
  );
  const getAreaGoal = reactExports.useCallback(
    (id) => {
      return goalMap.get(id) ?? null;
    },
    [goalMap]
  );
  const updateAreaScore = reactExports.useCallback(
    (areaId, score) => {
      updateScore.mutate({ areaId, score: BigInt(Math.round(score)) });
    },
    [updateScore]
  );
  const innerAreas = reactExports.useMemo(
    () => enrichedAreas.filter((a) => a.layer === "inner"),
    [enrichedAreas]
  );
  const relationshipAreas = reactExports.useMemo(
    () => enrichedAreas.filter((a) => a.layer === "relationship"),
    [enrichedAreas]
  );
  const externalAreas = reactExports.useMemo(
    () => enrichedAreas.filter((a) => a.layer === "external"),
    [enrichedAreas]
  );
  const averageByLayer = reactExports.useMemo(
    () => ({
      inner: innerAreas.reduce((sum, a) => sum + a.score, 0) / Math.max(innerAreas.length, 1),
      relationship: relationshipAreas.reduce((sum, a) => sum + a.score, 0) / Math.max(relationshipAreas.length, 1),
      external: externalAreas.reduce((sum, a) => sum + a.score, 0) / Math.max(externalAreas.length, 1)
    }),
    [innerAreas, relationshipAreas, externalAreas]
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
    isUpdating: updateScore.isPending
  };
}
export {
  useLifeAreas as u
};
