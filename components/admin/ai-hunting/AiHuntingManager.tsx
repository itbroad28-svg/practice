"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, TrendingUp, Loader2, Video } from "lucide-react";
import type { AiHuntResult } from "@/lib/db/types";
import { Card, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProductImage } from "@/components/ui/ProductImage";
import { useToast } from "@/components/ui/Toast";
import { formatPKR } from "@/lib/utils";

function scoreColor(score: number) {
  if (score >= 80) return "text-emerald-500";
  if (score >= 60) return "text-amber-500";
  return "text-red-500";
}

export function AiHuntingManager({ initialResults }: { initialResults: AiHuntResult[] }) {
  const [results, setResults] = useState(initialResults);
  const [loading, setLoading] = useState(false);
  const { push } = useToast();

  async function runHunt() {
    setLoading(true);
    try {
      const res = await fetch("/api/ai/hunt", { method: "POST" });
      const data = await res.json();
      setResults(data.results);
      push(`AI hunt complete — ${data.results.length} winning products found`, "success");
    } catch {
      push("AI hunt failed", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card className="animate-gradient overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-fuchsia-600 text-white">
        <CardBody className="flex flex-col items-center gap-4 py-10 text-center">
          <Sparkles className="size-10" />
          <div>
            <h2 className="text-2xl font-bold">AI Product Hunting Engine</h2>
            <p className="mt-1 max-w-lg text-sm text-white/80">
              Scores every product in your catalog on margin, sell-through velocity, ratings, and trend signals to
              surface the next winning product to promote.
            </p>
          </div>
          <Button onClick={runHunt} loading={loading} size="lg" variant="secondary" className="gap-2 bg-white text-brand-700 hover:bg-white/90">
            {loading ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
            Hunt New Products
          </Button>
        </CardBody>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((r, i) => (
          <motion.div key={r.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card className="tilt-card h-full">
              <CardBody className="space-y-3">
                <div className="flex items-center gap-3">
                  <ProductImage seed={r.productName} className="size-14 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{r.productName}</p>
                    <p className="text-xs text-[var(--text-tertiary)]">{formatPKR(r.suggestedPrice)}</p>
                  </div>
                  <div className={`text-right ${scoreColor(r.score)}`}>
                    <p className="text-2xl font-bold leading-none">{r.score}%</p>
                    <p className="text-[10px] text-[var(--text-tertiary)]">Score</p>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-lg bg-[var(--bg-surface-2)] px-3 py-2 text-sm">
                  <span className="text-[var(--text-secondary)]">Potential Profit</span>
                  <span className="flex items-center gap-1 font-semibold text-emerald-600">
                    <TrendingUp className="size-3.5" /> {formatPKR(r.potentialProfit)}
                  </span>
                </div>

                <ul className="space-y-1 text-xs text-[var(--text-secondary)]">
                  {r.reasons.map((reason, idx) => (
                    <li key={idx} className="flex gap-1.5">
                      <span className="text-brand-500">•</span> {reason}
                    </li>
                  ))}
                </ul>

                {r.trending && <Badge color="pink">🔥 Trending</Badge>}

                <Link href={`/admin/video-automation?productId=${encodeURIComponent(r.productId)}`}>
                  <Button variant="outline" size="sm" className="w-full gap-1.5">
                    <Video className="size-3.5" /> Create Ad Video
                  </Button>
                </Link>
              </CardBody>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
