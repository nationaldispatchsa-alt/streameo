import Types "../types/users";
import Map "mo:core/Map";
import Set "mo:core/Set";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

module {
  public type UserInternal = {
    id : Types.UserId;
    var displayName : Text;
    var bio : Text;
    var avatarUrl : ?Text;
    var phone : ?Text;
    var email : ?Text;
    var followerCount : Nat;
    var followingCount : Nat;
  };

  public type UsersStore = Map.Map<Types.UserId, UserInternal>;
  public type FollowsStore = Map.Map<Types.UserId, Set.Set<Types.UserId>>;
  public type TimestampStore = Map.Map<Types.UserId, Int>;

  /// Ensure a profile exists for caller; creates one if absent
  public func ensureProfile(
    users : UsersStore,
    createdAts : TimestampStore,
    userId : Types.UserId,
    now : Int,
  ) : () {
    switch (users.get(userId)) {
      case (?_) {};
      case null {
        let profile : UserInternal = {
          id = userId;
          var displayName = "User " # userId.toText().size().toText();
          var bio = "";
          var avatarUrl = null;
          var phone = null;
          var email = null;
          var followerCount = 0;
          var followingCount = 0;
        };
        users.add(userId, profile);
        createdAts.add(userId, now);
      };
    };
  };

  /// Get a user's public profile
  public func getProfile(
    users : UsersStore,
    createdAts : TimestampStore,
    userId : Types.UserId,
  ) : ?Types.UserProfile {
    switch (users.get(userId)) {
      case null null;
      case (?u) {
        let createdAt = switch (createdAts.get(userId)) {
          case (?t) t;
          case null 0;
        };
        ?toPublic(u, createdAt);
      };
    };
  };

  /// Update the caller's profile fields (only non-null args are applied)
  public func updateProfile(
    users : UsersStore,
    userId : Types.UserId,
    args : Types.UpdateProfileArgs,
  ) : Types.UserProfile {
    let u = switch (users.get(userId)) {
      case (?u) u;
      case null Runtime.trap("Profile not found — call getMyProfile first");
    };
    switch (args.displayName) { case (?v) u.displayName := v; case null {} };
    switch (args.bio) { case (?v) u.bio := v; case null {} };
    switch (args.avatarUrl) { case (?v) u.avatarUrl := ?v; case null {} };
    switch (args.phone) { case (?v) u.phone := ?v; case null {} };
    switch (args.email) { case (?v) u.email := ?v; case null {} };
    { id = u.id; displayName = u.displayName; bio = u.bio; avatarUrl = u.avatarUrl; phone = u.phone; email = u.email; followerCount = u.followerCount; followingCount = u.followingCount; createdAt = 0 };
  };

  /// Toggle follow/unfollow; returns updated follower count and follow status
  public func toggleFollow(
    users : UsersStore,
    follows : FollowsStore,
    followerId : Types.UserId,
    targetId : Types.UserId,
  ) : Types.FollowResult {
    // Get or create the follower's following set
    let followerSet = switch (follows.get(followerId)) {
      case (?s) s;
      case null {
        let s = Set.empty<Types.UserId>();
        follows.add(followerId, s);
        s;
      };
    };

    let isNowFollowing = if (followerSet.contains(targetId)) {
      // Unfollow
      followerSet.remove(targetId);
      // Decrement target's followerCount
      switch (users.get(targetId)) {
        case (?t) { if (t.followerCount > 0) t.followerCount -= 1 };
        case null {};
      };
      // Decrement follower's followingCount
      switch (users.get(followerId)) {
        case (?f) { if (f.followingCount > 0) f.followingCount -= 1 };
        case null {};
      };
      false;
    } else {
      // Follow
      followerSet.add(targetId);
      // Increment target's followerCount
      switch (users.get(targetId)) {
        case (?t) t.followerCount += 1;
        case null {};
      };
      // Increment follower's followingCount
      switch (users.get(followerId)) {
        case (?f) f.followingCount += 1;
        case null {};
      };
      true;
    };

    let followerCount = switch (users.get(targetId)) {
      case (?t) t.followerCount;
      case null 0;
    };

    { userId = targetId; followerCount; isFollowing = isNowFollowing };
  };

  /// Check if follower is following target
  public func isFollowing(
    follows : FollowsStore,
    followerId : Types.UserId,
    targetId : Types.UserId,
  ) : Bool {
    switch (follows.get(followerId)) {
      case (?s) s.contains(targetId);
      case null false;
    };
  };

  /// Get a paginated list of followers for a user
  public func getFollowers(
    follows : FollowsStore,
    users : UsersStore,
    createdAts : TimestampStore,
    targetId : Types.UserId,
    cursor : ?Types.UserId,
    limit : Nat,
  ) : Types.UserPage {
    // Collect all principals that follow targetId
    let result = List.empty<Types.UserProfile>();
    var started = cursor == null;
    var count = 0;
    var nextCursor : ?Types.UserId = null;

    follows.forEach(func(followerId, followingSet) {
      if (followingSet.contains(targetId)) {
        switch (cursor) {
          case (?c) {
            if (Principal.equal(followerId, c)) {
              started := true;
            } else if (started and count < limit) {
              switch (getProfile(users, createdAts, followerId)) {
                case (?p) { result.add(p); count += 1 };
                case null {};
              };
            } else if (started and count >= limit) {
              if (nextCursor == null) nextCursor := ?followerId;
            };
          };
          case null {
            if (count < limit) {
              switch (getProfile(users, createdAts, followerId)) {
                case (?p) { result.add(p); count += 1 };
                case null {};
              };
            } else {
              if (nextCursor == null) nextCursor := ?followerId;
            };
          };
        };
      };
    });

    { users = result.toArray(); nextCursor; hasMore = nextCursor != null };
  };

  /// Get a paginated list of users that targetId is following
  public func getFollowing(
    follows : FollowsStore,
    users : UsersStore,
    createdAts : TimestampStore,
    targetId : Types.UserId,
    cursor : ?Types.UserId,
    limit : Nat,
  ) : Types.UserPage {
    let followingSet = switch (follows.get(targetId)) {
      case (?s) s;
      case null return { users = []; nextCursor = null; hasMore = false };
    };

    let allFollowing = followingSet.toArray();
    let result = List.empty<Types.UserProfile>();
    var started = cursor == null;
    var count = 0;
    var nextCursor : ?Types.UserId = null;

    for (uid in allFollowing.values()) {
      if (not started) {
        switch (cursor) {
          case (?c) { if (Principal.equal(uid, c)) started := true };
          case null { started := true };
        };
      } else if (count < limit) {
        switch (getProfile(users, createdAts, uid)) {
          case (?p) { result.add(p); count += 1 };
          case null {};
        };
      } else {
        if (nextCursor == null) nextCursor := ?uid;
      };
    };

    { users = result.toArray(); nextCursor; hasMore = nextCursor != null };
  };

  /// Convert internal user to shared public profile
  public func toPublic(self : UserInternal, createdAt : Int) : Types.UserProfile {
    {
      id = self.id;
      displayName = self.displayName;
      bio = self.bio;
      avatarUrl = self.avatarUrl;
      phone = self.phone;
      email = self.email;
      followerCount = self.followerCount;
      followingCount = self.followingCount;
      createdAt;
    };
  };
};
