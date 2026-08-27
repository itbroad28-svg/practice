"use client";

import { useState } from "react";
import { Plus, Search, MoreVertical, ExternalLink, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useWebsites } from "@/hooks/useWebsites";
import { WebsiteFormDialog } from "@/components/websites/website-form-dialog";
import { DeleteWebsiteDialog } from "@/components/websites/delete-website-dialog";
import type { Website, WebsiteStatus } from "@shared/types";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";

const STATUS_TABS: { label: string; value: WebsiteStatus | "ALL" }[] = [
  { label: "All", value: "ALL" },
  { label: "Active", value: "ACTIVE" },
  { label: "Paused", value: "PAUSED" },
  { label: "Archived", value: "ARCHIVED" },
];

export default function WebsitesPage() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search, 300);
  const [status, setStatus] = useState<WebsiteStatus | "ALL">("ALL");
  const [page, setPage] = useState(1);

  const [formOpen, setFormOpen] = useState(false);
  const [editingWebsite, setEditingWebsite] = useState<Website | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Website | null>(null);

  const { data, isLoading, isFetching } = useWebsites({
    page,
    limit: 9,
    search: debouncedSearch || undefined,
    status: status === "ALL" ? undefined : status,
  });

  const openCreate = () => {
    setEditingWebsite(null);
    setFormOpen(true);
  };

  const openEdit = (website: Website) => {
    setEditingWebsite(website);
    setFormOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">My Websites</h1>
          <p className="text-sm text-muted-foreground">
            Manage every website connected to your Nexora AI Studio account.
          </p>
        </div>
        <Button onClick={openCreate} className="gap-2">
          <Plus className="h-4 w-4" />
          Add website
        </Button>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name or domain…"
            className="pl-9"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <Tabs
          value={status}
          onValueChange={(v) => {
            setStatus(v as WebsiteStatus | "ALL");
            setPage(1);
          }}
        >
          <TabsList>
            {STATUS_TABS.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-36 w-full" />
          ))}
        </div>
      ) : data && data.items.length > 0 ? (
        <>
          <div className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${isFetching ? "opacity-60" : ""}`}>
            {data.items.map((website) => (
              <WebsiteCard
                key={website.id}
                website={website}
                onEdit={() => openEdit(website)}
                onDelete={() => setDeleteTarget(website)}
              />
            ))}
          </div>

          {data.pagination.totalPages > 1 && (
            <div className="flex items-center justify-between pt-2">
              <p className="text-xs text-muted-foreground">
                Page {data.pagination.page} of {data.pagination.totalPages} · {data.pagination.total} total
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= data.pagination.totalPages}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center gap-3 py-16 text-center">
            <p className="text-sm font-medium">No websites found</p>
            <p className="max-w-sm text-sm text-muted-foreground">
              {search || status !== "ALL"
                ? "Try adjusting your search or filter."
                : "Add your first website to start tracking it in Nexora AI Studio."}
            </p>
            <Button onClick={openCreate} className="mt-2 gap-2">
              <Plus className="h-4 w-4" />
              Add website
            </Button>
          </CardContent>
        </Card>
      )}

      <WebsiteFormDialog open={formOpen} onOpenChange={setFormOpen} website={editingWebsite} />
      <DeleteWebsiteDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        website={deleteTarget}
      />
    </div>
  );
}

function WebsiteCard({
  website,
  onEdit,
  onDelete,
}: {
  website: Website;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const statusColor: Record<WebsiteStatus, string> = {
    ACTIVE: "bg-emerald-500/15 text-emerald-400",
    PAUSED: "bg-amber-500/15 text-amber-400",
    ARCHIVED: "bg-zinc-500/15 text-zinc-400",
  };

  return (
    <Card className="transition-colors hover:border-primary/40">
      <CardContent className="space-y-4 p-5">
        <div className="flex items-start justify-between">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{website.name}</p>
            <a
              href={`https://${website.domain}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 truncate text-xs text-muted-foreground hover:text-primary"
            >
              {website.domain}
              <ExternalLink className="h-3 w-3 shrink-0" />
            </a>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={onEdit}>
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onDelete} className="text-destructive focus:text-destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center gap-2">
          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusColor[website.status]}`}>
            {website.status}
          </span>
          {website.niche && (
            <span className="rounded-full bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
              {website.niche}
            </span>
          )}
        </div>

        <p className="text-xs text-muted-foreground">
          Added {new Date(website.createdAt).toLocaleDateString()}
        </p>
      </CardContent>
    </Card>
  );
}
