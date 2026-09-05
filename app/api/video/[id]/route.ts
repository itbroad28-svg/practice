import { NextRequest, NextResponse } from "next/server";
import { getVideo } from "@/lib/db/repo";
import { requireAdmin, jsonError } from "@/lib/api-helpers";

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { response } = await requireAdmin();
  if (response) return response;
  const { id } = await params;
  const video = getVideo(id);
  if (!video) return jsonError("Video job not found.", 404);
  return NextResponse.json({ video });
}
