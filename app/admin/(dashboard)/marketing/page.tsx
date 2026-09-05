import Link from "next/link";
import { Tag, Sparkles, Video, Share2 } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminShell";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ProductImage } from "@/components/ui/ProductImage";
import { Button } from "@/components/ui/Button";
import { listAiHuntResults, listProducts } from "@/lib/db/repo";
import { formatPKR } from "@/lib/utils";

export default async function MarketingPage() {
  const products = listProducts();
  const onDeal = products.filter((p) => p.compareAtPrice && p.compareAtPrice > p.price);
  const avgDiscount =
    onDeal.length > 0
      ? Math.round(onDeal.reduce((sum, p) => sum + (1 - p.price / (p.compareAtPrice ?? p.price)) * 100, 0) / onDeal.length)
      : 0;
  const huntResults = listAiHuntResults().slice(0, 4);

  return (
    <>
      <AdminPageHeader title="Marketing" subtitle="Promotions, deals, and AI-driven campaign ideas" />
      <div className="space-y-6 p-4 sm:p-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Card><CardBody><p className="text-xs text-[var(--text-tertiary)]">Active Deals</p><p className="text-2xl font-bold">{onDeal.length}</p></CardBody></Card>
          <Card><CardBody><p className="text-xs text-[var(--text-tertiary)]">Avg. Discount</p><p className="text-2xl font-bold">{avgDiscount}%</p></CardBody></Card>
          <Card><CardBody><p className="text-xs text-[var(--text-tertiary)]">Trending Products</p><p className="text-2xl font-bold">{products.filter((p) => p.trending).length}</p></CardBody></Card>
          <Card><CardBody><p className="text-xs text-[var(--text-tertiary)]">Free Shipping Threshold</p><p className="text-2xl font-bold">PKR 30K</p></CardBody></Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Suggested Campaigns</CardTitle>
            <span className="text-xs text-[var(--text-tertiary)]">Based on AI Product Hunting scores</span>
          </CardHeader>
          <CardBody className="space-y-3">
            {huntResults.map((r) => (
              <div key={r.id} className="flex flex-col gap-3 rounded-xl border border-[var(--border-subtle)] p-3 sm:flex-row sm:items-center">
                <ProductImage seed={r.productName} className="size-12 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{r.productName}</p>
                  <p className="text-xs text-[var(--text-tertiary)]">
                    Launch a {r.score}%-scored campaign — suggested price {formatPKR(r.suggestedPrice)}, potential profit {formatPKR(r.potentialProfit)}
                  </p>
                </div>
                {r.trending && <Badge color="pink">🔥 Trending</Badge>}
                <Link href={`/admin/video-automation?productId=${r.productId}`}>
                  <Button size="sm" variant="outline" className="gap-1.5"><Video className="size-3.5" /> Create Video Ad</Button>
                </Link>
              </div>
            ))}
          </CardBody>
        </Card>

        <div className="grid gap-4 sm:grid-cols-3">
          <Link href="/admin/ai-hunting">
            <Card className="tilt-card h-full">
              <CardBody className="flex flex-col items-center gap-2 py-8 text-center">
                <Sparkles className="size-8 text-brand-600" />
                <p className="font-semibold">Hunt New Products</p>
                <p className="text-xs text-[var(--text-tertiary)]">Find the next winning product to promote</p>
              </CardBody>
            </Card>
          </Link>
          <Link href="/admin/video-automation">
            <Card className="tilt-card h-full">
              <CardBody className="flex flex-col items-center gap-2 py-8 text-center">
                <Video className="size-8 text-teal-600" />
                <p className="font-semibold">Create Ad Video</p>
                <p className="text-xs text-[var(--text-tertiary)]">Generate a bilingual script, voice, and video</p>
              </CardBody>
            </Card>
          </Link>
          <Link href="/admin/social-publishing">
            <Card className="tilt-card h-full">
              <CardBody className="flex flex-col items-center gap-2 py-8 text-center">
                <Share2 className="size-8 text-fuchsia-600" />
                <p className="font-semibold">Publish to Social</p>
                <p className="text-xs text-[var(--text-tertiary)]">Push videos to TikTok, Facebook & Instagram</p>
              </CardBody>
            </Card>
          </Link>
        </div>

        <Card>
          <CardHeader><CardTitle>Products on Deal</CardTitle></CardHeader>
          <CardBody className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {onDeal.slice(0, 6).map((p) => (
              <div key={p.id} className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] p-2.5">
                <ProductImage seed={p.name} className="size-10 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{p.name}</p>
                  <p className="text-xs text-[var(--text-tertiary)]">
                    <span className="font-semibold text-red-500">{formatPKR(p.price)}</span>{" "}
                    <span className="line-through">{formatPKR(p.compareAtPrice!)}</span>
                  </p>
                </div>
                <Tag className="size-4 text-red-400" />
              </div>
            ))}
          </CardBody>
        </Card>
      </div>
    </>
  );
}
