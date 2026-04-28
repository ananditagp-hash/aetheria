import Common "common";

module {
  // Current score for one life area (0–10)
  public type LifeAreaScore = {
    areaId : Common.LifeAreaId;
    var score : Nat; // 0–10
    var lastUpdated : Common.Timestamp;
  };

  public type LifeAreaScorePublic = {
    areaId : Common.LifeAreaId;
    score : Nat;
    lastUpdated : Common.Timestamp;
  };

  // Historical log entry
  public type LifeAreaHistoryEntry = {
    areaId : Common.LifeAreaId;
    score : Nat;
    timestamp : Common.Timestamp;
  };

  // Goal for one life area
  public type LifeAreaGoal = {
    areaId : Common.LifeAreaId;
    var targetScore : Nat; // 0–10
    var intention : Text;   // 30-day intention text
    createdAt : Common.Timestamp;
    var updatedAt : Common.Timestamp;
  };

  public type LifeAreaGoalPublic = {
    areaId : Common.LifeAreaId;
    targetScore : Nat;
    intention : Text;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  // Quick log entry
  public type QuickLogEntry = {
    id : Nat;
    areaId : Common.LifeAreaId;
    text : Text;
    timestamp : Common.Timestamp;
  };
};
