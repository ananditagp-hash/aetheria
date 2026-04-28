module {
  public type UserId = Principal;
  public type Timestamp = Int; // nanoseconds, from Time.now()

  // Mutable counter — passed by reference into mixins instead of `var Nat`
  public type Counter = { var value : Nat };

  public type LifeAreaId = {
    #mind;
    #health;
    #spirit;
    #creativity;
    #love;
    #family;
    #friendship;
    #community;
    #career;
    #finance;
    #adventure;
    #environment;
  };

  public type AriaMood = {
    #calm;
    #alert;
    #heavy;
    #celebratory;
    #restMode;
    #checkIn;
    #growth;
  };

  public type CommunicationStyle = {
    #conversational;
    #brief;
    #detailed;
    #minimal;
  };

  public type InsightType = {
    #compensation;
    #cascade;
    #momentum;
    #hiddenDriver;
    #seasonal;
  };
};
