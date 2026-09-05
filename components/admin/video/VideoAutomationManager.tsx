"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Film, Loader2, Play, Share2, TriangleAlert } from "lucide-react";
import type { Product, VideoJob } from "@/lib/db/types";
import { Card, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Select, Label } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { ProductImage } from "@/components/ui/ProductImage";
import { PipelineStepper } from "@/components/admin/PipelineStepper";
import { useToast } from "@/components/ui/Toast";
import Link from "next/link";

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const TERMINAL_STAGES = new Set(["ready", "published", "failed"]);

function VideoJobCard({ job, onProcessing }: { job: VideoJob; onProcessing: (id: string, video: VideoJob) => void }) {
  const [running, setRunning] = useState(false);
  const { push } = useToast();

  async function runPipeline() {
    setRunning(true);
    let current = job;
    try {
      while (!TERMINAL_STAGES.has(current.stage)) {
        const res = await fetch(`/api/video/${current.id}/advance`, { method: "POST" });
        const data = await res.json();
        if (!res.ok) {
          push("Video pipeline failed", "error");
          break;
        }
        current = data.video;
        onProcessing(current.id, current);
        await sleep(650);
      }
      if (current.stage === "ready") push(`"${current.productName}" video is ready to publish!`, "success");
    } finally {
      setRunning(false);
    }
  }

  return (
    <Card className="tilt-card">
      <CardBody className="space-y-4">
        <div className="flex items-center gap-3">
          <ProductImage seed={job.productName} className="size-12 shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold">{job.productName}</p>
            <p className="text-xs text-[var(--text-tertiary)]">{new Date(job.createdAt).toLocaleString()}</p>
          </div>
          {job.stage === "ready" && job.outputUrl && (
            <Link href={`/admin/social-publishing?videoId=${job.id}`}>
              <Button size="sm" className="gap-1.5"><Share2 className="size-3.5" /> Publish</Button>
            </Link>
          )}
          {!TERMINAL_STAGES.has(job.stage) && (
            <Button size="sm" variant="outline" onClick={runPipeline} loading={running} className="gap-1.5">
              {running ? <Loader2 className="size-3.5 animate-spin" /> : <Play className="size-3.5" />} {running ? "Processing" : "Resume"}
            </Button>
          )}
        </div>

        <PipelineStepper stage={job.stage} compact />

        {job.script && (
          <div className="space-y-2 rounded-xl bg-[var(--bg-surface-2)] p-3 text-sm">
            <p className="font-semibold text-[var(--text-primary)]">🇵🇰 Urdu</p>
            <p className="text-[var(--text-secondary)]">{job.script.urdu}</p>
            <p className="font-semibold text-[var(--text-primary)]">🇬🇧 English</p>
            <p className="text-[var(--text-secondary)]">{job.script.english}</p>
          </div>
        )}

        {job.stage === "ready" && job.outputUrl && (
          <video src={job.outputUrl} controls className="w-full rounded-xl bg-black" style={{ aspectRatio: "9/16", maxHeight: 360 }} />
        )}
        {job.error && (
          <div className="flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-800 dark:bg-amber-500/10 dark:text-amber-300">
            <TriangleAlert className="mt-0.5 size-3.5 shrink-0" /> {job.error}
          </div>
        )}
      </CardBody>
    </Card>
  );
}

export function VideoAutomationManager({
  initialVideos,
  products,
  preselectedProductId,
}: {
  initialVideos: VideoJob[];
  products: Product[];
  preselectedProductId?: string;
}) {
  const [videos, setVideos] = useState(initialVideos);
  const [modalOpen, setModalOpen] = useState(!!preselectedProductId);
  const [productId, setProductId] = useState(preselectedProductId ?? products[0]?.id ?? "");
  const [creating, setCreating] = useState(false);
  const autoRunRef = useRef<string | null>(null);
  const { push } = useToast();

  function upsertVideo(id: string, video: VideoJob) {
    setVideos((prev) => (prev.some((v) => v.id === id) ? prev.map((v) => (v.id === id ? video : v)) : [video, ...prev]));
  }

  async function createJob() {
    if (!productId) return;
    setCreating(true);
    try {
      const res = await fetch("/api/video", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ productId }),
      });
      if (!res.ok) {
        push("Failed to start video job", "error");
        return;
      }
      const data = await res.json();
      upsertVideo(data.video.id, data.video);
      setModalOpen(false);
      autoRunRef.current = data.video.id;
    } finally {
      setCreating(false);
    }
  }

  useEffect(() => {
    if (!autoRunRef.current) return;
    const id = autoRunRef.current;
    autoRunRef.current = null;

    let cancelled = false;
    (async () => {
      let current: VideoJob | undefined = videos.find((v) => v.id === id);
      while (current && !TERMINAL_STAGES.has(current.stage) && !cancelled) {
        const currentId: string = current.id;
        const res = await fetch(`/api/video/${currentId}/advance`, { method: "POST" });
        const data: { video?: VideoJob } = await res.json();
        if (!res.ok || cancelled || !data.video) break;
        current = data.video;
        upsertVideo(current.id, current);
        await sleep(650);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videos.length]);

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button onClick={() => setModalOpen(true)} className="gap-1.5"><Film className="size-4" /> Create New Video</Button>
      </div>

      {videos.length === 0 ? (
        <Card>
          <CardBody className="py-16 text-center text-[var(--text-tertiary)]">
            No videos yet. Create one from a product or from AI Product Hunting results.
          </CardBody>
        </Card>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {videos.map((v, i) => (
            <motion.div key={v.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
              <VideoJobCard job={v} onProcessing={upsertVideo} />
            </motion.div>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create Ad Video">
        <div className="space-y-4">
          <div>
            <Label>Product</Label>
            <Select value={productId} onChange={(e) => setProductId(e.target.value)}>
              {products.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </Select>
          </div>
          <p className="text-xs text-[var(--text-tertiary)]">
            This generates a bilingual (Urdu + English) script, a voice-over, and renders a short vertical ad video
            automatically. The pipeline runs live below.
          </p>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={createJob} loading={creating}>Start Pipeline</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
