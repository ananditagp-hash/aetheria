import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Types "../types/profile";
import Common "../types/common";
import ProfileLib "../lib/profile";

mixin (
  accessControlState : AccessControl.AccessControlState,
  users : Map.Map<Common.UserId, Types.UserProfile>,
) {
  // Returns the caller's profile, creating it if this is first login.
  public shared ({ caller }) func getCallerUserProfile() : async ?Types.UserProfilePublic {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (ProfileLib.getProfile(users, caller)) {
      case (?p) ?p.toPublic();
      case null null;
    };
  };

  // Create or update the caller's display name.
  public shared ({ caller }) func saveCallerUserProfile(name : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let now = Time.now();
    switch (ProfileLib.getProfile(users, caller)) {
      case (?p) p.updateName(name);
      case null ignore ProfileLib.createProfile(users, caller, name, now);
    };
  };

  public shared ({ caller }) func completeOnboarding(
    answers : Types.OnboardingAnswers,
  ) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (ProfileLib.getProfile(users, caller)) {
      case (?p) p.completeOnboarding(answers);
      case null Runtime.trap("Profile not found — call saveCallerUserProfile first");
    };
  };

  public shared ({ caller }) func setThemePreference(theme : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (ProfileLib.getProfile(users, caller)) {
      case (?p) p.setTheme(theme);
      case null Runtime.trap("Profile not found");
    };
  };

  public query ({ caller }) func getUserProfile(user : Common.UserId) : async ?Types.UserProfilePublic {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    switch (ProfileLib.getProfile(users, user)) {
      case (?p) ?p.toPublic();
      case null null;
    };
  };

  public query ({ caller }) func exportCallerData() : async {
    profile : ?Types.UserProfilePublic;
  } {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let profile = switch (ProfileLib.getProfile(users, caller)) {
      case (?p) ?p.toPublic();
      case null null;
    };
    { profile };
  };

  public shared ({ caller }) func deleteCallerData() : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ProfileLib.deleteProfile(users, caller);
  };
};
