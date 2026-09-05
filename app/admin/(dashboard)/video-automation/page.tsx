import { AdminPageHeader } from "@/components/admin/AdminShell";
import { VideoAutomationManager } from "@/components/admin/video/VideoAutomationManager";
import { listProducts, listVideos } from "@/lib/db/repo";

export default async function VideoAutomationPage({ searchParams }: { searchParams: Promise<{ productId?: string }> }) {
  const { productId } = await searchParams;
  const videos = listVideos();
  const products = listProducts();

  return (
    <>
      <AdminPageHeader title="Video Automation" subtitle="AI script, voice, and FFmpeg-rendered ad videos" />
      <div className="p-4 sm:p-6">
        <VideoAutomationManager initialVideos={videos} products={products} preselectedProductId={productId} />
      </div>
    </>
  );
}
