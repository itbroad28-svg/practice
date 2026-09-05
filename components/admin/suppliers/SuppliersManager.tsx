"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Star, Plus, Phone, Mail, MapPin } from "lucide-react";
import type { Supplier, SupplierLog } from "@/lib/db/types";
import { Card, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Select, Textarea, Label } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";
import { formatDate } from "@/lib/utils";

const LOG_COLOR: Record<SupplierLog["type"], string> = { restock: "green", delay: "amber", quality: "red", info: "blue" };

export function SuppliersManager({ suppliers }: { suppliers: Supplier[] }) {
  const router = useRouter();
  const { push } = useToast();
  const [logging, setLogging] = useState<Supplier | null>(null);
  const [type, setType] = useState<SupplierLog["type"]>("info");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  async function submitLog(e: React.FormEvent) {
    e.preventDefault();
    if (!logging) return;
    setSaving(true);
    try {
      await fetch(`/api/suppliers/${logging.id}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ type, message }),
      });
      push("Log entry added", "success");
      setLogging(null);
      setMessage("");
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-5">
      {suppliers.map((s) => (
        <Card key={s.id}>
          <CardBody className="space-y-4">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <p className="font-bold">{s.name}</p>
                <p className="text-sm text-[var(--text-tertiary)]">{s.markazName}</p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--text-secondary)]">
                  <span className="flex items-center gap-1"><Phone className="size-3.5" /> {s.phone}</span>
                  <span className="flex items-center gap-1"><Mail className="size-3.5" /> {s.email}</span>
                  <span className="flex items-center gap-1"><MapPin className="size-3.5" /> {s.city}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge color="purple"><Star className="size-3.5 fill-current" /> {s.rating}</Badge>
                <Badge color="gray">{s.productsSupplied} products</Badge>
                <Button size="sm" variant="outline" onClick={() => setLogging(s)} className="gap-1"><Plus className="size-3.5" /> Log</Button>
              </div>
            </div>
            <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3">
              {s.logs.slice(0, 4).map((log, i) => (
                <div key={i} className="flex items-start gap-2 text-sm">
                  <Badge color={LOG_COLOR[log.type]} className="mt-0.5 shrink-0">{log.type}</Badge>
                  <div>
                    <p className="text-[var(--text-secondary)]">{log.message}</p>
                    <p className="text-xs text-[var(--text-tertiary)]">{formatDate(log.date)}</p>
                  </div>
                </div>
              ))}
              {s.logs.length === 0 && <p className="text-xs text-[var(--text-tertiary)]">No log entries yet.</p>}
            </div>
          </CardBody>
        </Card>
      ))}

      <Modal open={!!logging} onClose={() => setLogging(null)} title={`Add log — ${logging?.name}`}>
        <form onSubmit={submitLog} className="space-y-4">
          <div>
            <Label>Type</Label>
            <Select value={type} onChange={(e) => setType(e.target.value as SupplierLog["type"])}>
              <option value="info">Info</option>
              <option value="restock">Restock</option>
              <option value="delay">Delay</option>
              <option value="quality">Quality Issue</option>
            </Select>
          </div>
          <div>
            <Label>Message</Label>
            <Textarea required value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Describe what happened..." />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setLogging(null)}>Cancel</Button>
            <Button type="submit" loading={saving}>Add Log</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
