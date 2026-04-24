module {
  public type VideoId = Nat;

  public type VoiceComment = {
    id : Nat;
    authorPrincipal : Principal;
    audioUrl : Text;
    durationSeconds : Nat;
    createdAt : Int;
  };

  public type Video = {
    id : VideoId;
    creatorId : Principal;
    creatorName : Text;
    caption : Text;
    videoUrl : Text;
    thumbnailUrl : Text;
    audioMeta : ?AudioMeta;
    likeCount : Nat;
    commentCount : Nat;
    shareCount : Nat;
    saveCount : Nat;
    voiceCommentCount : Nat;
    isSaved : Bool;
    isLiked : Bool;
  };

  public type AudioMeta = {
    soundName : Text;
    artistName : ?Text;
    audioUrl : ?Text;
    spotifyUrl : ?Text;
  };

  public type VideoFeedPage = {
    videos : [Video];
    nextCursor : ?VideoId;
    hasMore : Bool;
  };

  public type LikeResult = {
    videoId : VideoId;
    likeCount : Nat;
    isLiked : Bool;
  };

  public type SaveResult = {
    videoId : VideoId;
    saveCount : Nat;
    isSaved : Bool;
  };

  public type AddVoiceCommentArgs = {
    videoId : VideoId;
    audioUrl : Text;
    durationSeconds : Nat;
  };

  public type VoiceCommentPage = {
    comments : [VoiceComment];
    nextCursor : ?Nat;
    hasMore : Bool;
  };
};
