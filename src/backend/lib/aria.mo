import List "mo:core/List";
import Types "../types/aria";
import Common "../types/common";

module {
  public func initAriaState(now : Common.Timestamp) : Types.AriaState {
    {
      var mood = #calm;
      var communicationStyle = #conversational;
      var lastWheelReadingAt = null;
      var updatedAt = now;
    };
  };

  public func toPublic(self : Types.AriaState) : Types.AriaStatePublic {
    {
      mood = self.mood;
      communicationStyle = self.communicationStyle;
      lastWheelReadingAt = self.lastWheelReadingAt;
      updatedAt = self.updatedAt;
    };
  };

  public func setMood(
    self : Types.AriaState,
    mood : Common.AriaMood,
    now : Common.Timestamp,
  ) {
    self.mood := mood;
    self.updatedAt := now;
  };

  public func setCommunicationStyle(
    self : Types.AriaState,
    style : Common.CommunicationStyle,
    now : Common.Timestamp,
  ) {
    self.communicationStyle := style;
    self.updatedAt := now;
  };

  public func recordWheelReading(
    self : Types.AriaState,
    now : Common.Timestamp,
  ) {
    self.lastWheelReadingAt := ?now;
    self.updatedAt := now;
  };

  public func addInsight(
    insights : List.List<Types.AriaInsight>,
    nextId : Nat,
    text : Text,
    areaId : ?Common.LifeAreaId,
    insightType : Common.InsightType,
    now : Common.Timestamp,
  ) : Nat {
    insights.add({ id = nextId; text; areaId; insightType; timestamp = now });
    nextId;
  };

  public func getInsights(
    insights : List.List<Types.AriaInsight>,
    areaId : ?Common.LifeAreaId,
  ) : [Types.AriaInsight] {
    switch (areaId) {
      case null insights.toArray();
      case (?id) {
        insights.filter(func(e : Types.AriaInsight) : Bool {
          switch (e.areaId) {
            case (?eId) areaIdsEqual(eId, id);
            case null false;
          };
        }).toArray();
      };
    };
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
};
