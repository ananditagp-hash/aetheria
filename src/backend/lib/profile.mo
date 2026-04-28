import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Types "../types/profile";
import Common "../types/common";

module {
  public func createProfile(
    users : Map.Map<Common.UserId, Types.UserProfile>,
    id : Common.UserId,
    name : Text,
    now : Common.Timestamp,
  ) : Types.UserProfile {
    let profile : Types.UserProfile = {
      id;
      var name;
      var onboardingComplete = false;
      var onboardingAnswers = null;
      var themePreference = "midnight";
      createdAt = now;
    };
    users.add(id, profile);
    profile;
  };

  public func toPublic(self : Types.UserProfile) : Types.UserProfilePublic {
    {
      id = self.id;
      name = self.name;
      onboardingComplete = self.onboardingComplete;
      onboardingAnswers = self.onboardingAnswers;
      themePreference = self.themePreference;
      createdAt = self.createdAt;
    };
  };

  public func getProfile(
    users : Map.Map<Common.UserId, Types.UserProfile>,
    id : Common.UserId,
  ) : ?Types.UserProfile {
    users.get(id);
  };

  public func updateName(self : Types.UserProfile, name : Text) {
    self.name := name;
  };

  public func completeOnboarding(
    self : Types.UserProfile,
    answers : Types.OnboardingAnswers,
  ) {
    self.onboardingAnswers := ?answers;
    self.onboardingComplete := true;
  };

  public func setTheme(self : Types.UserProfile, theme : Text) {
    self.themePreference := theme;
  };

  public func deleteProfile(
    users : Map.Map<Common.UserId, Types.UserProfile>,
    id : Common.UserId,
  ) {
    users.remove(id);
  };
};
