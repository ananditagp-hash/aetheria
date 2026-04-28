import Common "common";

module {
  public type OnboardingAnswers = {
    mostImbalancedArea : Text;
    thingsToStopForgetting : Text;
    communicationStyle : Common.CommunicationStyle;
    usesWearable : Bool;
    goodWeekDescription : Text;
    oneThingToDelegate : Text;
    mostNeglectedAreas : [Common.LifeAreaId]; // max 3
  };

  public type UserProfile = {
    id : Common.UserId;
    var name : Text;
    var onboardingComplete : Bool;
    var onboardingAnswers : ?OnboardingAnswers;
    var themePreference : Text;
    createdAt : Common.Timestamp;
  };

  // Shared (API-boundary) version — no var fields
  public type UserProfilePublic = {
    id : Common.UserId;
    name : Text;
    onboardingComplete : Bool;
    onboardingAnswers : ?OnboardingAnswers;
    themePreference : Text;
    createdAt : Common.Timestamp;
  };
};
