import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Types "../types/lifeAreas";
import AriaTypes "../types/aria";
import Common "../types/common";
import LifeAreasLib "../lib/lifeAreas";
import AriaLib "../lib/aria";

mixin (
  accessControlState : AccessControl.AccessControlState,
  allScores : Map.Map<Common.UserId, Map.Map<Common.LifeAreaId, Types.LifeAreaScore>>,
  allHistory : Map.Map<Common.UserId, List.List<Types.LifeAreaHistoryEntry>>,
  allGoals : Map.Map<Common.UserId, Map.Map<Common.LifeAreaId, Types.LifeAreaGoal>>,
  allLogs : Map.Map<Common.UserId, List.List<Types.QuickLogEntry>>,
  nextLogId : Common.Counter,
  allAriaStates : Map.Map<Common.UserId, AriaTypes.AriaState>,
  allInsights : Map.Map<Common.UserId, List.List<AriaTypes.AriaInsight>>,
  nextInsightId : Common.Counter,
) {
  func ensureScores(caller : Common.UserId) : Map.Map<Common.LifeAreaId, Types.LifeAreaScore> {
    switch (allScores.get(caller)) {
      case (?m) m;
      case null {
        let now = Time.now();
        let m = Map.empty<Common.LifeAreaId, Types.LifeAreaScore>();
        let hist = List.empty<Types.LifeAreaHistoryEntry>();
        for (s in LifeAreasLib.initScores(now).values()) {
          m.add(LifeAreasLib.compareAreaId, s.areaId, s);
          hist.add({ areaId = s.areaId; score = s.score; timestamp = now });
        };
        allScores.add(caller, m);
        allHistory.add(caller, hist);
        m;
      };
    };
  };

  func ensureHistory(caller : Common.UserId) : List.List<Types.LifeAreaHistoryEntry> {
    ignore ensureScores(caller);
    switch (allHistory.get(caller)) {
      case (?h) h;
      case null {
        let h = List.empty<Types.LifeAreaHistoryEntry>();
        allHistory.add(caller, h);
        h;
      };
    };
  };

  func ensureGoals(caller : Common.UserId) : Map.Map<Common.LifeAreaId, Types.LifeAreaGoal> {
    switch (allGoals.get(caller)) {
      case (?g) g;
      case null {
        let g = Map.empty<Common.LifeAreaId, Types.LifeAreaGoal>();
        allGoals.add(caller, g);
        g;
      };
    };
  };

  func ensureLogs(caller : Common.UserId) : List.List<Types.QuickLogEntry> {
    switch (allLogs.get(caller)) {
      case (?l) l;
      case null {
        let l = List.empty<Types.QuickLogEntry>();
        allLogs.add(caller, l);
        l;
      };
    };
  };

  func ensureLifeAreasAriaState(caller : Common.UserId) : AriaTypes.AriaState {
    switch (allAriaStates.get(caller)) {
      case (?s) s;
      case null {
        let s = AriaLib.initAriaState(Time.now());
        allAriaStates.add(caller, s);
        s;
      };
    };
  };

  func ensureLifeAreasInsights(caller : Common.UserId) : List.List<AriaTypes.AriaInsight> {
    switch (allInsights.get(caller)) {
      case (?l) l;
      case null {
        let l = List.empty<AriaTypes.AriaInsight>();
        allInsights.add(caller, l);
        l;
      };
    };
  };

  func syncAriaMood(caller : Common.UserId, scores : Map.Map<Common.LifeAreaId, Types.LifeAreaScore>) {
    let newMood = LifeAreasLib.computeAriaMood(scores);
    let now = Time.now();
    let state = ensureLifeAreasAriaState(caller);
    state.setMood(newMood, now);
  };

  public query ({ caller }) func getLifeAreaScores() : async [Types.LifeAreaScorePublic] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (allScores.get(caller)) {
      case (?scores) LifeAreasLib.getAllScores(scores);
      case null {
        let now = Time.now();
        LifeAreasLib.initScores(now).map<Types.LifeAreaScore, Types.LifeAreaScorePublic>(func(s) {
          s.toPublicScore()
        });
      };
    };
  };

  public shared ({ caller }) func updateLifeAreaScore(
    areaId : Common.LifeAreaId,
    score : Nat,
  ) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let scores = ensureScores(caller);
    let history = ensureHistory(caller);
    let now = Time.now();
    LifeAreasLib.updateScore(scores, history, areaId, score, now);
    syncAriaMood(caller, scores);
  };

  public query ({ caller }) func getLifeAreaHistory(
    areaId : ?Common.LifeAreaId,
    sinceNano : Int,
  ) : async [Types.LifeAreaHistoryEntry] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (allHistory.get(caller)) {
      case (?history) LifeAreasLib.getHistory(history, areaId, sinceNano);
      case null [];
    };
  };

  public query ({ caller }) func getLifeAreaGoals() : async [Types.LifeAreaGoalPublic] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (allGoals.get(caller)) {
      case (?goals) LifeAreasLib.getAllGoals(goals);
      case null [];
    };
  };

  public shared ({ caller }) func setLifeAreaGoal(
    areaId : Common.LifeAreaId,
    targetScore : Nat,
    intention : Text,
  ) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let goals = ensureGoals(caller);
    let now = Time.now();
    LifeAreasLib.setGoal(goals, areaId, targetScore, intention, now);
  };

  public shared ({ caller }) func addQuickLog(
    areaId : Common.LifeAreaId,
    text : Text,
  ) : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let logs = ensureLogs(caller);
    let id = nextLogId.value;
    nextLogId.value += 1;
    LifeAreasLib.addQuickLog(logs, id, areaId, text, Time.now());
  };

  public query ({ caller }) func getQuickLogs(
    areaId : ?Common.LifeAreaId,
  ) : async [Types.QuickLogEntry] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (allLogs.get(caller)) {
      case (?logs) LifeAreasLib.getQuickLogs(logs, areaId);
      case null [];
    };
  };

  public query ({ caller }) func getLifeScore() : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (allScores.get(caller)) {
      case (?scores) LifeAreasLib.computeLifeScore(scores);
      case null 50;
    };
  };

  public query ({ caller }) func getCompensationPatterns() : async [(Common.LifeAreaId, Common.LifeAreaId)] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (allScores.get(caller)) {
      case (?scores) LifeAreasLib.detectCompensationPatterns(scores);
      case null [];
    };
  };

  public query ({ caller }) func getNeglectedAreas() : async [Common.LifeAreaId] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (allScores.get(caller)) {
      case (?scores) LifeAreasLib.detectNeglectedAreas(scores);
      case null [];
    };
  };

  public query ({ caller }) func getMomentumAreas() : async [Common.LifeAreaId] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (allScores.get(caller)) {
      case (?scores) LifeAreasLib.detectMomentumAreas(scores);
      case null [];
    };
  };

  public query ({ caller }) func getHiddenDriver() : async ?Common.LifeAreaId {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (allScores.get(caller)) {
      case (?scores) LifeAreasLib.findHiddenDriver(scores);
      case null null;
    };
  };

  public query ({ caller }) func getTodaysBrief() : async {
    whatMatters : Text;
    whatToWatch : Text;
    whatToRelease : Text;
  } {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (allScores.get(caller)) {
      case (?scores) {
        let brief = LifeAreasLib.computeTodaysBrief(scores);
        { whatMatters = brief.whatMatters; whatToWatch = brief.whatToWatch; whatToRelease = brief.whatToRelease };
      };
      case null {
        {
          whatMatters = "Start by logging your life area scores to get personalized insights.";
          whatToWatch = "No data yet — your first check-in will reveal what needs attention.";
          whatToRelease = "Nothing to release until you've mapped where your energy is going.";
        };
      };
    };
  };

  public shared ({ caller }) func generateWeeklyWheelReading(previousScore : Nat) : async Text {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let now = Time.now();
    let (currentScore, bestArea, worstArea) = switch (allScores.get(caller)) {
      case (?scores) {
        let cs = LifeAreasLib.computeLifeScore(scores);
        let best = LifeAreasLib.findHighestArea(scores);
        let worst = LifeAreasLib.findLowestArea(scores);
        (cs, best, worst);
      };
      case null (50, null, null);
    };

    let style = switch (allAriaStates.get(caller)) {
      case (?state) state.communicationStyle;
      case null #conversational;
    };

    let reading = LifeAreasLib.generateWheelReading(currentScore, previousScore, bestArea, worstArea, style);

    let state = ensureLifeAreasAriaState(caller);
    state.recordWheelReading(now);

    reading;
  };

  // Generate ARIA imbalance alerts for neglected areas (score ≤ 3).
  // Alerts are stored as AriaInsights of type #cascade.
  public shared ({ caller }) func checkImbalanceAlerts() : async [AriaTypes.AriaInsight] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let now = Time.now();
    switch (allScores.get(caller)) {
      case (?scores) {
        let neglected = LifeAreasLib.detectNeglectedAreas(scores);
        let insights = ensureLifeAreasInsights(caller);
        let generated = List.empty<AriaTypes.AriaInsight>();
        for (areaId in neglected.values()) {
          let areaLabel = LifeAreasLib.areaLabel(areaId);
          let text = areaLabel # " has been at a low score for a while. That's one of the areas most linked to your sense of aliveness. No pressure — but it's worth noticing.";
          let id = nextInsightId.value;
          nextInsightId.value += 1;
          let insight : AriaTypes.AriaInsight = {
            id;
            text;
            areaId = ?areaId;
            insightType = #cascade;
            timestamp = now;
          };
          insights.add(insight);
          generated.add(insight);
        };
        generated.toArray();
      };
      case null [];
    };
  };
};
