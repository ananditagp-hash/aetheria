import Map "mo:core/Map";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import Types "../types/lifeAreas";
import Common "../types/common";

module {
  // ──────────────────────────────────────────────
  // LifeAreaId compare — enables implicit resolution for Map operations
  // ──────────────────────────────────────────────
  module LifeAreaId {
    func toOrd(id : Common.LifeAreaId) : Nat {
      switch (id) {
        case (#mind)        0;
        case (#health)      1;
        case (#spirit)      2;
        case (#creativity)  3;
        case (#love)        4;
        case (#family)      5;
        case (#friendship)  6;
        case (#community)   7;
        case (#career)      8;
        case (#finance)     9;
        case (#adventure)   10;
        case (#environment) 11;
      };
    };
    public func compare(a : Common.LifeAreaId, b : Common.LifeAreaId) : Order.Order {
      Nat.compare(toOrd(a), toOrd(b));
    };
  };

  // ──────────────────────────────────────────────
  // All 12 life areas in canonical order
  // ──────────────────────────────────────────────
  let allAreaIds : [Common.LifeAreaId] = [
    #mind, #health, #spirit, #creativity,
    #love, #family, #friendship, #community,
    #career, #finance, #adventure, #environment,
  ];

  public func initScores(now : Common.Timestamp) : [Types.LifeAreaScore] {
    allAreaIds.map<Common.LifeAreaId, Types.LifeAreaScore>(func(areaId) {
      { areaId; var score = 5; var lastUpdated = now };
    });
  };

  public func toPublicScore(self : Types.LifeAreaScore) : Types.LifeAreaScorePublic {
    { areaId = self.areaId; score = self.score; lastUpdated = self.lastUpdated };
  };

  public func toPublicGoal(self : Types.LifeAreaGoal) : Types.LifeAreaGoalPublic {
    {
      areaId = self.areaId;
      targetScore = self.targetScore;
      intention = self.intention;
      createdAt = self.createdAt;
      updatedAt = self.updatedAt;
    };
  };

  public func updateScore(
    scores : Map.Map<Common.LifeAreaId, Types.LifeAreaScore>,
    history : List.List<Types.LifeAreaHistoryEntry>,
    areaId : Common.LifeAreaId,
    score : Nat,
    now : Common.Timestamp,
  ) {
    let clampedScore = if (score > 10) 10 else score;
    switch (scores.get(areaId)) {
      case (?existing) {
        existing.score := clampedScore;
        existing.lastUpdated := now;
      };
      case null {
        scores.add(areaId, { areaId; var score = clampedScore; var lastUpdated = now });
      };
    };
    history.add({ areaId; score = clampedScore; timestamp = now });
  };

  public func getScore(
    scores : Map.Map<Common.LifeAreaId, Types.LifeAreaScore>,
    areaId : Common.LifeAreaId,
  ) : ?Types.LifeAreaScore {
    scores.get(areaId);
  };

  public func getAllScores(
    scores : Map.Map<Common.LifeAreaId, Types.LifeAreaScore>,
  ) : [Types.LifeAreaScorePublic] {
    allAreaIds.map<Common.LifeAreaId, Types.LifeAreaScorePublic>(func(areaId) {
      switch (scores.get(areaId)) {
        case (?s) toPublicScore(s);
        case null { { areaId; score = 5; lastUpdated = 0 } };
      };
    });
  };

  public func getHistory(
    history : List.List<Types.LifeAreaHistoryEntry>,
    areaId : ?Common.LifeAreaId,
    since : Common.Timestamp,
  ) : [Types.LifeAreaHistoryEntry] {
    let filtered = history.filter(func(e : Types.LifeAreaHistoryEntry) : Bool {
      let timeOk = e.timestamp >= since;
      switch (areaId) {
        case null timeOk;
        case (?id) timeOk and areaIdsEqual(e.areaId, id);
      };
    });
    filtered.toArray();
  };

  public func setGoal(
    goals : Map.Map<Common.LifeAreaId, Types.LifeAreaGoal>,
    areaId : Common.LifeAreaId,
    targetScore : Nat,
    intention : Text,
    now : Common.Timestamp,
  ) {
    switch (goals.get(areaId)) {
      case (?existing) {
        existing.targetScore := if (targetScore > 10) 10 else targetScore;
        existing.intention := intention;
        existing.updatedAt := now;
      };
      case null {
        goals.add(areaId, {
          areaId;
          var targetScore = if (targetScore > 10) 10 else targetScore;
          var intention = intention;
          createdAt = now;
          var updatedAt = now;
        });
      };
    };
  };

  public func getGoal(
    goals : Map.Map<Common.LifeAreaId, Types.LifeAreaGoal>,
    areaId : Common.LifeAreaId,
  ) : ?Types.LifeAreaGoal {
    goals.get(areaId);
  };

  public func getAllGoals(
    goals : Map.Map<Common.LifeAreaId, Types.LifeAreaGoal>,
  ) : [Types.LifeAreaGoalPublic] {
    let arr = goals.entries();
    let list = List.fromIter<(Common.LifeAreaId, Types.LifeAreaGoal)>(arr);
    list.map<(Common.LifeAreaId, Types.LifeAreaGoal), Types.LifeAreaGoalPublic>(func((_, g)) {
      toPublicGoal(g);
    }).toArray();
  };

  public func addQuickLog(
    logs : List.List<Types.QuickLogEntry>,
    nextId : Nat,
    areaId : Common.LifeAreaId,
    text : Text,
    now : Common.Timestamp,
  ) : Nat {
    logs.add({ id = nextId; areaId; text; timestamp = now });
    nextId;
  };

  public func getQuickLogs(
    logs : List.List<Types.QuickLogEntry>,
    areaId : ?Common.LifeAreaId,
  ) : [Types.QuickLogEntry] {
    switch (areaId) {
      case null logs.toArray();
      case (?id) logs.filter(func(e : Types.QuickLogEntry) : Bool {
        areaIdsEqual(e.areaId, id)
      }).toArray();
    };
  };

  // Life Score = average of all 12 area scores scaled to 0–100
  public func computeLifeScore(
    scores : Map.Map<Common.LifeAreaId, Types.LifeAreaScore>,
  ) : Nat {
    let total = allAreaIds.foldLeft(0, func(acc, areaId) {
      switch (scores.get(areaId)) {
        case (?s) acc + s.score;
        case null acc + 5; // default
      };
    });
    // total is sum of 12 scores (0–10 each), max=120
    // Scale to 0–100: (total * 100) / 120
    (total * 100) / 120;
  };

  // ──────────────────────────────────────────────
  // Cross-area intelligence engine
  // ──────────────────────────────────────────────

  // Returns the area with the highest score (potential over-indexer)
  public func findHighestArea(
    scores : Map.Map<Common.LifeAreaId, Types.LifeAreaScore>,
  ) : ?Common.LifeAreaId {
    var bestId : ?Common.LifeAreaId = null;
    var bestScore : Nat = 0;
    for (areaId in allAreaIds.values()) {
      switch (scores.get(areaId)) {
        case (?s) {
          if (s.score > bestScore) {
            bestScore := s.score;
            bestId := ?areaId;
          };
        };
        case null {};
      };
    };
    bestId;
  };

  // Returns the area with the lowest score
  public func findLowestArea(
    scores : Map.Map<Common.LifeAreaId, Types.LifeAreaScore>,
  ) : ?Common.LifeAreaId {
    var worstId : ?Common.LifeAreaId = null;
    var worstScore : Nat = 11;
    for (areaId in allAreaIds.values()) {
      switch (scores.get(areaId)) {
        case (?s) {
          if (s.score < worstScore) {
            worstScore := s.score;
            worstId := ?areaId;
          };
        };
        case null {
          if (5 < worstScore) {
            worstScore := 5;
            worstId := ?areaId;
          };
        };
      };
    };
    worstId;
  };

  // Detect compensation pattern: area A ≥ 7, related area B ≤ 4
  // Returns pairs of (high area, low related area)
  public func detectCompensationPatterns(
    scores : Map.Map<Common.LifeAreaId, Types.LifeAreaScore>,
  ) : [(Common.LifeAreaId, Common.LifeAreaId)] {
    // Define compensation relationships: if A is high, B tends to suffer
    let pairs : [(Common.LifeAreaId, Common.LifeAreaId)] = [
      (#career, #spirit),
      (#career, #adventure),
      (#career, #family),
      (#career, #friendship),
      (#finance, #adventure),
      (#mind, #health),
    ];
    let found = List.empty<(Common.LifeAreaId, Common.LifeAreaId)>();
    for ((high, low) in pairs.values()) {
      let highScore = getScoreValue(scores, high);
      let lowScore = getScoreValue(scores, low);
      if (highScore >= 7 and lowScore <= 4) {
        found.add((high, low));
      };
    };
    found.toArray();
  };

  // Detect neglect cascade: an area at ≤ 3 for current check
  // Returns list of neglected area IDs
  public func detectNeglectedAreas(
    scores : Map.Map<Common.LifeAreaId, Types.LifeAreaScore>,
  ) : [Common.LifeAreaId] {
    let neglected = List.empty<Common.LifeAreaId>();
    for (areaId in allAreaIds.values()) {
      if (getScoreValue(scores, areaId) <= 3) {
        neglected.add(areaId);
      };
    };
    neglected.toArray();
  };

  // Detect momentum window: multiple areas ≥ 7 simultaneously
  // Returns rising areas
  public func detectMomentumAreas(
    scores : Map.Map<Common.LifeAreaId, Types.LifeAreaScore>,
  ) : [Common.LifeAreaId] {
    let rising = List.empty<Common.LifeAreaId>();
    for (areaId in allAreaIds.values()) {
      if (getScoreValue(scores, areaId) >= 7) {
        rising.add(areaId);
      };
    };
    rising.toArray();
  };

  // Hidden driver: the area most correlated with overall life score.
  // Heuristic: area whose score deviates most from the mean.
  public func findHiddenDriver(
    scores : Map.Map<Common.LifeAreaId, Types.LifeAreaScore>,
  ) : ?Common.LifeAreaId {
    let total = allAreaIds.foldLeft(0, func(acc, id) {
      acc + getScoreValue(scores, id)
    });
    let mean = total / 12;
    var maxDev : Nat = 0;
    var driverId : ?Common.LifeAreaId = null;
    for (areaId in allAreaIds.values()) {
      let s = getScoreValue(scores, areaId);
      let sInt : Int = s.toInt();
      let meanInt : Int = mean.toInt();
      let dev = (if (sInt >= meanInt) sInt - meanInt else meanInt - sInt).toNat();
      if (dev > maxDev) {
        maxDev := dev;
        driverId := ?areaId;
      };
    };
    driverId;
  };

  // ──────────────────────────────────────────────
  // Today's Brief
  // ──────────────────────────────────────────────
  public type TodaysBrief = {
    whatMatters : Text;
    whatToWatch : Text;
    whatToRelease : Text;
  };

  public func computeTodaysBrief(
    scores : Map.Map<Common.LifeAreaId, Types.LifeAreaScore>,
  ) : TodaysBrief {
    let lowestId = findLowestArea(scores);
    let highestId = findHighestArea(scores);
    let neglected = detectNeglectedAreas(scores);

    let whatMatters = switch (lowestId) {
      case (?id) "Focus on " # areaLabel(id) # " — it's your lowest area right now and the highest leverage point.";
      case null "All areas are balanced. Use today to maintain momentum across the wheel.";
    };

    let whatToWatch = if (neglected.size() > 0) {
      let areaName = areaLabel(neglected[0]);
      areaName # " has been low for a while. Watch it closely — this is where drift compounds quietly.";
    } else {
      switch (findSecondLowest(scores)) {
        case (?id) areaLabel(id) # " is starting to slip. Worth keeping an eye on.";
        case null "No critical alerts. You're holding steady.";
      };
    };

    let whatToRelease = switch (highestId) {
      case (?id) "You may be over-indexing on " # areaLabel(id) # ". Consider whether more effort here is actually moving the needle.";
      case null "Energy seems well-distributed. No area is dominating at the expense of others.";
    };

    { whatMatters; whatToWatch; whatToRelease };
  };

  // ──────────────────────────────────────────────
  // Weekly Wheel Reading
  // ──────────────────────────────────────────────
  public func generateWheelReading(
    currentScore : Nat,
    previousScore : Nat,
    bestAreaId : ?Common.LifeAreaId,
    worstAreaId : ?Common.LifeAreaId,
    style : Common.CommunicationStyle,
  ) : Text {
    let delta : Int = currentScore.toInt() - previousScore.toInt();
    let direction = if (delta > 0) "up " # delta.toText() # " points"
                    else if (delta < 0) "down " # ((-delta).toText()) # " points"
                    else "unchanged";

    let bestPart = switch (bestAreaId) {
      case (?id) areaLabel(id);
      case null "several areas";
    };

    let worstPart = switch (worstAreaId) {
      case (?id) areaLabel(id);
      case null "some areas";
    };

    switch (style) {
      case (#brief) {
        "Life Score: " # currentScore.toText() # " (" # direction # "). Best: " # bestPart # ". Watch: " # worstPart # ".";
      };
      case (#minimal) {
        "Score " # currentScore.toText() # ". Watch " # worstPart # ".";
      };
      case (#detailed) {
        "Your Life Score this week is " # currentScore.toText() # " — " # direction # " from last week. " #
        "The strongest momentum came from " # bestPart # ", which is making a real difference. " #
        "At the same time, " # worstPart # " has been quiet and may need some intentional attention. " #
        "The goal isn't perfection in any one area — it's a slow, sustainable rise across all twelve. You're doing the work.";
      };
      case _ {
        // conversational (default)
        "Here's your week. Your Life Score is " # currentScore.toText() # " — " # direction # " from last week. " #
        "The gains came from " # bestPart # ". The area to watch is " # worstPart # ". " #
        "Remember: a rising tide across all twelve is the goal. Progress, not perfection.";
      };
    };
  };

  // ──────────────────────────────────────────────
  // ARIA mood computation from scores
  // ──────────────────────────────────────────────
  public func computeAriaMood(
    scores : Map.Map<Common.LifeAreaId, Types.LifeAreaScore>,
  ) : Common.AriaMood {
    let lifeScore = computeLifeScore(scores);
    let neglected = detectNeglectedAreas(scores);
    if (lifeScore < 40) {
      #heavy;
    } else if (neglected.size() > 0) {
      #alert;
    } else if (lifeScore > 70) {
      #growth;
    } else {
      #calm;
    };
  };

  // ──────────────────────────────────────────────
  // Private helpers
  // ──────────────────────────────────────────────
  func getScoreValue(scores : Map.Map<Common.LifeAreaId, Types.LifeAreaScore>, id : Common.LifeAreaId) : Nat {
    switch (scores.get(id)) {
      case (?s) s.score;
      case null 5;
    };
  };

  func findSecondLowest(scores : Map.Map<Common.LifeAreaId, Types.LifeAreaScore>) : ?Common.LifeAreaId {
    var lowest : Nat = 11;
    var second : Nat = 11;
    var lowestId : ?Common.LifeAreaId = null;
    var secondId : ?Common.LifeAreaId = null;
    for (areaId in allAreaIds.values()) {
      let s = getScoreValue(scores, areaId);
      if (s < lowest) {
        second := lowest;
        secondId := lowestId;
        lowest := s;
        lowestId := ?areaId;
      } else if (s < second) {
        second := s;
        secondId := ?areaId;
      };
    };
    secondId;
  };

  func areaIdsEqual(a : Common.LifeAreaId, b : Common.LifeAreaId) : Bool {
    switch (a, b) {
      case (#mind, #mind) true;
      case (#health, #health) true;
      case (#spirit, #spirit) true;
      case (#creativity, #creativity) true;
      case (#love, #love) true;
      case (#family, #family) true;
      case (#friendship, #friendship) true;
      case (#community, #community) true;
      case (#career, #career) true;
      case (#finance, #finance) true;
      case (#adventure, #adventure) true;
      case (#environment, #environment) true;
      case _ false;
    };
  };

  // Exported compare for LifeAreaId — used by mixins operating on Map<LifeAreaId, _>
  public func compareAreaId(a : Common.LifeAreaId, b : Common.LifeAreaId) : Order.Order {
    LifeAreaId.compare(a, b);
  };

  public func areaLabel(id : Common.LifeAreaId) : Text {
    switch (id) {
      case (#mind) "Mind & Intellect";
      case (#health) "Health & Fitness";
      case (#spirit) "Spirit & Purpose";
      case (#creativity) "Creativity & Expression";
      case (#love) "Love & Intimacy";
      case (#family) "Family";
      case (#friendship) "Friendship & Social Life";
      case (#community) "Community & Contribution";
      case (#career) "Career & Mission";
      case (#finance) "Financial Life";
      case (#adventure) "Adventure & Experiences";
      case (#environment) "Environment & Surroundings";
    };
  };
};
