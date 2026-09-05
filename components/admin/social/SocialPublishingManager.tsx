"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Send, Loader2 } from "lucide-react";
import type { SocialAccount, SocialPlatform, SocialPost, VideoJob } from "@/lib/db/types";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/Card";
import { SocialAccountCard } from "@/components/admin/SocialAccountCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Textarea, Label, Input } from "@/components/ui/Input";
import { ProductImage } from "@/components/ui/ProductImage";
import { useToast } from "@/components/ui/Toast";
import { PLATFORM_LABEL } from "@/lib/constants";
import { formatDateTime } from "@/lib/utils";
import { TikTokIcon, FacebookIcon, InstagramIcon } from "@/components/icons/SocialIcons";

const PLATFORM_ICON = { tiktok: TikTokIcon, facebook: FacebookIcon, instagram: InstagramIcon };
const STATUS_COLOR: Record<string, string> = { scheduled: "amber", published: "green", failed: "red" };

export function SocialPublishingManager({
  accounts: initialAccounts,
  readyVideos,
  posts: initialPosts,
  preselectedVideoId,
}: {
  accounts: SocialAccount[];
  readyVideos: VideoJob[];
  posts: SocialPost[];
  preselectedVideoId?: string;
}) {
  const router = useRouter();
  const { push } = useToast();
  const [accounts, setAccounts] = useState(initialAccounts);
  const [posts, setPosts] = useState(initialPosts);
  const [publishing, setPublishing] = useState<VideoJob | null>(
    preselectedVideoId ? readyVideos.find((v) => v.id === preselectedVideoId) ?? null : null
  );
  const [platforms, setPlatforms] = useState<SocialPlatform[]>(["tiktok", "facebook", "instagram"]);
  const [caption, setCaption] = useState("");
  const [scheduledFor, setScheduledFor] = useState("");
  const [saving, setSaving] = useState(false);

  function openPublish(video: VideoJob) {
    setPublishing(video);
    setCaption(`${video.productName} — ab available hai! Order karein abhi, Cash on Delivery ke sath. #AutoCommerce #Pakistan`);
    setScheduledFor("");
  }

  function togglePlatform(p: SocialPlatform) {
    setPlatforms((prev) => (prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]));
  }

  async function refreshAccounts() {
    const res = await fetch("/api/social/accounts");
    const data = await res.json();
    setAccounts(data.accounts);
    router.refresh();
  }

  async function submitPublish(e: React.FormEvent) {
    e.preventDefault();
    if (!publishing || platforms.length === 0) return;
    setSaving(true);
    try {
      const res = await fetch("/api/social/posts", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          videoId: publishing.id,
          platforms,
          caption,
          scheduledFor: scheduledFor ? new Date(scheduledFor).toISOString() : undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        push(data.error ?? "Failed to publish", "error");
        return;
      }
      setPosts((prev) => [...data.posts, ...prev]);
      push(scheduledFor ? "Post scheduled" : "Published to selected platforms", "success");
      setPublishing(null);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        {accounts.map((a) => (
          <SocialAccountCard key={a.id} account={a} onChange={refreshAccounts} />
        ))}
      </div>

      <Card>
        <CardHeader><CardTitle>Ready to Publish</CardTitle></CardHeader>
        <CardBody className="space-y-3">
          {readyVideos.length === 0 && <p className="text-sm text-[var(--text-tertiary)]">No rendered videos yet — create one from Video Automation.</p>}
          {readyVideos.map((v) => (
            <div key={v.id} className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] p-3">
              <ProductImage seed={v.productName} className="size-12 shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{v.productName}</p>
                <p className="text-xs text-[var(--text-tertiary)]">{v.durationSec}s ad video</p>
              </div>
              <Button size="sm" onClick={() => openPublish(v)} className="gap-1.5"><Send className="size-3.5" /> Publish</Button>
            </div>
          ))}
        </CardBody>
      </Card>

      <Card>
        <CardHeader><CardTitle>Post History</CardTitle></CardHeader>
        <CardBody className="space-y-2">
          {posts.length === 0 && <p className="text-sm text-[var(--text-tertiary)]">No posts yet.</p>}
          {posts.map((p) => {
            const Icon = PLATFORM_ICON[p.platform];
            return (
              <div key={p.id} className="flex items-center gap-3 border-b border-[var(--border-subtle)] py-2.5 last:border-0">
                <div className="flex size-9 items-center justify-center rounded-lg bg-[var(--bg-muted)]"><Icon className="size-4" /></div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{p.productName}</p>
                  <p className="truncate text-xs text-[var(--text-tertiary)]">{p.caption}</p>
                </div>
                <div className="text-right">
                  <Badge color={STATUS_COLOR[p.status]}>{p.status}</Badge>
                  <p className="mt-0.5 text-[10px] text-[var(--text-tertiary)]">
                    {p.publishedAt ? formatDateTime(p.publishedAt) : p.scheduledFor ? `Scheduled ${formatDateTime(p.scheduledFor)}` : ""}
                  </p>
                </div>
              </div>
            );
          })}
        </CardBody>
      </Card>

      <Modal open={!!publishing} onClose={() => setPublishing(null)} title={`Publish — ${publishing?.productName}`}>
        <form onSubmit={submitPublish} className="space-y-4">
          <div>
            <Label>Platforms</Label>
            <div className="flex gap-2">
              {(["tiktok", "facebook", "instagram"] as const).map((p) => (
                <button
                  type="button"
                  key={p}
                  onClick={() => togglePlatform(p)}
                  className={`flex-1 rounded-xl border py-2 text-sm font-medium ${platforms.includes(p) ? "border-brand-500 bg-brand-50 text-brand-700" : "border-[var(--border-subtle)] text-[var(--text-secondary)]"}`}
                >
                  {PLATFORM_LABEL[p]}
                </button>
              ))}
            </div>
          </div>
          <div>
            <Label>Caption</Label>
            <Textarea required value={caption} onChange={(e) => setCaption(e.target.value)} />
          </div>
          <div>
            <Label>Schedule for later (optional)</Label>
            <Input type="datetime-local" value={scheduledFor} onChange={(e) => setScheduledFor(e.target.value)} />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setPublishing(null)}>Cancel</Button>
            <Button type="submit" loading={saving} disabled={platforms.length === 0} className="gap-1.5">
              {saving ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
              {scheduledFor ? "Schedule" : "Publish Now"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
