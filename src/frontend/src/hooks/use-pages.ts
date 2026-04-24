import type { Page, PagePost, PagePostPage } from "@/backend.d";
import type { Principal } from "@icp-sdk/core/principal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const mockPrincipal = { toText: () => "me" } as Principal;

export function usePages() {
  return useQuery<Page[]>({
    queryKey: ["pages"],
    queryFn: async (): Promise<Page[]> => [],
  });
}

export function usePage(pageId: bigint | null) {
  return useQuery<Page | null>({
    queryKey: ["page", pageId?.toString()],
    queryFn: async () => null,
    enabled: pageId !== null,
  });
}

export function usePagePosts(pageId: bigint | null) {
  return useQuery<PagePostPage>({
    queryKey: ["page-posts", pageId?.toString()],
    queryFn: async (): Promise<PagePostPage> => ({ hasMore: false, posts: [] }),
    enabled: pageId !== null,
  });
}

export function useFollowPage() {
  const qc = useQueryClient();
  return useMutation<boolean, Error, bigint>({
    mutationFn: async (): Promise<boolean> => true,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["pages"] });
    },
  });
}

export function useCreatePage() {
  const qc = useQueryClient();
  return useMutation<
    Page,
    Error,
    {
      name: string;
      description: string;
      coverImageUrl?: string;
      isPublic: boolean;
    }
  >({
    mutationFn: async (args): Promise<Page> => ({
      id: BigInt(Date.now()),
      name: args.name,
      description: args.description,
      coverImageUrl: args.coverImageUrl,
      followerCount: BigInt(0),
      isPublic: args.isPublic,
      createdAt: BigInt(Date.now()) * BigInt(1_000_000),
      ownerPrincipal: mockPrincipal,
    }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["pages"] });
    },
  });
}

export function usePostToPage() {
  const qc = useQueryClient();
  return useMutation<
    PagePost,
    Error,
    { pageId: bigint; content: string; imageUrl?: string; videoUrl?: string }
  >({
    mutationFn: async (args): Promise<PagePost> => ({
      id: BigInt(Date.now()),
      pageId: args.pageId,
      content: args.content,
      imageUrl: args.imageUrl,
      videoUrl: args.videoUrl,
      likeCount: BigInt(0),
      createdAt: BigInt(Date.now()) * BigInt(1_000_000),
      authorPrincipal: mockPrincipal,
    }),
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({
        queryKey: ["page-posts", vars.pageId.toString()],
      });
    },
  });
}
