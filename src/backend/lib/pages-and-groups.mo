import Types "../types/pages-and-groups";
import Map "mo:core/Map";
import List "mo:core/List";
import Set "mo:core/Set";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

module {
  // ── Internal state types ───────────────────────────────────────────────

  public type PageInternal = {
    id : Types.PageId;
    var name : Text;
    var description : Text;
    var coverImageUrl : ?Text;
    ownerPrincipal : Principal;
    var followerCount : Nat;
    isPublic : Bool;
    createdAt : Types.Timestamp;
    followers : Set.Set<Principal>;
  };

  public type PagePostInternal = {
    id : Nat;
    pageId : Types.PageId;
    authorPrincipal : Principal;
    content : Text;
    imageUrl : ?Text;
    videoUrl : ?Text;
    var likeCount : Nat;
    createdAt : Types.Timestamp;
    likedBy : Set.Set<Principal>;
  };

  public type GroupInternal = {
    id : Types.GroupId;
    var name : Text;
    var description : Text;
    var coverImageUrl : ?Text;
    creatorPrincipal : Principal;
    var memberCount : Nat;
    isPublic : Bool;
    createdAt : Types.Timestamp;
  };

  public type GroupPostInternal = {
    id : Nat;
    groupId : Types.GroupId;
    authorPrincipal : Principal;
    content : Text;
    imageUrl : ?Text;
    videoUrl : ?Text;
    var likeCount : Nat;
    createdAt : Types.Timestamp;
    likedBy : Set.Set<Principal>;
  };

  public type PagesStore = Map.Map<Types.PageId, PageInternal>;
  public type PagePostsStore = Map.Map<Types.PageId, List.List<PagePostInternal>>;
  public type GroupsStore = Map.Map<Types.GroupId, GroupInternal>;
  public type GroupPostsStore = Map.Map<Types.GroupId, List.List<GroupPostInternal>>;
  public type GroupMembersStore = Map.Map<Types.GroupId, Map.Map<Principal, Types.GroupMember>>;

  // ── Page helpers ────────────────────────────────────────────────────────

  public func createPage(
    pages : PagesStore,
    nextPageId : { var value : Nat },
    owner : Principal,
    args : Types.CreatePageArgs,
    now : Types.Timestamp,
  ) : Types.Page {
    let id = nextPageId.value;
    nextPageId.value += 1;
    let page : PageInternal = {
      id;
      var name = args.name;
      var description = args.description;
      var coverImageUrl = args.coverImageUrl;
      ownerPrincipal = owner;
      var followerCount = 0;
      isPublic = args.isPublic;
      createdAt = now;
      followers = Set.empty<Principal>();
    };
    pages.add(id, page);
    toPublicPage(page);
  };

  public func getPage(
    pages : PagesStore,
    pageId : Types.PageId,
  ) : ?Types.Page {
    switch (pages.get(pageId)) {
      case null null;
      case (?p) ?toPublicPage(p);
    };
  };

  public func toggleFollowPage(
    pages : PagesStore,
    pageId : Types.PageId,
    follower : Principal,
  ) : Bool {
    switch (pages.get(pageId)) {
      case null Runtime.trap("Page not found");
      case (?p) {
        if (p.followers.contains(follower)) {
          p.followers.remove(follower);
          if (p.followerCount > 0) p.followerCount -= 1;
          false;
        } else {
          p.followers.add(follower);
          p.followerCount += 1;
          true;
        };
      };
    };
  };

  public func getPages(
    pages : PagesStore,
    cursor : ?Types.PageId,
    limit : Nat,
    onlyPublic : Bool,
  ) : Types.PageListPage {
    let result = List.empty<Types.Page>();
    var started = cursor == null;
    var count = 0;
    var nextCursor : ?Types.PageId = null;

    for ((pid, page) in pages.entries()) {
      if (not onlyPublic or page.isPublic) {
        if (not started) {
          switch (cursor) {
            case (?c) { if (pid == c) started := true };
            case null started := true;
          };
        } else if (count < limit) {
          result.add(toPublicPage(page));
          count += 1;
        } else {
          if (nextCursor == null) nextCursor := ?pid;
        };
      };
    };

    { pages = result.toArray(); nextCursor; hasMore = nextCursor != null };
  };

  public func postToPage(
    pagePostsStore : PagePostsStore,
    nextPostId : { var value : Nat },
    caller : Principal,
    args : Types.CreatePagePostArgs,
    now : Types.Timestamp,
  ) : Types.PagePost {
    let id = nextPostId.value;
    nextPostId.value += 1;
    let post : PagePostInternal = {
      id;
      pageId = args.pageId;
      authorPrincipal = caller;
      content = args.content;
      imageUrl = args.imageUrl;
      videoUrl = args.videoUrl;
      var likeCount = 0;
      createdAt = now;
      likedBy = Set.empty<Principal>();
    };
    let posts = switch (pagePostsStore.get(args.pageId)) {
      case (?list) list;
      case null {
        let list = List.empty<PagePostInternal>();
        pagePostsStore.add(args.pageId, list);
        list;
      };
    };
    posts.add(post);
    toPublicPagePost(post);
  };

  public func getPagePosts(
    pagePostsStore : PagePostsStore,
    pageId : Types.PageId,
    cursor : ?Nat,
    limit : Nat,
  ) : Types.PagePostPage {
    switch (pagePostsStore.get(pageId)) {
      case null ({ posts = []; nextCursor = null; hasMore = false });
      case (?posts) {
        let result = List.empty<Types.PagePost>();
        var started = cursor == null;
        var count = 0;
        var nextCursor : ?Nat = null;

        // newest first
        for (post in posts.reverseValues()) {
          if (not started) {
            switch (cursor) {
              case (?c) { if (post.id == c) started := true };
              case null started := true;
            };
          } else if (count < limit) {
            result.add(toPublicPagePost(post));
            count += 1;
          } else {
            if (nextCursor == null) nextCursor := ?post.id;
          };
        };

        { posts = result.toArray(); nextCursor; hasMore = nextCursor != null };
      };
    };
  };

  public func toPublicPage(self : PageInternal) : Types.Page {
    {
      id = self.id;
      name = self.name;
      description = self.description;
      coverImageUrl = self.coverImageUrl;
      ownerPrincipal = self.ownerPrincipal;
      followerCount = self.followerCount;
      isPublic = self.isPublic;
      createdAt = self.createdAt;
    };
  };

  public func toPublicPagePost(self : PagePostInternal) : Types.PagePost {
    {
      id = self.id;
      pageId = self.pageId;
      authorPrincipal = self.authorPrincipal;
      content = self.content;
      imageUrl = self.imageUrl;
      videoUrl = self.videoUrl;
      likeCount = self.likeCount;
      createdAt = self.createdAt;
    };
  };

  // ── Group helpers ───────────────────────────────────────────────────────

  public func createGroup(
    groups : GroupsStore,
    groupMembers : GroupMembersStore,
    nextGroupId : { var value : Nat },
    creator : Principal,
    args : Types.CreateGroupArgs,
    now : Types.Timestamp,
  ) : Types.Group {
    let id = nextGroupId.value;
    nextGroupId.value += 1;
    let group : GroupInternal = {
      id;
      var name = args.name;
      var description = args.description;
      var coverImageUrl = args.coverImageUrl;
      creatorPrincipal = creator;
      var memberCount = 1; // creator is first member
      isPublic = args.isPublic;
      createdAt = now;
    };
    groups.add(id, group);

    // Add creator as #creator role member
    let membersMap = Map.empty<Principal, Types.GroupMember>();
    membersMap.add(creator, {
      userId = creator;
      role = #creator;
      joinedAt = now;
    });
    groupMembers.add(id, membersMap);

    toPublicGroup(group);
  };

  public func getGroup(
    groups : GroupsStore,
    groupId : Types.GroupId,
  ) : ?Types.Group {
    switch (groups.get(groupId)) {
      case null null;
      case (?g) ?toPublicGroup(g);
    };
  };

  public func joinGroup(
    groups : GroupsStore,
    groupMembers : GroupMembersStore,
    groupId : Types.GroupId,
    member : Principal,
    now : Types.Timestamp,
  ) : Types.JoinGroupResult {
    switch (groups.get(groupId)) {
      case null Runtime.trap("Group not found");
      case (?g) {
        let membersMap = switch (groupMembers.get(groupId)) {
          case (?m) m;
          case null {
            let m = Map.empty<Principal, Types.GroupMember>();
            groupMembers.add(groupId, m);
            m;
          };
        };
        if (membersMap.containsKey(member)) {
          // already a member
          { groupId; memberCount = g.memberCount; isMember = true };
        } else {
          membersMap.add(member, {
            userId = member;
            role = #member;
            joinedAt = now;
          });
          g.memberCount += 1;
          { groupId; memberCount = g.memberCount; isMember = true };
        };
      };
    };
  };

  public func leaveGroup(
    groups : GroupsStore,
    groupMembers : GroupMembersStore,
    groupId : Types.GroupId,
    member : Principal,
  ) : Types.JoinGroupResult {
    switch (groups.get(groupId)) {
      case null Runtime.trap("Group not found");
      case (?g) {
        switch (groupMembers.get(groupId)) {
          case null ({ groupId; memberCount = g.memberCount; isMember = false });
          case (?membersMap) {
            if (membersMap.containsKey(member)) {
              membersMap.remove(member);
              if (g.memberCount > 0) g.memberCount -= 1;
            };
            { groupId; memberCount = g.memberCount; isMember = false };
          };
        };
      };
    };
  };

  public func getGroups(
    groups : GroupsStore,
    cursor : ?Types.GroupId,
    limit : Nat,
    onlyPublic : Bool,
  ) : Types.GroupListPage {
    let result = List.empty<Types.Group>();
    var started = cursor == null;
    var count = 0;
    var nextCursor : ?Types.GroupId = null;

    for ((gid, group) in groups.entries()) {
      if (not onlyPublic or group.isPublic) {
        if (not started) {
          switch (cursor) {
            case (?c) { if (gid == c) started := true };
            case null started := true;
          };
        } else if (count < limit) {
          result.add(toPublicGroup(group));
          count += 1;
        } else {
          if (nextCursor == null) nextCursor := ?gid;
        };
      };
    };

    { groups = result.toArray(); nextCursor; hasMore = nextCursor != null };
  };

  public func postToGroup(
    groupPostsStore : GroupPostsStore,
    groupMembers : GroupMembersStore,
    nextPostId : { var value : Nat },
    caller : Principal,
    args : Types.CreateGroupPostArgs,
    now : Types.Timestamp,
  ) : Types.GroupPost {
    // Verify caller is a member
    switch (groupMembers.get(args.groupId)) {
      case null Runtime.trap("Group not found");
      case (?membersMap) {
        if (not membersMap.containsKey(caller)) {
          Runtime.trap("Must be a group member to post");
        };
      };
    };

    let id = nextPostId.value;
    nextPostId.value += 1;
    let post : GroupPostInternal = {
      id;
      groupId = args.groupId;
      authorPrincipal = caller;
      content = args.content;
      imageUrl = args.imageUrl;
      videoUrl = args.videoUrl;
      var likeCount = 0;
      createdAt = now;
      likedBy = Set.empty<Principal>();
    };
    let posts = switch (groupPostsStore.get(args.groupId)) {
      case (?list) list;
      case null {
        let list = List.empty<GroupPostInternal>();
        groupPostsStore.add(args.groupId, list);
        list;
      };
    };
    posts.add(post);
    toPublicGroupPost(post);
  };

  public func getGroupPosts(
    groupPostsStore : GroupPostsStore,
    groupId : Types.GroupId,
    cursor : ?Nat,
    limit : Nat,
  ) : Types.GroupPostPage {
    switch (groupPostsStore.get(groupId)) {
      case null ({ posts = []; nextCursor = null; hasMore = false });
      case (?posts) {
        let result = List.empty<Types.GroupPost>();
        var started = cursor == null;
        var count = 0;
        var nextCursor : ?Nat = null;

        for (post in posts.reverseValues()) {
          if (not started) {
            switch (cursor) {
              case (?c) { if (post.id == c) started := true };
              case null started := true;
            };
          } else if (count < limit) {
            result.add(toPublicGroupPost(post));
            count += 1;
          } else {
            if (nextCursor == null) nextCursor := ?post.id;
          };
        };

        { posts = result.toArray(); nextCursor; hasMore = nextCursor != null };
      };
    };
  };

  public func getGroupMembers(
    groupMembers : GroupMembersStore,
    groupId : Types.GroupId,
    cursor : ?Principal,
    limit : Nat,
  ) : Types.GroupMemberPage {
    switch (groupMembers.get(groupId)) {
      case null ({ members = []; nextCursor = null; hasMore = false });
      case (?membersMap) {
        let result = List.empty<Types.GroupMember>();
        var started = cursor == null;
        var count = 0;
        var nextCursor : ?Principal = null;

        for ((pid, member) in membersMap.entries()) {
          if (not started) {
            switch (cursor) {
              case (?c) { if (Principal.equal(pid, c)) started := true };
              case null started := true;
            };
          } else if (count < limit) {
            result.add(member);
            count += 1;
          } else {
            if (nextCursor == null) nextCursor := ?pid;
          };
        };

        { members = result.toArray(); nextCursor; hasMore = nextCursor != null };
      };
    };
  };

  public func toPublicGroup(self : GroupInternal) : Types.Group {
    {
      id = self.id;
      name = self.name;
      description = self.description;
      coverImageUrl = self.coverImageUrl;
      creatorPrincipal = self.creatorPrincipal;
      memberCount = self.memberCount;
      isPublic = self.isPublic;
      createdAt = self.createdAt;
    };
  };

  public func toPublicGroupPost(self : GroupPostInternal) : Types.GroupPost {
    {
      id = self.id;
      groupId = self.groupId;
      authorPrincipal = self.authorPrincipal;
      content = self.content;
      imageUrl = self.imageUrl;
      videoUrl = self.videoUrl;
      likeCount = self.likeCount;
      createdAt = self.createdAt;
    };
  };
};
