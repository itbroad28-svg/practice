import { AdminPageHeader } from "@/components/admin/AdminShell";
import { SocialPublishingManager } from "@/components/admin/social/SocialPublishingManager";
import { listSocialAccounts, listSocialPosts, listVideos } from "@/lib/db/repo";

export default async function SocialPublishingPage({ searchParams }: { searchParams: Promise<{ videoId?: string }> }) {
  const { videoId } = await searchParams;
  const accounts = listSocialAccounts();
  const posts = listSocialPosts();
  const readyVideos = listVideos().filter((v) => v.stage === "ready" && v.outputUrl);

  return (
    <>
      <AdminPageHeader title="Social Publishing" subtitle="Connect accounts and publish generated ad videos" />
      <div className="p-4 sm:p-6">
        <SocialPublishingManager accounts={accounts} readyVideos={readyVideos} posts={posts} preselectedVideoId={videoId} />
      </div>
    </>
  );
}
