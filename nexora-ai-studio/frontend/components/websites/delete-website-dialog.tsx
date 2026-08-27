"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useDeleteWebsite } from "@/hooks/useWebsites";
import { useToast } from "@/hooks/use-toast";
import type { Website } from "@shared/types";

export function DeleteWebsiteDialog({
  open,
  onOpenChange,
  website,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  website: Website | null;
}) {
  const deleteWebsite = useDeleteWebsite();
  const { toast } = useToast();

  const handleDelete = async () => {
    if (!website) return;
    await deleteWebsite.mutateAsync(website.id);
    toast({ title: "Website deleted", description: website.name });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete website</DialogTitle>
          <DialogDescription>
            This will permanently delete <span className="font-medium text-foreground">{website?.name}</span> and
            all of its associated data. This cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={handleDelete} disabled={deleteWebsite.isPending}>
            {deleteWebsite.isPending ? "Deleting…" : "Delete website"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
