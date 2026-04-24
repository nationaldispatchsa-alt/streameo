import Common "common";

module {
  public type UserId = Common.UserId;

  public type UserProfile = {
    id : UserId;
    displayName : Text;
    bio : Text;
    avatarUrl : ?Text;
    phone : ?Text;
    email : ?Text;
    followerCount : Nat;
    followingCount : Nat;
    createdAt : Common.Timestamp;
  };

  public type UpdateProfileArgs = {
    displayName : ?Text;
    bio : ?Text;
    avatarUrl : ?Text;
    phone : ?Text;
    email : ?Text;
  };

  public type FollowResult = {
    userId : UserId;
    followerCount : Nat;
    isFollowing : Bool;
  };

  public type UserPage = {
    users : [UserProfile];
    nextCursor : ?UserId;
    hasMore : Bool;
  };
};
