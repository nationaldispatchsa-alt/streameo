import List "mo:core/List";
import Map "mo:core/Map";
import Set "mo:core/Set";
import UserLib "lib/users";
import VideoLib "lib/videos";
import PagesGroupsLib "lib/pages-and-groups";
import ChatLib "lib/chat-and-audio";
import UserTypes "types/users";
import ChatTypes "types/chat-and-audio";
import PagesGroupsTypes "types/pages-and-groups";
import UsersMixin "mixins/users-api";
import VideosMixin "mixins/videos-api";
import ChatAndAudioMixin "mixins/chat-and-audio-api";
import PagesAndGroupsMixin "mixins/pages-and-groups-api";
import Migration "migration";

(with migration = Migration.run)
actor {
  // ── User state ─────────────────────────────────────────────────────────────
  let users = Map.empty<UserTypes.UserId, UserLib.UserInternal>();
  let userCreatedAts = Map.empty<UserTypes.UserId, Int>();
  let follows = Map.empty<UserTypes.UserId, Set.Set<UserTypes.UserId>>();

  // ── Video state ────────────────────────────────────────────────────────────
  let videos = List.empty<VideoLib.VideoInternal>();
  let nextVideoId = { var value : Nat = 0 };
  let nextCommentId = { var value : Nat = 0 };

  // ── Sound state ────────────────────────────────────────────────────────────
  let sounds = Map.empty<ChatTypes.SoundId, ChatLib.Sound>();
  let nextSoundId = { var value : Nat = 0 };

  // ── Messaging state ────────────────────────────────────────────────────────
  let messagesStore = Map.empty<ChatTypes.ConversationId, List.List<ChatTypes.Message>>();
  let conversationsStore = Map.empty<ChatTypes.ConversationId, ChatTypes.Conversation>();
  let nextMessageId = { var value : Nat = 0 };

  // ── Pages state ────────────────────────────────────────────────────────────
  let pages = Map.empty<PagesGroupsTypes.PageId, PagesGroupsLib.PageInternal>();
  let nextPageId = { var value : Nat = 0 };
  let pagePostsStore = Map.empty<PagesGroupsTypes.PageId, List.List<PagesGroupsLib.PagePostInternal>>();
  let nextPagePostId = { var value : Nat = 0 };

  // ── Groups state ───────────────────────────────────────────────────────────
  let groups = Map.empty<PagesGroupsTypes.GroupId, PagesGroupsLib.GroupInternal>();
  let nextGroupId = { var value : Nat = 0 };
  let groupPostsStore = Map.empty<PagesGroupsTypes.GroupId, List.List<PagesGroupsLib.GroupPostInternal>>();
  let nextGroupPostId = { var value : Nat = 0 };
  let groupMembers = Map.empty<PagesGroupsTypes.GroupId, Map.Map<Principal, PagesGroupsTypes.GroupMember>>();

  // ── Seed sample data ───────────────────────────────────────────────────────
  VideoLib.seedSampleVideos(videos, nextVideoId);

  // ── Mixins ─────────────────────────────────────────────────────────────────
  include UsersMixin(users, userCreatedAts, follows);
  include VideosMixin(videos, nextVideoId, nextCommentId);
  include ChatAndAudioMixin(sounds, nextSoundId, messagesStore, conversationsStore, nextMessageId, videos, nextVideoId);
  include PagesAndGroupsMixin(pages, nextPageId, pagePostsStore, nextPagePostId, groups, nextGroupId, groupPostsStore, nextGroupPostId, groupMembers);
};
