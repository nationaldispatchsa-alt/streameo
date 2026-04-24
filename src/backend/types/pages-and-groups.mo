import Common "common";

module {
  public type PageId = Common.PageId;
  public type GroupId = Common.GroupId;
  public type Timestamp = Common.Timestamp;

  // ── Page types ──────────────────────────────────────────────────────────

  public type Page = {
    id : PageId;
    name : Text;
    description : Text;
    coverImageUrl : ?Text;
    ownerPrincipal : Principal;
    followerCount : Nat;
    isPublic : Bool;
    createdAt : Timestamp;
  };

  public type CreatePageArgs = {
    name : Text;
    description : Text;
    coverImageUrl : ?Text;
    isPublic : Bool;
  };

  public type PagePost = {
    id : Nat;
    pageId : PageId;
    authorPrincipal : Principal;
    content : Text;
    imageUrl : ?Text;
    videoUrl : ?Text;
    likeCount : Nat;
    createdAt : Timestamp;
  };

  public type CreatePagePostArgs = {
    pageId : PageId;
    content : Text;
    imageUrl : ?Text;
    videoUrl : ?Text;
  };

  public type PagePostPage = {
    posts : [PagePost];
    nextCursor : ?Nat;
    hasMore : Bool;
  };

  public type PageListPage = {
    pages : [Page];
    nextCursor : ?PageId;
    hasMore : Bool;
  };

  // ── Group types ─────────────────────────────────────────────────────────

  public type GroupRole = { #creator; #moderator; #member };

  public type GroupMember = {
    userId : Principal;
    role : GroupRole;
    joinedAt : Timestamp;
  };

  public type Group = {
    id : GroupId;
    name : Text;
    description : Text;
    coverImageUrl : ?Text;
    creatorPrincipal : Principal;
    memberCount : Nat;
    isPublic : Bool;
    createdAt : Timestamp;
  };

  public type CreateGroupArgs = {
    name : Text;
    description : Text;
    coverImageUrl : ?Text;
    isPublic : Bool;
  };

  public type GroupPost = {
    id : Nat;
    groupId : GroupId;
    authorPrincipal : Principal;
    content : Text;
    imageUrl : ?Text;
    videoUrl : ?Text;
    likeCount : Nat;
    createdAt : Timestamp;
  };

  public type CreateGroupPostArgs = {
    groupId : GroupId;
    content : Text;
    imageUrl : ?Text;
    videoUrl : ?Text;
  };

  public type GroupPostPage = {
    posts : [GroupPost];
    nextCursor : ?Nat;
    hasMore : Bool;
  };

  public type GroupListPage = {
    groups : [Group];
    nextCursor : ?GroupId;
    hasMore : Bool;
  };

  public type GroupMemberPage = {
    members : [GroupMember];
    nextCursor : ?Principal;
    hasMore : Bool;
  };

  public type JoinGroupResult = {
    groupId : GroupId;
    memberCount : Nat;
    isMember : Bool;
  };
};
