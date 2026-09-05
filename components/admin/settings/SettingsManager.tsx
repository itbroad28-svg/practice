"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Save, KeyRound, Store, Plug } from "lucide-react";
import type { StoreSettings, SystemComponentStatus } from "@/lib/db/types";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";
import { PLATFORM_LABEL } from "@/lib/constants";

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between rounded-xl border border-[var(--border-subtle)] px-3.5 py-2.5"
    >
      <span className="text-sm font-medium">{label}</span>
      <span className={`relative h-6 w-11 rounded-full transition-colors ${checked ? "bg-brand-600" : "bg-[var(--bg-muted)]"}`}>
        <span className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-5" : "translate-x-0.5"}`} />
      </span>
    </button>
  );
}

export function SettingsManager({ initialSettings, systemStatus }: { initialSettings: StoreSettings; systemStatus: SystemComponentStatus[] }) {
  const { push } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [settings, setSettings] = useState(initialSettings);
  const [savingSettings, setSavingSettings] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(() => {
    const connected = searchParams.get("social_connected");
    const error = searchParams.get("social_error");
    if (connected) push(`${PLATFORM_LABEL[connected] ?? connected} connected successfully`, "success");
    if (error) push(`Social connect failed: ${error}`, "error");
    if (connected || error) router.replace("/admin/settings");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  async function saveSettings(e: React.FormEvent) {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (!res.ok) {
        push("Failed to save settings", "error");
        return;
      }
      push("Store settings saved", "success");
      router.refresh();
    } finally {
      setSavingSettings(false);
    }
  }

  async function savePassword(e: React.FormEvent) {
    e.preventDefault();
    setSavingPassword(true);
    try {
      const res = await fetch("/api/auth/password", {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        push(data.error ?? "Failed to change password", "error");
        return;
      }
      push("Password updated", "success");
      setCurrentPassword("");
      setNewPassword("");
    } finally {
      setSavingPassword(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><Store className="size-4" /> Store Settings</CardTitle></CardHeader>
        <CardBody>
          <form onSubmit={saveSettings} className="space-y-4">
            <div>
              <Label>Store Name</Label>
              <Input value={settings.siteName} onChange={(e) => setSettings((s) => ({ ...s, siteName: e.target.value }))} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Support Email</Label>
                <Input type="email" value={settings.supportEmail} onChange={(e) => setSettings((s) => ({ ...s, supportEmail: e.target.value }))} />
              </div>
              <div>
                <Label>Support Phone</Label>
                <Input value={settings.supportPhone} onChange={(e) => setSettings((s) => ({ ...s, supportPhone: e.target.value }))} />
              </div>
            </div>
            <div>
              <Label>Free Shipping Threshold (PKR)</Label>
              <Input type="number" min={0} value={settings.freeShippingThreshold} onChange={(e) => setSettings((s) => ({ ...s, freeShippingThreshold: Number(e.target.value) }))} />
            </div>
            <div className="space-y-2">
              <Label>Payment Methods</Label>
              <Toggle checked={settings.codEnabled} onChange={(v) => setSettings((s) => ({ ...s, codEnabled: v }))} label="Cash on Delivery" />
              <Toggle checked={settings.cardEnabled} onChange={(v) => setSettings((s) => ({ ...s, cardEnabled: v }))} label="Credit / Debit Card (Stripe)" />
              <Toggle checked={settings.easypaisaEnabled} onChange={(v) => setSettings((s) => ({ ...s, easypaisaEnabled: v }))} label="Easypaisa" />
            </div>
            <Button type="submit" loading={savingSettings} className="gap-1.5"><Save className="size-4" /> Save Settings</Button>
          </form>
        </CardBody>
      </Card>

      <div className="space-y-6">
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><KeyRound className="size-4" /> Change Password</CardTitle></CardHeader>
          <CardBody>
            <form onSubmit={savePassword} className="space-y-4">
              <div>
                <Label>Current Password</Label>
                <Input type="password" required value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
              </div>
              <div>
                <Label>New Password</Label>
                <Input type="password" required minLength={6} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
              </div>
              <Button type="submit" loading={savingPassword}>Update Password</Button>
            </form>
          </CardBody>
        </Card>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Plug className="size-4" /> Integrations</CardTitle></CardHeader>
          <CardBody className="space-y-2.5">
            {systemStatus
              .filter((s) => ["ai_script", "ai_voice", "ffmpeg", "social"].includes(s.key))
              .map((s) => (
                <div key={s.key} className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] px-3.5 py-2.5 text-sm">
                  <div>
                    <p className="font-medium">{s.name}</p>
                    <p className="text-xs text-[var(--text-tertiary)]">{s.detail}</p>
                  </div>
                  <span className={`size-2.5 shrink-0 rounded-full ${s.status === "operational" ? "bg-emerald-500" : s.status === "degraded" ? "bg-amber-500" : "bg-red-500"}`} />
                </div>
              ))}
            <p className="pt-1 text-xs text-[var(--text-tertiary)]">
              Configure API keys as environment variables (see README) to enable each integration — the app runs fully
              in demo mode without them.
            </p>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
