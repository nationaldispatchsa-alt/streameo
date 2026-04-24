import Types "../types/pages-and-groups";
import PagesGroupsLib "../lib/pages-and-groups";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";

mixin (
  pages : Map.Map<Types.PageId, PagesGroupsLib.PageInternal>,
  nextPageId : { var value : Nat },
  pagePostsStore : Map.Map<Types.PageId, List.List<PagesGroupsLib.PagePostInternal>>,
  nextPagePostId : { var value : Nat },
  groups : Map.Map<Types.GroupId, PagesGroupsLib.GroupInternal>,
  nextGroupId : { var value : Nat },
  groupPostsStore : Map.Map<Types.GroupId, List.List<PagesGroupsLib.GroupPostInternal>>,
  nextGroupPostId : { var value : Nat },
  groupMembers : Map.Map<Types.GroupId, Map.Map<Principal, Types.GroupMember>>,
) {
  // ── Pages API ──────────────────────────────────────────────────────────────

  /// Create a new page (authenticated)
  public shared ({ caller }) func createPage(args : Types.CreatePageArgs) : async Types.Page {
    if (caller.isAnonymous()) Runtime.trap("Authentication required");
    let now = Time.now();
    PagesGroupsLib.createPage(pages, nextPageId, caller, args, now);
  };

  /// Get a page by id
  public query func getPage(pageId : Types.PageId) : async ?Types.Page {
    PagesGroupsLib.getPage(pages, pageId);
  };

  /// Follow or unfollow a page
  public shared ({ caller }) func followPage(pageId : Types.PageId) : async Bool {
    if (caller.isAnonymous()) Runtime.trap("Authentication required");
    PagesGroupsLib.toggleFollowPage(pages, pageId, caller);
  };

  /// Get paginated list of pages
  public query func getPages(cursor : ?Types.PageId, limit : Nat) : async Types.PageListPage {
    let pageSize = if (limit == 0 or limit > 50) 20 else limit;
    PagesGroupsLib.getPages(pages, cursor, pageSize, true);
  };

  /// Post content to a page (owner only)
  public shared ({ caller }) func postToPage(args : Types.CreatePagePostArgs) : async Types.PagePost {
    if (caller.isAnonymous()) Runtime.trap("Authentication required");
    // Verify caller owns the page
    switch (PagesGroupsLib.getPage(pages, args.pageId)) {
      case null Runtime.trap("Page not found");
      case (?p) {
        if (p.ownerPrincipal != caller) Runtime.trap("Only the page owner can post");
      };
    };
    let now = Time.now();
    PagesGroupsLib.postToPage(pagePostsStore, nextPagePostId, caller, args, now);
  };

  /// Get paginated posts for a page
  public query func getPagePosts(pageId : Types.PageId, cursor : ?Nat, limit : Nat) : async Types.PagePostPage {
    let pageSize = if (limit == 0 or limit > 50) 20 else limit;
    PagesGroupsLib.getPagePosts(pagePostsStore, pageId, cursor, pageSize);
  };

  // ── Groups API ─────────────────────────────────────────────────────────────

  /// Create a new group (authenticated)
  public shared ({ caller }) func createGroup(args : Types.CreateGroupArgs) : async Types.Group {
    if (caller.isAnonymous()) Runtime.trap("Authentication required");
    let now = Time.now();
    PagesGroupsLib.createGroup(groups, groupMembers, nextGroupId, caller, args, now);
  };

  /// Get a group by id
  public query func getGroup(groupId : Types.GroupId) : async ?Types.Group {
    PagesGroupsLib.getGroup(groups, groupId);
  };

  /// Join a group (authenticated)
  public shared ({ caller }) func joinGroup(groupId : Types.GroupId) : async Types.JoinGroupResult {
    if (caller.isAnonymous()) Runtime.trap("Authentication required");
    let now = Time.now();
    PagesGroupsLib.joinGroup(groups, groupMembers, groupId, caller, now);
  };

  /// Leave a group (authenticated)
  public shared ({ caller }) func leaveGroup(groupId : Types.GroupId) : async Types.JoinGroupResult {
    if (caller.isAnonymous()) Runtime.trap("Authentication required");
    PagesGroupsLib.leaveGroup(groups, groupMembers, groupId, caller);
  };

  /// Get paginated list of groups
  public query func getGroups(cursor : ?Types.GroupId, limit : Nat) : async Types.GroupListPage {
    let pageSize = if (limit == 0 or limit > 50) 20 else limit;
    PagesGroupsLib.getGroups(groups, cursor, pageSize, true);
  };

  /// Post content to a group (members only)
  public shared ({ caller }) func postToGroup(args : Types.CreateGroupPostArgs) : async Types.GroupPost {
    if (caller.isAnonymous()) Runtime.trap("Authentication required");
    let now = Time.now();
    PagesGroupsLib.postToGroup(groupPostsStore, groupMembers, nextGroupPostId, caller, args, now);
  };

  /// Get paginated posts for a group
  public query func getGroupPosts(groupId : Types.GroupId, cursor : ?Nat, limit : Nat) : async Types.GroupPostPage {
    let pageSize = if (limit == 0 or limit > 50) 20 else limit;
    PagesGroupsLib.getGroupPosts(groupPostsStore, groupId, cursor, pageSize);
  };

  /// Get paginated members of a group
  public query func getGroupMembers(groupId : Types.GroupId, cursor : ?Principal, limit : Nat) : async Types.GroupMemberPage {
    let pageSize = if (limit == 0 or limit > 100) 20 else limit;
    PagesGroupsLib.getGroupMembers(groupMembers, groupId, cursor, pageSize);
  };
};
