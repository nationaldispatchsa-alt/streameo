import Types "../types/users";
import UserLib "../lib/users";
import Map "mo:core/Map";
import Set "mo:core/Set";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";

mixin (
  users : Map.Map<Types.UserId, UserLib.UserInternal>,
  userCreatedAts : Map.Map<Types.UserId, Int>,
  follows : Map.Map<Types.UserId, Set.Set<Types.UserId>>,
) {
  /// Get the caller's own profile (creates one on first call)
  public shared ({ caller }) func getMyProfile() : async Types.UserProfile {
    if (caller.isAnonymous()) Runtime.trap("Authentication required");
    let now = Time.now();
    UserLib.ensureProfile(users, userCreatedAts, caller, now);
    switch (UserLib.getProfile(users, userCreatedAts, caller)) {
      case (?p) p;
      case null Runtime.trap("Profile creation failed");
    };
  };

  /// Get any user's public profile by principal
  public query func getUserProfile(userId : Types.UserId) : async ?Types.UserProfile {
    UserLib.getProfile(users, userCreatedAts, userId);
  };

  /// Update the caller's own profile
  public shared ({ caller }) func updateProfile(args : Types.UpdateProfileArgs) : async Types.UserProfile {
    if (caller.isAnonymous()) Runtime.trap("Authentication required");
    let now = Time.now();
    UserLib.ensureProfile(users, userCreatedAts, caller, now);
    UserLib.updateProfile(users, caller, args);
  };

  /// Follow or unfollow a user; returns updated follow state
  public shared ({ caller }) func toggleFollow(targetId : Types.UserId) : async Types.FollowResult {
    if (caller.isAnonymous()) Runtime.trap("Authentication required");
    UserLib.toggleFollow(users, follows, caller, targetId);
  };

  /// Get paginated list of followers for a user
  public query func getFollowers(userId : Types.UserId, cursor : ?Types.UserId, limit : Nat) : async Types.UserPage {
    let pageSize = if (limit == 0 or limit > 50) 20 else limit;
    UserLib.getFollowers(follows, users, userCreatedAts, userId, cursor, pageSize);
  };

  /// Get paginated list of users that userId is following
  public query func getFollowing(userId : Types.UserId, cursor : ?Types.UserId, limit : Nat) : async Types.UserPage {
    let pageSize = if (limit == 0 or limit > 50) 20 else limit;
    UserLib.getFollowing(follows, users, userCreatedAts, userId, cursor, pageSize);
  };
};
