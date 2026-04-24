module {
  // ── Audio / Sound types ──────────────────────────────────────────────────

  public type SoundId = Nat;

  public type Sound = {
    id : SoundId;
    soundName : Text;
    artistName : Text;
    audioUrl : Text;
    spotifyUrl : ?Text;
    creatorPrincipal : Principal;
    videoCount : Nat;
  };

  // Audio metadata that can be attached to a Video (all optional at the API boundary)
  public type AudioMeta = {
    soundName : Text;
    artistName : ?Text;
    audioUrl : ?Text;
    spotifyUrl : ?Text;
  };

  // ── Chat / Messaging types ───────────────────────────────────────────────

  public type MessageId = Nat;

  public type MessageAttachment = {
    #audioUrl : Text;
    #imageUrl : Text;
    #videoUrl : Text;
  };

  public type Message = {
    id : MessageId;
    fromPrincipal : Principal;
    toPrincipal : Principal;
    content : Text;
    attachment : ?MessageAttachment;
    timestamp : Int;
    read : Bool;
  };

  // Composite key: two sorted Principal text values joined by ":"
  public type ConversationId = Text;

  public type Conversation = {
    id : ConversationId;
    participants : [Principal]; // always length 2
    lastMessage : ?Message;
    unreadCount : Nat;
    updatedAt : Int;
  };

  // ── Request / Response arg types ─────────────────────────────────────────

  public type SendMessageArgs = {
    toPrincipal : Principal;
    content : Text;
    attachment : ?MessageAttachment;
  };

  public type GetMessagesArgs = {
    conversationId : ConversationId;
    limit : Nat;
    beforeMessageId : ?MessageId;
  };

  public type GetConversationsArgs = {
    limit : Nat;
    beforeUpdatedAt : ?Int;
  };

  public type AddVideoWithAudioArgs = {
    creatorName : Text;
    caption : Text;
    videoUrl : Text;
    thumbnailUrl : Text;
    // optional audio metadata
    soundName : ?Text;
    artistName : ?Text;
    audioUrl : ?Text;
    spotifyUrl : ?Text;
  };

  public type MessagePage = {
    messages : [Message];
    hasMore : Bool;
    nextBeforeMessageId : ?MessageId;
  };

  public type ConversationPage = {
    conversations : [Conversation];
    hasMore : Bool;
    nextBeforeUpdatedAt : ?Int;
  };
};
