import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Types "../types/pillars";
import Common "../types/common";
import PillarsLib "../lib/pillars";

mixin (
  accessControlState : AccessControl.AccessControlState,
  allBodyEntries : Map.Map<Common.UserId, List.List<Types.BodyEntry>>,
  allSpending : Map.Map<Common.UserId, List.List<Types.SpendingEntry>>,
  allSubscriptions : Map.Map<Common.UserId, List.List<Types.SubscriptionRecord>>,
  allSavingsGoals : Map.Map<Common.UserId, Types.SavingsGoal>,
  nextBodyId : Common.Counter,
  nextSpendingId : Common.Counter,
  nextSubId : Common.Counter,
) {
  func ensureBodyEntries(caller : Common.UserId) : List.List<Types.BodyEntry> {
    switch (allBodyEntries.get(caller)) {
      case (?l) l;
      case null {
        let l = List.empty<Types.BodyEntry>();
        allBodyEntries.add(caller, l);
        l;
      };
    };
  };

  func ensureSpending(caller : Common.UserId) : List.List<Types.SpendingEntry> {
    switch (allSpending.get(caller)) {
      case (?l) l;
      case null {
        let l = List.empty<Types.SpendingEntry>();
        allSpending.add(caller, l);
        l;
      };
    };
  };

  func ensureSubscriptions(caller : Common.UserId) : List.List<Types.SubscriptionRecord> {
    switch (allSubscriptions.get(caller)) {
      case (?l) l;
      case null {
        let l = List.empty<Types.SubscriptionRecord>();
        allSubscriptions.add(caller, l);
        l;
      };
    };
  };

  func ensureSavingsGoal(caller : Common.UserId) : Types.SavingsGoal {
    switch (allSavingsGoals.get(caller)) {
      case (?g) g;
      case null {
        let g : Types.SavingsGoal = {
          var targetAmount = 0.0;
          var currentProgress = 0.0;
          var updatedAt = Time.now();
        };
        allSavingsGoals.add(caller, g);
        g;
      };
    };
  };

  // Body Pillar
  public shared ({ caller }) func logBodyEntry(
    sleepQuality : Nat,
    energyLevel : Nat,
    exerciseMinutes : Nat,
    nutritionAwareness : Nat,
    hrv : ?Float,
  ) : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let entries = ensureBodyEntries(caller);
    let id = nextBodyId.value;
    nextBodyId.value += 1;
    PillarsLib.addBodyEntry(entries, id, sleepQuality, energyLevel, exerciseMinutes, nutritionAwareness, hrv, Time.now());
  };

  public query ({ caller }) func getBodyEntries(sinceNano : Int) : async [Types.BodyEntry] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (allBodyEntries.get(caller)) {
      case (?entries) PillarsLib.getBodyEntries(entries, sinceNano);
      case null [];
    };
  };

  // Money Pillar — Spending
  public shared ({ caller }) func logSpending(
    amount : Float,
    category : Text,
    note : Text,
  ) : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let entries = ensureSpending(caller);
    let id = nextSpendingId.value;
    nextSpendingId.value += 1;
    PillarsLib.addSpendingEntry(entries, id, amount, category, note, Time.now());
  };

  public query ({ caller }) func getSpendingEntries(sinceNano : Int) : async [Types.SpendingEntry] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (allSpending.get(caller)) {
      case (?entries) PillarsLib.getSpendingEntries(entries, sinceNano);
      case null [];
    };
  };

  // Money Pillar — Subscriptions
  public shared ({ caller }) func addSubscription(
    name : Text,
    monthlyAmount : Float,
  ) : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let subs = ensureSubscriptions(caller);
    let id = nextSubId.value;
    nextSubId.value += 1;
    PillarsLib.addSubscription(subs, id, name, monthlyAmount, Time.now());
  };

  public shared ({ caller }) func updateSubscription(
    id : Nat,
    usageScore : ?Nat,
    active : ?Bool,
    monthlyAmount : ?Float,
  ) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (allSubscriptions.get(caller)) {
      case (?subs) PillarsLib.updateSubscription(subs, id, usageScore, active, monthlyAmount);
      case null Runtime.trap("No subscriptions found");
    };
  };

  public query ({ caller }) func getSubscriptions() : async [Types.SubscriptionRecordPublic] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (allSubscriptions.get(caller)) {
      case (?subs) PillarsLib.getSubscriptions(subs);
      case null [];
    };
  };

  // Money Pillar — Savings Goal
  public shared ({ caller }) func upsertSavingsGoal(
    targetAmount : ?Float,
    progress : ?Float,
  ) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let goal = ensureSavingsGoal(caller);
    PillarsLib.upsertSavingsGoal(goal, targetAmount, progress, Time.now());
  };

  public query ({ caller }) func getSavingsGoal() : async ?Types.SavingsGoalPublic {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (allSavingsGoals.get(caller)) {
      case (?goal) ?goal.toPublicSavingsGoal();
      case null null;
    };
  };
};
