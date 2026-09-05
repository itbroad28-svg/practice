import { AdminPageHeader } from "@/components/admin/AdminShell";
import { AiHuntingManager } from "@/components/admin/ai-hunting/AiHuntingManager";
import { listAiHuntResults } from "@/lib/db/repo";

export default async function AiHuntingPage() {
  const results = listAiHuntResults();
  return (
    <>
      <AdminPageHeader title="AI Product Hunting" subtitle="Discover the next winning product to promote" />
      <div className="p-4 sm:p-6">
        <AiHuntingManager initialResults={results} />
      </div>
    </>
  );
}
