import { GroupCard } from "@/components/GroupCard";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/use-auth";
import { sampleGroups } from "@/mocks/backend";
import type { Group } from "@/types/social";
import { Plus, Search, Users } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

function GroupsHeader({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="h-14 flex items-center px-4 bg-card border-b border-border/60 gap-3">
      <h1 className="font-display font-bold text-xl text-foreground flex-1">
        Groups
      </h1>
      <Button
        variant="ghost"
        size="icon"
        className="rounded-full text-accent hover:bg-accent/10"
        aria-label="Create group"
        onClick={onCreate}
        data-ocid="groups.create_button"
      >
        <Plus className="w-5 h-5" />
      </Button>
    </div>
  );
}

interface CreateGroupModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (data: {
    name: string;
    description: string;
    isPublic: boolean;
  }) => void;
}

function CreateGroupModal({ open, onClose, onCreate }: CreateGroupModalProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isPublic, setIsPublic] = useState(true);

  const handleSubmit = () => {
    if (!name.trim()) {
      toast.error("Group name is required");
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
        data-ocid="groups.create_dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-foreground">
            Create Group
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-1">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Group Name</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter group name"
              className="bg-muted border-0 focus-visible:ring-1 focus-visible:ring-accent/50"
              data-ocid="groups.name_input"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Description</Label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What's this group about?"
              rows={3}
              className="bg-muted border-0 resize-none focus-visible:ring-1 focus-visible:ring-accent/50"
              data-ocid="groups.description_input"
            />
          </div>
          <div className="flex items-center justify-between py-1">
            <div>
              <p className="text-sm font-medium text-foreground">
                Public Group
              </p>
              <p className="text-xs text-muted-foreground">
                Anyone can find and join
              </p>
            </div>
            <Switch
              checked={isPublic}
              onCheckedChange={setIsPublic}
              data-ocid="groups.public_toggle"
            />
          </div>
          <div className="flex gap-2 pt-1">
            <Button
              variant="ghost"
              className="flex-1 rounded-full"
              onClick={onClose}
              data-ocid="groups.cancel_button"
            >
              Cancel
            </Button>
            <Button
              className="flex-1 rounded-full bg-accent text-accent-foreground hover:bg-accent/90"
              onClick={handleSubmit}
              data-ocid="groups.submit_button"
            >
              Create
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function Groups() {
  const { isAuthenticated } = useAuth();
  const [groups, setGroups] = useState<Group[]>(sampleGroups);
  const [search, setSearch] = useState("");
  const [showCreate, setShowCreate] = useState(false);

  const filteredGroups = useMemo(
    () =>
      groups.filter((g) => g.name.toLowerCase().includes(search.toLowerCase())),
    [groups, search],
  );

  const myGroups = useMemo(
    () => filteredGroups.filter((g) => g.isMember),
    [filteredGroups],
  );

  const toggleMember = (groupId: string) => {
    if (!isAuthenticated) {
      toast.error("Sign in to join groups");
      return;
    }
    setGroups((prev) =>
      prev.map((g) =>
        g.id === groupId
          ? {
              ...g,
              isMember: !g.isMember,
              memberCount: g.isMember ? g.memberCount - 1n : g.memberCount + 1n,
            }
          : g,
      ),
    );
  };

  const handleCreate = (data: {
    name: string;
    description: string;
    isPublic: boolean;
  }) => {
    if (!isAuthenticated) {
      toast.error("Sign in to create groups");
      return;
    }
    const newGroup: Group = {
      id: `group-${Date.now()}`,
      name: data.name,
      description: data.description,
      memberCount: 1n,
      category: "General",
      privacy: data.isPublic ? "public" : "private",
      createdAt: BigInt(Date.now()) * BigInt(1_000_000),
      isMember: true,
    };
    setGroups((prev) => [newGroup, ...prev]);
    toast.success(`"${data.name}" created!`);
  };

  return (
    <Layout header={<GroupsHeader onCreate={() => setShowCreate(true)} />}>
      <div className="px-4 pt-4 pb-4" data-ocid="groups.page">
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search groups..."
            className="pl-9 bg-muted border-0 rounded-full focus-visible:ring-1 focus-visible:ring-accent/50 text-sm"
            data-ocid="groups.search_input"
          />
        </div>

        <Tabs defaultValue="discover">
          <TabsList
            className="w-full mb-4 bg-muted rounded-xl"
            data-ocid="groups.tabs"
          >
            <TabsTrigger
              value="discover"
              className="flex-1 rounded-lg text-xs"
              data-ocid="groups.discover_tab"
            >
              Discover
            </TabsTrigger>
            <TabsTrigger
              value="mine"
              className="flex-1 rounded-lg text-xs"
              data-ocid="groups.mine_tab"
            >
              My Groups
              {myGroups.length > 0 && (
                <span className="ml-1.5 bg-accent text-accent-foreground text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {myGroups.length}
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="discover" className="space-y-3 mt-0">
            {filteredGroups.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-16 gap-3 text-center"
                data-ocid="groups.empty_state"
              >
                <Users className="w-12 h-12 text-muted-foreground/30" />
                <p className="font-semibold text-foreground text-sm">
                  No groups found
                </p>
                <p className="text-xs text-muted-foreground">
                  Try a different search term.
                </p>
              </div>
            ) : (
              filteredGroups.map((group, i) => (
                <GroupCard
                  key={group.id}
                  group={group}
                  index={i + 1}
                  onToggleMember={toggleMember}
                />
              ))
            )}
          </TabsContent>

          <TabsContent value="mine" className="mt-0">
            {myGroups.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-16 gap-3 text-center"
                data-ocid="groups.mine_empty_state"
              >
                <Users className="w-12 h-12 text-muted-foreground/30" />
                <p className="font-semibold text-foreground text-sm">
                  No groups yet
                </p>
                <p className="text-xs text-muted-foreground">
                  Join a group to see it here.
                </p>
                <Button
                  size="sm"
                  className="rounded-full bg-accent text-accent-foreground mt-1"
                  onClick={() => setShowCreate(true)}
                  data-ocid="groups.create_first_button"
                >
                  <Plus className="w-3.5 h-3.5 mr-1" /> Create one
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {myGroups.map((group, i) => (
                  <GroupCard
                    key={group.id}
                    group={group}
                    index={i + 1}
                    onToggleMember={toggleMember}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      <CreateGroupModal
        open={showCreate}
        onClose={() => setShowCreate(false)}
        onCreate={handleCreate}
      />
    </Layout>
  );
}
