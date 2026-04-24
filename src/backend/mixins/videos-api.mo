import Types "../types/videos";
import VideoLib "../lib/videos";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";

mixin (
  videos : List.List<VideoLib.VideoInternal>,
  nextVideoId : { var value : Nat },
  nextCommentId : { var value : Nat },
) {
  /// Get paginated video feed. Pass null cursor for first page.
  public query ({ caller }) func getVideoFeed(cursor : ?Types.VideoId, limit : Nat) : async Types.VideoFeedPage {
    let pageSize = if (limit == 0 or limit > 50) 10 else limit;
    let callerOpt = if (caller.isAnonymous()) null else ?caller;
    VideoLib.getFeedPage(videos, cursor, pageSize, callerOpt);
  };

  /// Get a single video by id
  public query ({ caller }) func getVideo(videoId : Types.VideoId) : async ?Types.Video {
    let callerOpt = if (caller.isAnonymous()) null else ?caller;
    VideoLib.getVideo(videos, videoId, callerOpt);
  };

  /// Toggle like on a video (authenticated)
  public shared ({ caller }) func toggleLike(videoId : Types.VideoId) : async ?Types.LikeResult {
    if (caller.isAnonymous()) Runtime.trap("Authentication required");
    VideoLib.toggleLike(videos, videoId, caller);
  };

  /// Toggle save on a video (authenticated)
  public shared ({ caller }) func toggleSave(videoId : Types.VideoId) : async ?Types.SaveResult {
    if (caller.isAnonymous()) Runtime.trap("Authentication required");
    VideoLib.toggleSave(videos, videoId, caller);
  };

  /// Add a new video (authenticated)
  public shared ({ caller }) func addVideo(
    creatorName : Text,
    caption : Text,
    videoUrl : Text,
    thumbnailUrl : Text,
    audioMeta : ?Types.AudioMeta,
  ) : async Types.Video {
    if (caller.isAnonymous()) Runtime.trap("Authentication required");
    VideoLib.addVideo(videos, nextVideoId, caller, creatorName, caption, videoUrl, thumbnailUrl, audioMeta);
  };

  /// Add a voice comment to a video (authenticated)
  public shared ({ caller }) func addVoiceComment(args : Types.AddVoiceCommentArgs) : async ?Types.VoiceComment {
    if (caller.isAnonymous()) Runtime.trap("Authentication required");
    let now = Time.now();
    VideoLib.addVoiceComment(videos, nextCommentId, args, caller, now);
  };

  /// Get paginated voice comments for a video
  public query func getVoiceComments(videoId : Types.VideoId, cursor : ?Nat, limit : Nat) : async Types.VoiceCommentPage {
    let pageSize = if (limit == 0 or limit > 100) 20 else limit;
    VideoLib.getVoiceComments(videos, videoId, cursor, pageSize);
  };

  /// Get the caller's saved videos
  public query ({ caller }) func getSavedVideos(cursor : ?Types.VideoId, limit : Nat) : async Types.VideoFeedPage {
    if (caller.isAnonymous()) return { videos = []; nextCursor = null; hasMore = false };
    let pageSize = if (limit == 0 or limit > 50) 10 else limit;
    VideoLib.getSavedVideos(videos, caller, cursor, pageSize);
  };
};
