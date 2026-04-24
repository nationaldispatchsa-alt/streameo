import type {
  Group,
  GroupListPage,
  GroupMemberPage,
  GroupPost,
  GroupPostPage,
  JoinGroupResult,
} from "@/backend.d";
import type { Principal } from "@icp-sdk/core/principal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const mockPrincipal = { toText: () => "me" } as Principal;

export function useGroups() {
  return useQuery<Group[]>({
    queryKey: ["groups"],
    queryFn: async (): Promise<Group[]> => [],
  });
}

export function useGroup(groupId: bigint | null) {
  return useQuery<Group | null>({
    queryKey: ["group", groupId?.toString()],
    queryFn: async () => null,
    enabled: groupId !== null,
  });
}

export function useGroupPosts(groupId: bigint | null) {
  return useQuery<GroupPostPage>({
    queryKey: ["group-posts", groupId?.toString()],
    queryFn: async (): Promise<GroupPostPage> => ({
      hasMore: false,
      posts: [],
    }),
    enabled: groupId !== null,
  });
}

export function useGroupMembers(groupId: bigint | null) {
  return useQuery<GroupMemberPage>({
    queryKey: ["group-members", groupId?.toString()],
    queryFn: async (): Promise<GroupMemberPage> => ({
      hasMore: false,
      members: [],
    }),
    enabled: groupId !== null,
  });
}

export function useJoinGroup() {
  const qc = useQueryClient();
  return useMutation<JoinGroupResult, Error, bigint>({
    mutationFn: async (groupId): Promise<JoinGroupResult> => ({
      groupId,
      isMember: true,
      memberCount: BigInt(1),
    }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["groups"] });
    },
  });
}

export function useLeaveGroup() {
  const qc = useQueryClient();
  return useMutation<JoinGroupResult, Error, bigint>({
    mutationFn: async (groupId): Promise<JoinGroupResult> => ({
      groupId,
      isMember: false,
      memberCount: BigInt(0),
    }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["groups"] });
    },
  });
}

export function useCreateGroup() {
  const qc = useQueryClient();
  return useMutation<
    Group,
    Error,
    {
      name: string;
      description: string;
      coverImageUrl?: string;
      isPublic: boolean;
    }
  >({
    mutationFn: async (args): Promise<Group> => ({
      id: BigInt(Date.now()),
      name: args.name,
      description: args.description,
      coverImageUrl: args.coverImageUrl,
      memberCount: BigInt(1),
      isPublic: args.isPublic,
      createdAt: BigInt(Date.now()) * BigInt(1_000_000),
      creatorPrincipal: mockPrincipal,
    }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["groups"] });
    },
  });
}

export function usePostToGroup() {
  const qc = useQueryClient();
  return useMutation<
    GroupPost,
    Error,
    { groupId: bigint; content: string; imageUrl?: string; videoUrl?: string }
  >({
    mutationFn: async (args): Promise<GroupPost> => ({
      id: BigInt(Date.now()),
      groupId: args.groupId,
      content: args.content,
      imageUrl: args.imageUrl,
      videoUrl: args.videoUrl,
      likeCount: BigInt(0),
      createdAt: BigInt(Date.now()) * BigInt(1_000_000),
      authorPrincipal: mockPrincipal,
    }),
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({
        queryKey: ["group-posts", vars.groupId.toString()],
      });
    },
  });
}
