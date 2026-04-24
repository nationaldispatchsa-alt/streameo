import Types "../types/videos";
import List "mo:core/List";
import Map "mo:core/Map";
import Set "mo:core/Set";
import Principal "mo:core/Principal";

module {
  public type VideoInternal = {
    id : Types.VideoId;
    creatorId : Principal;
    creatorName : Text;
    caption : Text;
    videoUrl : Text;
    thumbnailUrl : Text;
    audioMeta : ?Types.AudioMeta;
    var likeCount : Nat;
    var commentCount : Nat;
    var shareCount : Nat;
    var saveCount : Nat;
    var voiceCommentCount : Nat;
    likedBy : Set.Set<Principal>;
    savedBy : Set.Set<Principal>;
    voiceComments : List.List<Types.VoiceComment>;
  };

  public type VoiceCommentStore = Map.Map<Types.VideoId, List.List<Types.VoiceComment>>;

  /// Seed the videos list with sample content if empty
  public func seedSampleVideos(videos : List.List<VideoInternal>, nextId : { var value : Nat }) {
    if (videos.size() > 0) return;

    let samples : [(Text, Text, Text, Text, ?Types.AudioMeta)] = [
      (
        "Streameo Creator",
        "Welcome to Streameo! 🎬 Swipe up for more",
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400",
        ?{ soundName = "Original Sound"; artistName = ?"Streameo"; audioUrl = null; spotifyUrl = null },
      ),
      (
        "TechVibes",
        "The future is now! Check out this incredible tech 🚀",
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400",
        ?{ soundName = "Neon Lights"; artistName = ?"ElectroWave"; audioUrl = null; spotifyUrl = ?"https://open.spotify.com/track/example1" },
      ),
      (
        "NatureLovers",
        "Earth is beautiful 🌍 Let's protect it",
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400",
        ?{ soundName = "Forest Sounds"; artistName = ?"NatureVibes"; audioUrl = null; spotifyUrl = null },
      ),
      (
        "UrbanDancer",
        "Street moves that hit different 🔥 #dance #streetstyle",
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        "https://images.unsplash.com/photo-1535525153412-5a42439a210d?w=400",
        ?{ soundName = "Urban Beats"; artistName = ?"DJ Metro"; audioUrl = null; spotifyUrl = ?"https://open.spotify.com/track/example2" },
      ),
      (
        "ChefMaria",
        "5-minute pasta that tastes like heaven 🍝 Recipe in comments!",
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
        "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400",
        ?{ soundName = "Cooking Vibes"; artistName = ?"KitchenSounds"; audioUrl = null; spotifyUrl = null },
      ),
    ];

    for ((creatorName, caption, videoUrl, thumbnailUrl, audioMeta) in samples.values()) {
      let id = nextId.value;
      nextId.value += 1;
      let v : VideoInternal = {
        id;
        creatorId = Principal.fromText("2vxsx-fae"); // anonymous as placeholder
        creatorName;
        caption;
        videoUrl;
        thumbnailUrl;
        audioMeta;
        var likeCount = 0;
        var commentCount = 0;
        var shareCount = 0;
        var saveCount = 0;
        var voiceCommentCount = 0;
        likedBy = Set.empty<Principal>();
        savedBy = Set.empty<Principal>();
        voiceComments = List.empty<Types.VoiceComment>();
      };
      videos.add(v);
    };
  };

  /// Convert internal video to public type, including caller's like/save status
  public func toPublic(self : VideoInternal, caller : ?Principal) : Types.Video {
    let isLiked = switch (caller) {
      case (?c) self.likedBy.contains(c);
      case null false;
    };
    let isSaved = switch (caller) {
      case (?c) self.savedBy.contains(c);
      case null false;
    };
    {
      id = self.id;
      creatorId = self.creatorId;
      creatorName = self.creatorName;
      caption = self.caption;
      videoUrl = self.videoUrl;
      thumbnailUrl = self.thumbnailUrl;
      audioMeta = self.audioMeta;
      likeCount = self.likeCount;
      commentCount = self.commentCount;
      shareCount = self.shareCount;
      saveCount = self.saveCount;
      voiceCommentCount = self.voiceCommentCount;
      isLiked;
      isSaved;
    };
  };

  /// Get a paginated page of videos starting after cursor
  public func getFeedPage(
    videos : List.List<VideoInternal>,
    cursor : ?Types.VideoId,
    limit : Nat,
    caller : ?Principal,
  ) : Types.VideoFeedPage {
    let result = List.empty<Types.Video>();
    var started = cursor == null;
    var count = 0;
    var nextCursor : ?Types.VideoId = null;

    for (v in videos.values()) {
      if (not started) {
        switch (cursor) {
          case (?c) { if (v.id == c) started := true };
          case null started := true;
        };
      } else if (count < limit) {
        result.add(toPublic(v, caller));
        count += 1;
      } else {
        if (nextCursor == null) nextCursor := ?v.id;
      };
    };

    { videos = result.toArray(); nextCursor; hasMore = nextCursor != null };
  };

  /// Toggle like on a video; returns updated like info
  public func toggleLike(
    videos : List.List<VideoInternal>,
    videoId : Types.VideoId,
    caller : Principal,
  ) : ?Types.LikeResult {
    switch (videos.find(func(v) { v.id == videoId })) {
      case null null;
      case (?v) {
        let isNowLiked = if (v.likedBy.contains(caller)) {
          v.likedBy.remove(caller);
          if (v.likeCount > 0) v.likeCount -= 1;
          false;
        } else {
          v.likedBy.add(caller);
          v.likeCount += 1;
          true;
        };
        ?{ videoId; likeCount = v.likeCount; isLiked = isNowLiked };
      };
    };
  };

  /// Toggle save on a video; returns updated save info
  public func toggleSave(
    videos : List.List<VideoInternal>,
    videoId : Types.VideoId,
    caller : Principal,
  ) : ?Types.SaveResult {
    switch (videos.find(func(v) { v.id == videoId })) {
      case null null;
      case (?v) {
        let isNowSaved = if (v.savedBy.contains(caller)) {
          v.savedBy.remove(caller);
          if (v.saveCount > 0) v.saveCount -= 1;
          false;
        } else {
          v.savedBy.add(caller);
          v.saveCount += 1;
          true;
        };
        ?{ videoId; saveCount = v.saveCount; isSaved = isNowSaved };
      };
    };
  };

  /// Add a new video
  public func addVideo(
    videos : List.List<VideoInternal>,
    nextId : { var value : Nat },
    creatorId : Principal,
    creatorName : Text,
    caption : Text,
    videoUrl : Text,
    thumbnailUrl : Text,
    audioMeta : ?Types.AudioMeta,
  ) : Types.Video {
    let id = nextId.value;
    nextId.value += 1;
    let v : VideoInternal = {
      id;
      creatorId;
      creatorName;
      caption;
      videoUrl;
      thumbnailUrl;
      audioMeta;
      var likeCount = 0;
      var commentCount = 0;
      var shareCount = 0;
      var saveCount = 0;
      var voiceCommentCount = 0;
      likedBy = Set.empty<Principal>();
      savedBy = Set.empty<Principal>();
      voiceComments = List.empty<Types.VoiceComment>();
    };
    videos.add(v);
    toPublic(v, ?creatorId);
  };

  /// Get a single video by id
  public func getVideo(
    videos : List.List<VideoInternal>,
    videoId : Types.VideoId,
    caller : ?Principal,
  ) : ?Types.Video {
    switch (videos.find(func(v) { v.id == videoId })) {
      case null null;
      case (?v) ?toPublic(v, caller);
    };
  };

  /// Add a voice comment to a video
  public func addVoiceComment(
    videos : List.List<VideoInternal>,
    nextCommentId : { var value : Nat },
    args : Types.AddVoiceCommentArgs,
    author : Principal,
    now : Int,
  ) : ?Types.VoiceComment {
    switch (videos.find(func(v) { v.id == args.videoId })) {
      case null null;
      case (?v) {
        let id = nextCommentId.value;
        nextCommentId.value += 1;
        let comment : Types.VoiceComment = {
          id;
          authorPrincipal = author;
          audioUrl = args.audioUrl;
          durationSeconds = args.durationSeconds;
          createdAt = now;
        };
        v.voiceComments.add(comment);
        v.voiceCommentCount += 1;
        ?comment;
      };
    };
  };

  /// Get paginated voice comments for a video
  public func getVoiceComments(
    videos : List.List<VideoInternal>,
    videoId : Types.VideoId,
    cursor : ?Nat,
    limit : Nat,
  ) : Types.VoiceCommentPage {
    switch (videos.find(func(v) { v.id == videoId })) {
      case null ({ comments = []; nextCursor = null; hasMore = false });
      case (?v) {
        let result = List.empty<Types.VoiceComment>();
        var started = cursor == null;
        var count = 0;
        var nextCursor : ?Nat = null;

        for (c in v.voiceComments.values()) {
          if (not started) {
            switch (cursor) {
              case (?cid) { if (c.id == cid) started := true };
              case null started := true;
            };
          } else if (count < limit) {
            result.add(c);
            count += 1;
          } else {
            if (nextCursor == null) nextCursor := ?c.id;
          };
        };

        { comments = result.toArray(); nextCursor; hasMore = nextCursor != null };
      };
    };
  };

  /// Get saved videos for a user
  public func getSavedVideos(
    videos : List.List<VideoInternal>,
    caller : Principal,
    cursor : ?Types.VideoId,
    limit : Nat,
  ) : Types.VideoFeedPage {
    let result = List.empty<Types.Video>();
    var started = cursor == null;
    var count = 0;
    var nextCursor : ?Types.VideoId = null;

    for (v in videos.values()) {
      if (v.savedBy.contains(caller)) {
        if (not started) {
          switch (cursor) {
            case (?c) { if (v.id == c) started := true };
            case null started := true;
          };
        } else if (count < limit) {
          result.add(toPublic(v, ?caller));
          count += 1;
        } else {
          if (nextCursor == null) nextCursor := ?v.id;
        };
      };
    };

    { videos = result.toArray(); nextCursor; hasMore = nextCursor != null };
  };
};
