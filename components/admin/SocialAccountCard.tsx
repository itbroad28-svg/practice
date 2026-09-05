"use client";

import { useState } from "react";
import { Check, Loader2, Unlink } from "lucide-react";
import type { SocialAccount } from "@/lib/db/types";
import { TikTokIcon, FacebookIcon, InstagramIcon } from "@/components/icons/SocialIcons";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { cn } from "@/lib/utils";

const PLATFORM_META = {
  tiktok: { name: "TikTok", icon: TikTokIcon, bg: "bg-black", text: "text-white", unit: "Videos" },
  facebook: { name: "Facebook", icon: FacebookIcon, bg: "bg-[#1877F2]", text: "text-white", unit: "Posts" },
  instagram: { name: "Instagram", icon: InstagramIcon, bg: "bg-gradient-to-br from-fuchsia-500 via-red-500 to-amber-400", text: "text-white", unit: "Reels" },
} as const;

export function SocialAccountCard({ account, onChange }: { account: SocialAccount; onChange: () => void }) {
  const [loading, setLoading] = useState(false);
  const { push } = useToast();
  const meta = PLATFORM_META[account.platform];
  const Icon = meta.icon;
  const count = account.platform === "facebook" ? account.stats.posts : account.stats.videos;

  async function connect() {
    setLoading(true);
    try {
      const res = await fetch(`/api/social/connect/${account.platform}`, { method: "POST" });
      const data = await res.json();
      if (data.redirectUrl) {
        window.location.href = data.redirectUrl;
        return;
      }
      push(`${meta.name} account connected`, "success");
      onChange();
    } catch {
      push("Failed to connect account", "error");
    } finally {
      setLoading(false);
    }
  }

  async function disconnect() {
    setLoading(true);
    try {
      await fetch(`/api/social/accounts/${account.id}`, { method: "DELETE" });
      push(`${meta.name} account disconnected`, "info");
      onChange();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card-surface tilt-card flex flex-col gap-4 p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={cn("flex size-11 items-center justify-center rounded-xl", meta.bg, meta.text)}>
            <Icon className="size-5" />
          </div>
          <div>
            <p className="font-semibold text-[var(--text-primary)]">{meta.name}</p>
            <p className="text-xs text-[var(--text-tertiary)]">
              {account.status === "connected" ? account.handle : "Not connected"}
            </p>
          </div>
        </div>
        {account.status === "connected" && (
          <span className="flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
            <Check className="size-3.5" /> Connected
          </span>
        )}
      </div>

      {account.status === "connected" ? (
        <>
          <div className="grid grid-cols-2 gap-3 rounded-xl bg-[var(--bg-surface-2)] p-3">
            <div>
              <p className="text-lg font-bold text-[var(--text-primary)]">{count}</p>
              <p className="text-xs text-[var(--text-tertiary)]">{meta.unit}</p>
            </div>
            <div>
              <p className="text-lg font-bold text-[var(--text-primary)]">{account.stats.scheduled}</p>
              <p className="text-xs text-[var(--text-tertiary)]">Scheduled</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={disconnect} loading={loading} className="gap-1.5">
            <Unlink className="size-3.5" /> Disconnect
          </Button>
        </>
      ) : (
        <Button onClick={connect} loading={loading} className="w-full">
          {loading ? <Loader2 className="size-4 animate-spin" /> : `Connect ${meta.name}`}
        </Button>
      )}
    </div>
  );
}
