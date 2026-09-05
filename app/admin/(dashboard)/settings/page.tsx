import { AdminPageHeader } from "@/components/admin/AdminShell";
import { SettingsManager } from "@/components/admin/settings/SettingsManager";
import { getSettings } from "@/lib/db/repo";
import { getSystemStatus } from "@/lib/system/status";

export default async function SettingsPage() {
  const settings = getSettings();
  const systemStatus = getSystemStatus();

  return (
    <>
      <AdminPageHeader title="Settings" subtitle="Store configuration and integrations" />
      <div className="p-4 sm:p-6">
        <SettingsManager initialSettings={settings} systemStatus={systemStatus} />
      </div>
    </>
  );
}
