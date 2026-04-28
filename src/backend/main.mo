import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";

import ProfileTypes "types/profile";
import LifeAreaTypes "types/lifeAreas";
import PillarTypes "types/pillars";
import AriaTypes "types/aria";
import Common "types/common";

import ProfileMixin "mixins/profile-api";
import LifeAreasMixin "mixins/lifeAreas-api";
import PillarsMixin "mixins/pillars-api";
import AriaMixin "mixins/aria-api";

actor {
  // Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Profile domain
  let users = Map.empty<Common.UserId, ProfileTypes.UserProfile>();

  // Life Areas domain
  let allScores = Map.empty<Common.UserId, Map.Map<Common.LifeAreaId, LifeAreaTypes.LifeAreaScore>>();
  let allHistory = Map.empty<Common.UserId, List.List<LifeAreaTypes.LifeAreaHistoryEntry>>();
  let allGoals = Map.empty<Common.UserId, Map.Map<Common.LifeAreaId, LifeAreaTypes.LifeAreaGoal>>();
  let allLogs = Map.empty<Common.UserId, List.List<LifeAreaTypes.QuickLogEntry>>();
  let nextLogId : Common.Counter = { var value = 0 };

  // Body Pillar
  let allBodyEntries = Map.empty<Common.UserId, List.List<PillarTypes.BodyEntry>>();
  // Money Pillar
  let allSpending = Map.empty<Common.UserId, List.List<PillarTypes.SpendingEntry>>();
  let allSubscriptions = Map.empty<Common.UserId, List.List<PillarTypes.SubscriptionRecord>>();
  let allSavingsGoals = Map.empty<Common.UserId, PillarTypes.SavingsGoal>();
  let nextBodyId : Common.Counter = { var value = 0 };
  let nextSpendingId : Common.Counter = { var value = 0 };
  let nextSubId : Common.Counter = { var value = 0 };

  // ARIA domain (shared between lifeAreas and aria mixins)
  let allAriaStates = Map.empty<Common.UserId, AriaTypes.AriaState>();
  let allInsights = Map.empty<Common.UserId, List.List<AriaTypes.AriaInsight>>();
  let nextInsightId : Common.Counter = { var value = 0 };

  // Mixins
  include ProfileMixin(accessControlState, users);
  include LifeAreasMixin(accessControlState, allScores, allHistory, allGoals, allLogs, nextLogId, allAriaStates, allInsights, nextInsightId);
  include PillarsMixin(accessControlState, allBodyEntries, allSpending, allSubscriptions, allSavingsGoals, nextBodyId, nextSpendingId, nextSubId);
  include AriaMixin(accessControlState, allAriaStates, allInsights, nextInsightId);
};
