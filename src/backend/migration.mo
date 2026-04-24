// migration.mo — explicit migration from previous canister state to current state.
//
// Old versions of these types lacked fields that the new version added:
//   • VideoInternal: missing creatorId, audioMeta, saveCount, voiceCommentCount, savedBy, voiceComments
//   • Message:       missing attachment
//
// All new optional / default-zero fields are given safe defaults.
// creatorId defaults to the IC anonymous principal (2vxsx-fae) for seeded sample data.

import Map "mo:core/Map";
import List "mo:core/List";
import Set "mo:core/Set";
import Principal "mo:core/Principal";
import NewTypes "types/chat-and-audio";
import NewVideoTypes "types/videos";
import NewVideoLib "lib/videos";

module {

  // ── Old inline type definitions (copied from .old/src/backend) ────────────

  type OldSoundId = Nat;
  type OldConversationId = Text;
  type OldMessageId = Nat;

  type OldMessage = {
    id : OldMessageId;
    fromPrincipal : Principal;
    toPrincipal : Principal;
    content : Text;
    timestamp : Int;
    read : Bool;
    // NOTE: no `attachment` field in old version
  };

  type OldConversation = {
    id : OldConversationId;
    participants : [Principal];
    lastMessage : ?OldMessage;
    unreadCount : Nat;
    updatedAt : Int;
  };

  type OldVideoId = Nat;

  type OldVideoInternal = {
    id : OldVideoId;
    creatorName : Text;
    caption : Text;
    videoUrl : Text;
    thumbnailUrl : Text;
    var likeCount : Nat;
    commentCount : Nat;
    shareCount : Nat;
    likedBy : Set.Set<Principal>;
    // NOTE: no creatorId, audioMeta, saveCount, voiceCommentCount, savedBy, voiceComments
  };

  // ── OldActor / NewActor stable state records ──────────────────────────────

  type OldActor = {
    videos : List.List<OldVideoInternal>;
    nextVideoId : { var value : Nat };
    sounds : Map.Map<OldSoundId, NewTypes.Sound>;
    nextSoundId : { var value : Nat };
    messagesStore : Map.Map<OldConversationId, List.List<OldMessage>>;
    conversationsStore : Map.Map<OldConversationId, OldConversation>;
    nextMessageId : { var value : Nat };
  };

  type NewActor = {
    videos : List.List<NewVideoLib.VideoInternal>;
    nextVideoId : { var value : Nat };
    sounds : Map.Map<NewTypes.SoundId, NewTypes.Sound>;
    nextSoundId : { var value : Nat };
    messagesStore : Map.Map<NewTypes.ConversationId, List.List<NewTypes.Message>>;
    conversationsStore : Map.Map<NewTypes.ConversationId, NewTypes.Conversation>;
    nextMessageId : { var value : Nat };
  };

  // ── Helpers ───────────────────────────────────────────────────────────────

  func upgradeMessage(old : OldMessage) : NewTypes.Message {
    {
      old with
      attachment = null : ?NewTypes.MessageAttachment;
    }
  };

  func upgradeConversation(old : OldConversation) : NewTypes.Conversation {
    {
      old with
      lastMessage = switch (old.lastMessage) {
        case null null;
        case (?m) ?upgradeMessage(m);
      };
    }
  };

  func upgradeVideo(old : OldVideoInternal, anonPrincipal : Principal) : NewVideoLib.VideoInternal {
    {
      id = old.id;
      creatorId = anonPrincipal;
      creatorName = old.creatorName;
      caption = old.caption;
      videoUrl = old.videoUrl;
      thumbnailUrl = old.thumbnailUrl;
      audioMeta = null : ?NewVideoTypes.AudioMeta;
      var likeCount = old.likeCount;
      var commentCount = old.commentCount;
      var shareCount = old.shareCount;
      var saveCount = 0;
      var voiceCommentCount = 0;
      likedBy = old.likedBy;
      savedBy = Set.empty<Principal>();
      voiceComments = List.empty<NewVideoTypes.VoiceComment>();
    }
  };

  // ── Main migration entry point ────────────────────────────────────────────

  public func run(old : OldActor) : NewActor {
    let anonymousPrincipal : Principal = Principal.fromText("2vxsx-fae");
    // Upgrade videos: add new fields with safe defaults
    let newVideos = List.empty<NewVideoLib.VideoInternal>();
    for (v in old.videos.values()) {
      newVideos.add(upgradeVideo(v, anonymousPrincipal));
    };

    // Upgrade messages: add attachment = null to each message
    let newMessagesStore = old.messagesStore.map<OldConversationId, List.List<OldMessage>, List.List<NewTypes.Message>>(
      func(_cid, msgList) {
        let newMsgs = List.empty<NewTypes.Message>();
        for (m in msgList.values()) {
          newMsgs.add(upgradeMessage(m));
        };
        newMsgs
      }
    );

    // Upgrade conversations: add attachment = null to lastMessage
    let newConversationsStore = old.conversationsStore.map<OldConversationId, OldConversation, NewTypes.Conversation>(
      func(_cid, conv) { upgradeConversation(conv) }
    );

    {
      videos = newVideos;
      nextVideoId = old.nextVideoId;
      sounds = old.sounds;
      nextSoundId = old.nextSoundId;
      messagesStore = newMessagesStore;
      conversationsStore = newConversationsStore;
      nextMessageId = old.nextMessageId;
    }
  };
};
