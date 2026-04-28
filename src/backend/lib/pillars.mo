import List "mo:core/List";
import Types "../types/pillars";
import Common "../types/common";

module {
  // Body Pillar
  public func addBodyEntry(
    entries : List.List<Types.BodyEntry>,
    nextId : Nat,
    sleepQuality : Nat,
    energyLevel : Nat,
    exerciseMinutes : Nat,
    nutritionAwareness : Nat,
    hrv : ?Float,
    now : Common.Timestamp,
  ) : Nat {
    let clamp10 = func(n : Nat) : Nat { if (n > 10) 10 else n };
    entries.add({
      id = nextId;
      sleepQuality = clamp10(sleepQuality);
      energyLevel = clamp10(energyLevel);
      exerciseMinutes;
      nutritionAwareness = clamp10(nutritionAwareness);
      hrv;
      timestamp = now;
    });
    nextId;
  };

  public func getBodyEntries(
    entries : List.List<Types.BodyEntry>,
    since : Common.Timestamp,
  ) : [Types.BodyEntry] {
    entries.filter(func(e : Types.BodyEntry) : Bool {
      e.timestamp >= since
    }).toArray();
  };

  // Money Pillar — Spending
  public func addSpendingEntry(
    entries : List.List<Types.SpendingEntry>,
    nextId : Nat,
    amount : Float,
    category : Text,
    note : Text,
    now : Common.Timestamp,
  ) : Nat {
    entries.add({ id = nextId; amount; category; note; timestamp = now });
    nextId;
  };

  public func getSpendingEntries(
    entries : List.List<Types.SpendingEntry>,
    since : Common.Timestamp,
  ) : [Types.SpendingEntry] {
    entries.filter(func(e : Types.SpendingEntry) : Bool {
      e.timestamp >= since
    }).toArray();
  };

  // Money Pillar — Subscriptions
  public func addSubscription(
    subs : List.List<Types.SubscriptionRecord>,
    nextId : Nat,
    name : Text,
    monthlyAmount : Float,
    now : Common.Timestamp,
  ) : Nat {
    subs.add({
      id = nextId;
      var name;
      var monthlyAmount;
      var usageScore = 5;
      var active = true;
      createdAt = now;
    });
    nextId;
  };

  public func updateSubscription(
    subs : List.List<Types.SubscriptionRecord>,
    id : Nat,
    usageScore : ?Nat,
    active : ?Bool,
    monthlyAmount : ?Float,
  ) {
    subs.mapInPlace(func(sub : Types.SubscriptionRecord) : Types.SubscriptionRecord {
      if (sub.id == id) {
        switch (usageScore) { case (?v) { sub.usageScore := if (v > 10) 10 else v }; case null {} };
        switch (active) { case (?v) { sub.active := v }; case null {} };
        switch (monthlyAmount) { case (?v) { sub.monthlyAmount := v }; case null {} };
        sub;
      } else {
        sub;
      };
    });
  };

  public func getSubscriptions(
    subs : List.List<Types.SubscriptionRecord>,
  ) : [Types.SubscriptionRecordPublic] {
    subs.map<Types.SubscriptionRecord, Types.SubscriptionRecordPublic>(func(s) {
      toPublicSubscription(s)
    }).toArray();
  };

  public func toPublicSubscription(self : Types.SubscriptionRecord) : Types.SubscriptionRecordPublic {
    {
      id = self.id;
      name = self.name;
      monthlyAmount = self.monthlyAmount;
      usageScore = self.usageScore;
      active = self.active;
      createdAt = self.createdAt;
    };
  };

  public func upsertSavingsGoal(
    goal : Types.SavingsGoal,
    targetAmount : ?Float,
    progress : ?Float,
    now : Common.Timestamp,
  ) {
    switch (targetAmount) { case (?v) { goal.targetAmount := v }; case null {} };
    switch (progress) { case (?v) { goal.currentProgress := v }; case null {} };
    goal.updatedAt := now;
  };

  public func toPublicSavingsGoal(self : Types.SavingsGoal) : Types.SavingsGoalPublic {
    {
      targetAmount = self.targetAmount;
      currentProgress = self.currentProgress;
      updatedAt = self.updatedAt;
    };
  };
};
