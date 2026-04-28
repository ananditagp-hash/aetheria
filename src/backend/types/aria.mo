import Common "common";

module {
  public type AriaState = {
    var mood : Common.AriaMood;
    var communicationStyle : Common.CommunicationStyle;
    var lastWheelReadingAt : ?Common.Timestamp;
    var updatedAt : Common.Timestamp;
  };

  public type AriaStatePublic = {
    mood : Common.AriaMood;
    communicationStyle : Common.CommunicationStyle;
    lastWheelReadingAt : ?Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  public type AriaInsight = {
    id : Nat;
    text : Text;
    areaId : ?Common.LifeAreaId;
    insightType : Common.InsightType;
    timestamp : Common.Timestamp;
  };
};
