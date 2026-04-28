import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Types "../types/aria";
import Common "../types/common";
import AriaLib "../lib/aria";

mixin (
  accessControlState : AccessControl.AccessControlState,
  allAriaStates : Map.Map<Common.UserId, Types.AriaState>,
  allInsights : Map.Map<Common.UserId, List.List<Types.AriaInsight>>,
  nextInsightId : Common.Counter,
) {
  func ensureAriaState(caller : Common.UserId) : Types.AriaState {
    switch (allAriaStates.get(caller)) {
      case (?s) s;
      case null {
        let s = AriaLib.initAriaState(Time.now());
        allAriaStates.add(caller, s);
        s;
      };
    };
  };

  func ensureInsights(caller : Common.UserId) : List.List<Types.AriaInsight> {
    switch (allInsights.get(caller)) {
      case (?l) l;
      case null {
        let l = List.empty<Types.AriaInsight>();
        allInsights.add(caller, l);
        l;
      };
    };
  };

  public query ({ caller }) func getAriaState() : async ?Types.AriaStatePublic {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (allAriaStates.get(caller)) {
      case (?s) ?s.toPublic();
      case null null;
    };
  };

  public shared ({ caller }) func setAriaMood(mood : Common.AriaMood) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let state = ensureAriaState(caller);
    state.setMood(mood, Time.now());
  };

  public shared ({ caller }) func setAriaCommunicationStyle(
    style : Common.CommunicationStyle,
  ) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let state = ensureAriaState(caller);
    state.setCommunicationStyle(style, Time.now());
  };

  public shared ({ caller }) func recordAriaWheelReading() : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let state = ensureAriaState(caller);
    state.recordWheelReading(Time.now());
  };

  public shared ({ caller }) func addAriaInsight(
    text : Text,
    areaId : ?Common.LifeAreaId,
    insightType : Common.InsightType,
  ) : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let insights = ensureInsights(caller);
    let id = nextInsightId.value;
    nextInsightId.value += 1;
    AriaLib.addInsight(insights, id, text, areaId, insightType, Time.now());
  };

  public query ({ caller }) func getAriaInsights(
    areaId : ?Common.LifeAreaId,
  ) : async [Types.AriaInsight] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (allInsights.get(caller)) {
      case (?insights) AriaLib.getInsights(insights, areaId);
      case null [];
    };
  };
};
