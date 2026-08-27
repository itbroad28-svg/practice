"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createWebsiteSchema, type CreateWebsiteInput } from "@shared/schemas";
import type { Website } from "@shared/types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCreateWebsite, useUpdateWebsite } from "@/hooks/useWebsites";
import { useToast } from "@/hooks/use-toast";
import { ApiRequestError } from "@/lib/api-client";

interface WebsiteFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  website?: Website | null;
}

export function WebsiteFormDialog({ open, onOpenChange, website }: WebsiteFormDialogProps) {
  const isEditing = !!website;
  const { toast } = useToast();
  const createWebsite = useCreateWebsite();
  const updateWebsite = useUpdateWebsite();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<CreateWebsiteInput>({ resolver: zodResolver(createWebsiteSchema) });

  useEffect(() => {
    if (open) {
      reset(
        website
          ? {
              name: website.name,
              domain: website.domain,
              niche: website.niche ?? "",
              language: website.language ?? "",
              country: website.country ?? "",
              sitemapUrl: website.sitemapUrl ?? "",
            }
          : { name: "", domain: "", niche: "", language: "", country: "", sitemapUrl: "" }
      );
    }
  }, [open, website, reset]);

  const isPending = createWebsite.isPending || updateWebsite.isPending;

  const onSubmit = async (values: CreateWebsiteInput) => {
    try {
      if (isEditing && website) {
        await updateWebsite.mutateAsync({ id: website.id, input: values });
        toast({ title: "Website updated" });
      } else {
        await createWebsite.mutateAsync(values);
        toast({ title: "Website created" });
      }
      onOpenChange(false);
    } catch (err) {
      const message = err instanceof ApiRequestError ? err.message : "Something went wrong";
      setError("root", { message });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit website" : "Add website"}</DialogTitle>
          <DialogDescription>
            {isEditing ? "Update this website's details." : "Connect a new website to Nexora AI Studio."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" placeholder="My Business Site" {...register("name")} />
            {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="domain">Domain</Label>
            <Input id="domain" placeholder="example.com" {...register("domain")} />
            {errors.domain && <p className="text-xs text-destructive">{errors.domain.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="niche">Niche</Label>
              <Input id="niche" placeholder="e.g. Healthcare" {...register("niche")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="language">Language</Label>
              <Input id="language" placeholder="en" {...register("language")} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="country">Country</Label>
              <Input id="country" placeholder="US" {...register("country")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sitemapUrl">Sitemap URL</Label>
              <Input id="sitemapUrl" placeholder="https://example.com/sitemap.xml" {...register("sitemapUrl")} />
            </div>
          </div>
          {errors.sitemapUrl && <p className="text-xs text-destructive">{errors.sitemapUrl.message}</p>}

          {errors.root && <p className="text-sm text-destructive">{errors.root.message}</p>}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Saving…" : isEditing ? "Save changes" : "Add website"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
