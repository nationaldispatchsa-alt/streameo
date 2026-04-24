import { Layout } from "@/components/Layout";
import { PageCard } from "@/components/PageCard";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/use-auth";
import { samplePages } from "@/mocks/backend";
import type { StreameoPage } from "@/types/social";
import { Flag, Plus, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

function PagesHeader({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="h-14 flex items-center px-4 bg-card border-b border-border/60 gap-3">
      <h1 className="font-display font-bold text-xl text-foreground flex-1">
        Pages
      </h1>
      <Button
        variant="ghost"
        size="icon"
        className="rounded-full text-accent hover:bg-accent/10"
        aria-label="Create page"
        onClick={onCreate}
        data-ocid="pages.create_button"
      >
        <Plus className="w-5 h-5" />
      </Button>
    </div>
  );
}

interface CreatePageModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (data: {
    name: string;
    description: string;
    isPublic: boolean;
  }) => void;
}

function CreatePageModal({ open, onClose, onCreate }: CreatePageModalProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isPublic, setIsPublic] = useState(true);

  const handleSubmit = () => {
    if (!name.trim()) {
      toast.error("Page name is required");
      return;
    }
    onCreate({ name: name.trim(), description: description.trim(), isPublic });
    setName("");
    setDescription("");
    setIsPublic(true);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="bg-card border-border/60 rounded-2xl max-w-sm"
        data-ocid="pages.create_dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-foreground">
            Create Page
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-1">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Page Name</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your page name"
              className="bg-muted border-0 focus-visible:ring-1 focus-visible:ring-accent/50"
              data-ocid="pages.name_input"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Description</Label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What's this page about?"
              rows={3}
              className="bg-muted border-0 resize-none focus-visible:ring-1 focus-visible:ring-accent/50"
              data-ocid="pages.description_input"
            />
          </div>
          <div className="flex items-center justify-between py-1">
            <div>
              <p className="text-sm font-medium text-foreground">Public Page</p>
              <p className="text-xs text-muted-foreground">
                Anyone can find and follow
              </p>
            </div>
            <Switch
              checked={isPublic}
              onCheckedChange={setIsPublic}
              data-ocid="pages.public_toggle"
            />
          </div>
          <div className="flex gap-2 pt-1">
            <Button
              variant="ghost"
              className="flex-1 rounded-full"
              onClick={onClose}
              data-ocid="pages.cancel_button"
            >
              Cancel
            </Button>
            <Button
              className="flex-1 rounded-full bg-accent text-accent-foreground hover:bg-accent/90"
              onClick={handleSubmit}
              data-ocid="pages.submit_button"
            >
              Create
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function Pages() {
  const { isAuthenticated } = useAuth();
  const [pages, setPages] = useState<StreameoPage[]>(samplePages);
  const [search, setSearch] = useState("");
  const [showCreate, setShowCreate] = useState(false);

  const filteredPages = useMemo(
    () =>
      pages.filter((p) => p.name.toLowerCase().includes(search.toLowerCase())),
    [pages, search],
  );

  const followingPages = useMemo(
    () => filteredPages.filter((p) => p.isFollowing),
    [filteredPages],
  );

  const toggleFollow = (pageId: string) => {
    if (!isAuthenticated) {
      toast.error("Sign in to follow pages");
      return;
    }
    setPages((prev) =>
      prev.map((p) =>
        p.id === pageId
          ? {
              ...p,
              isFollowing: !p.isFollowing,
              followerCount: p.isFollowing
                ? p.followerCount - 1n
                : p.followerCount + 1n,
            }
          : p,
      ),
    );
  };

  const handleCreate = (data: {
    name: string;
    description: string;
    isPublic: boolean;
  }) => {
    if (!isAuthenticated) {
      toast.error("Sign in to create pages");
      return;
    }
    const newPage: StreameoPage = {
      id: `page-${Date.now()}`,
      name: data.name,
      description: data.description,
      followerCount: 0n,
      category: "General",
      createdAt: BigInt(Date.now()) * BigInt(1_000_000),
      isFollowing: false,
    };
    setPages((prev) => [newPage, ...prev]);
    toast.success(`"${data.name}" page created!`);
  };

  return (
    <Layout header={<PagesHeader onCreate={() => setShowCreate(true)} />}>
      <div className="px-4 pt-4 pb-4" data-ocid="pages.page">
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search pages..."
            className="pl-9 bg-muted border-0 rounded-full focus-visible:ring-1 focus-visible:ring-accent/50 text-sm"
            data-ocid="pages.search_input"
          />
        </div>

        <Tabs defaultValue="discover">
          <TabsList
            className="w-full mb-4 bg-muted rounded-xl"
            data-ocid="pages.tabs"
          >
            <TabsTrigger
              value="discover"
              className="flex-1 rounded-lg text-xs"
              data-ocid="pages.discover_tab"
            >
              Discover
            </TabsTrigger>
            <TabsTrigger
              value="following"
              className="flex-1 rounded-lg text-xs"
              data-ocid="pages.following_tab"
            >
              Following
              {followingPages.length > 0 && (
                <span className="ml-1.5 bg-accent text-accent-foreground text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {followingPages.length}
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="discover" className="space-y-3 mt-0">
            {filteredPages.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-16 gap-3 text-center"
                data-ocid="pages.empty_state"
              >
                <Flag className="w-12 h-12 text-muted-foreground/30" />
                <p className="font-semibold text-foreground text-sm">
                  No pages found
                </p>
                <p className="text-xs text-muted-foreground">
                  Try a different search term.
                </p>
              </div>
            ) : (
              filteredPages.map((page, i) => (
                <PageCard
                  key={page.id}
                  page={page}
                  index={i + 1}
                  onToggleFollow={toggleFollow}
                />
              ))
            )}
          </TabsContent>

          <TabsContent value="following" className="mt-0">
            {followingPages.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-16 gap-3 text-center"
                data-ocid="pages.following_empty_state"
              >
                <Flag className="w-12 h-12 text-muted-foreground/30" />
                <p className="font-semibold text-foreground text-sm">
                  No pages followed
                </p>
                <p className="text-xs text-muted-foreground">
                  Follow pages to see their posts here.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {followingPages.map((page, i) => (
                  <PageCard
                    key={page.id}
                    page={page}
                    index={i + 1}
                    onToggleFollow={toggleFollow}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      <CreatePageModal
        open={showCreate}
        onClose={() => setShowCreate(false)}
        onCreate={handleCreate}
      />
    </Layout>
  );
}
