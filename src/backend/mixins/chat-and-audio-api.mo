import Types "../types/chat-and-audio";
import VideoTypes "../types/videos";
import VideoLib "../lib/videos";
import ChatLib "../lib/chat-and-audio";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";

mixin (
  sounds : Map.Map<Types.SoundId, ChatLib.Sound>,
  nextSoundId : { var value : Nat },
  messagesStore : Map.Map<Types.ConversationId, List.List<Types.Message>>,
  conversationsStore : Map.Map<Types.ConversationId, Types.Conversation>,
  nextMessageId : { var value : Nat },
  videos : List.List<VideoLib.VideoInternal>,
  nextVideoId : { var value : Nat },
) {

  // ── Sound API ─────────────────────────────────────────────────────────────

  public shared ({ caller }) func addSound(
    soundName : Text,
    artistName : Text,
    audioUrl : Text,
    spotifyUrl : ?Text,
  ) : async Types.Sound {
    if (caller.isAnonymous()) Runtime.trap("Authentication required");
    ChatLib.addSound(sounds, nextSoundId, soundName, artistName, audioUrl, spotifyUrl, caller);
  };

  public query func getSound(id : Types.SoundId) : async ?Types.Sound {
    ChatLib.getSound(sounds, id);
  };

  // ── Video + Audio combined API ────────────────────────────────────────────

  public shared ({ caller }) func addVideoWithAudio(
    args : Types.AddVideoWithAudioArgs,
  ) : async VideoTypes.Video {
    if (caller.isAnonymous()) Runtime.trap("Authentication required");

    let audioMeta : ?VideoTypes.AudioMeta = switch (args.soundName) {
      case null null;
      case (?name) ?{
        soundName = name;
        artistName = args.artistName;
        audioUrl = args.audioUrl;
        spotifyUrl = args.spotifyUrl;
      };
    };

    VideoLib.addVideo(
      videos,
      nextVideoId,
      caller,
      args.creatorName,
      args.caption,
      args.videoUrl,
      args.thumbnailUrl,
      audioMeta,
    );
  };

  // ── Messaging API ─────────────────────────────────────────────────────────

  public shared ({ caller }) func sendMessage(
    args : Types.SendMessageArgs,
  ) : async Types.Message {
    if (caller.isAnonymous()) Runtime.trap("Authentication required");
    ChatLib.sendMessage(messagesStore, conversationsStore, nextMessageId, caller, args);
  };

  public query ({ caller }) func getMessages(
    args : Types.GetMessagesArgs,
  ) : async Types.MessagePage {
    if (caller.isAnonymous()) Runtime.trap("Authentication required");
    ChatLib.getMessages(messagesStore, args);
  };

  public query ({ caller }) func getConversations(
    args : Types.GetConversationsArgs,
  ) : async Types.ConversationPage {
    if (caller.isAnonymous()) Runtime.trap("Authentication required");
    ChatLib.getConversations(conversationsStore, caller, args);
  };

  public shared ({ caller }) func markConversationRead(
    conversationId : Types.ConversationId,
  ) : async () {
    if (caller.isAnonymous()) Runtime.trap("Authentication required");
    ChatLib.markRead(messagesStore, conversationsStore, conversationId, caller);
  };

  public query ({ caller }) func getUnreadCount() : async Nat {
    if (caller.isAnonymous()) return 0;
    ChatLib.getUnreadCount(conversationsStore, caller);
  };
};
