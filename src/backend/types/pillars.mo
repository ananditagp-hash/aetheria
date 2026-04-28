import Common "common";

module {
  // Body Pillar
  public type BodyEntry = {
    id : Nat;
    sleepQuality : Nat;        // 1–10
    energyLevel : Nat;         // 1–10
    exerciseMinutes : Nat;
    nutritionAwareness : Nat;  // 1–10
    hrv : ?Float;              // optional
    timestamp : Common.Timestamp;
  };

  // Money Pillar
  public type SpendingEntry = {
    id : Nat;
    amount : Float;
    category : Text;
    note : Text;
    timestamp : Common.Timestamp;
  };

  public type SubscriptionRecord = {
    id : Nat;
    var name : Text;
    var monthlyAmount : Float;
    var usageScore : Nat; // 1–10
    var active : Bool;
    createdAt : Common.Timestamp;
  };

  public type SubscriptionRecordPublic = {
    id : Nat;
    name : Text;
    monthlyAmount : Float;
    usageScore : Nat;
    active : Bool;
    createdAt : Common.Timestamp;
  };

  public type SavingsGoal = {
    var targetAmount : Float;
    var currentProgress : Float;
    var updatedAt : Common.Timestamp;
  };

  public type SavingsGoalPublic = {
    targetAmount : Float;
    currentProgress : Float;
    updatedAt : Common.Timestamp;
  };
};
