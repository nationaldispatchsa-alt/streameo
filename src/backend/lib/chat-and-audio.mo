import Types "../types/chat-and-audio";
import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Text "mo:core/Text";

module {
  // Re-export for convenience
  public type Message = Types.Message;
  public type Conversation = Types.Conversation;
  public type Sound = Types.Sound;

  // ── Internal state types ─────────────────────────────────────────────────

  public type MessagesStore = Map.Map<Types.ConversationId, List.List<Types.Message>>;
  public type ConversationsStore = Map.Map<Types.ConversationId, Types.Conversation>;
  public type SoundsStore = Map.Map<Types.SoundId, Types.Sound>;

  // ── Sound helpers ────────────────────────────────────────────────────────

  public func addSound(
    sounds : SoundsStore,
    nextSoundId : { var value : Nat },
    soundName : Text,
    artistName : Text,
    audioUrl : Text,
    spotifyUrl : ?Text,
    creator : Principal,
  ) : Types.Sound {
    let id = nextSoundId.value;
    nextSoundId.value += 1;
    let sound : Types.Sound = {
      id;
      soundName;
      artistName;
      audioUrl;
      spotifyUrl;
      creatorPrincipal = creator;
      videoCount = 0;
    };
    sounds.add(id, sound);
    sound;
  };

  public func getSound(
    sounds : SoundsStore,
    id : Types.SoundId,
  ) : ?Types.Sound {
    sounds.get(id);
  };

  public func incrementSoundVideoCount(
    sounds : SoundsStore,
    id : Types.SoundId,
  ) : () {
    // Sound is immutable record — rebuild with incremented count
    switch (sounds.get(id)) {
      case null {};
      case (?s) {
        sounds.add(id, { s with videoCount = s.videoCount + 1 });
      };
    };
  };

  // ── Message / Conversation helpers ───────────────────────────────────────

  /// Derive a stable ConversationId from two principals (order-independent)
  public func conversationId(a : Principal, b : Principal) : Types.ConversationId {
    let ta = a.toText();
    let tb = b.toText();
    if (ta.compare(tb) == #less) {
      ta # ":" # tb;
    } else {
      tb # ":" # ta;
    };
  };

  public func sendMessage(
    messagesStore : MessagesStore,
    conversationsStore : ConversationsStore,
    nextMessageId : { var value : Nat },
    from : Principal,
    args : Types.SendMessageArgs,
  ) : Types.Message {
    let now = Time.now();
    let id = nextMessageId.value;
    nextMessageId.value += 1;

    let msg : Types.Message = {
      id;
      fromPrincipal = from;
      toPrincipal = args.toPrincipal;
      content = args.content;
      attachment = args.attachment;
      timestamp = now;
      read = false;
    };

    let convId = conversationId(from, args.toPrincipal);

    // Add message to messages list
    let msgs = switch (messagesStore.get(convId)) {
      case (?list) list;
      case null {
        let list = List.empty<Types.Message>();
        messagesStore.add(convId, list);
        list;
      };
    };
    msgs.add(msg);

    // Update or create conversation
    let existing = conversationsStore.get(convId);
    let unread = switch (existing) {
      case (?c) c.unreadCount + 1;
      case null 1;
    };
    let conv : Types.Conversation = {
      id = convId;
      participants = [from, args.toPrincipal];
      lastMessage = ?msg;
      unreadCount = unread;
      updatedAt = now;
    };
    conversationsStore.add(convId, conv);

    msg;
  };

  public func getMessages(
    messagesStore : MessagesStore,
    args : Types.GetMessagesArgs,
  ) : Types.MessagePage {
    switch (messagesStore.get(args.conversationId)) {
      case null ({ messages = []; hasMore = false; nextBeforeMessageId = null });
      case (?msgs) {
        let result = List.empty<Types.Message>();
        var started = args.beforeMessageId == null;
        var count = 0;
        var nextBefore : ?Types.MessageId = null;

        // Iterate in reverse (newest first)
        for (msg in msgs.reverseValues()) {
          if (not started) {
            switch (args.beforeMessageId) {
              case (?bid) { if (msg.id == bid) started := true };
              case null started := true;
            };
          } else if (count < args.limit) {
            result.add(msg);
            count += 1;
          } else {
            if (nextBefore == null) nextBefore := ?msg.id;
          };
        };

        // Reverse back to chronological order
        { messages = result.reverse().toArray(); hasMore = nextBefore != null; nextBeforeMessageId = nextBefore };
      };
    };
  };

  public func getConversations(
    conversationsStore : ConversationsStore,
    caller : Principal,
    args : Types.GetConversationsArgs,
  ) : Types.ConversationPage {
    // Collect caller's conversations, filter by beforeUpdatedAt if provided
    let all = List.empty<Types.Conversation>();
    conversationsStore.forEach(func(_id, conv) {
      // Check if caller is a participant
      let isParticipant = conv.participants.any(func(p) { Principal.equal(p, caller) });
      if (isParticipant) {
        switch (args.beforeUpdatedAt) {
          case (?t) { if (conv.updatedAt < t) all.add(conv) };
          case null all.add(conv);
        };
      };
    });

    // Sort by updatedAt descending
    all.sortInPlace(func(a, b) {
      if (a.updatedAt > b.updatedAt) #less
      else if (a.updatedAt < b.updatedAt) #greater
      else #equal
    });

    let result = List.empty<Types.Conversation>();
    var count = 0;
    var nextBefore : ?Int = null;

    for (conv in all.values()) {
      if (count < args.limit) {
        result.add(conv);
        count += 1;
      } else {
        if (nextBefore == null) nextBefore := ?conv.updatedAt;
      };
    };

    { conversations = result.toArray(); hasMore = nextBefore != null; nextBeforeUpdatedAt = nextBefore };
  };

  public func markRead(
    messagesStore : MessagesStore,
    conversationsStore : ConversationsStore,
    conversationId_ : Types.ConversationId,
    reader : Principal,
  ) : () {
    // Mark all unread messages as read where reader is the recipient
    switch (messagesStore.get(conversationId_)) {
      case null {};
      case (?msgs) {
        msgs.mapInPlace(func(msg) {
          if (Principal.equal(msg.toPrincipal, reader) and not msg.read) {
            { msg with read = true };
          } else {
            msg;
          };
        });
      };
    };

    // Reset unread count in conversation
    switch (conversationsStore.get(conversationId_)) {
      case null {};
      case (?conv) {
        conversationsStore.add(conversationId_, { conv with unreadCount = 0 });
      };
    };
  };

  public func getUnreadCount(
    conversationsStore : ConversationsStore,
    caller : Principal,
  ) : Nat {
    var total = 0;
    conversationsStore.forEach(func(_id, conv) {
      let isParticipant = conv.participants.any(func(p) { Principal.equal(p, caller) });
      if (isParticipant) {
        total += conv.unreadCount;
      };
    });
    total;
  };
};
