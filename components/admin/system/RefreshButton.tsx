"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function RefreshButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  return (
    <Button
      variant="outline"
      size="sm"
      loading={loading}
      className="gap-1.5"
      onClick={() => {
        setLoading(true);
        router.refresh();
        setTimeout(() => setLoading(false), 500);
      }}
    >
      <RefreshCw className="size-3.5" /> Refresh
    </Button>
  );
}
