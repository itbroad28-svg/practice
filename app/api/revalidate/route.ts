import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

export async function POST(req: NextRequest) {
  try {
    const { isValidSignature, body } = await parseBody<{ slug?: string }>(
      req,
      process.env.SANITY_REVALIDATE_SECRET
    );

    if (!isValidSignature) {
      return NextResponse.json({ success: false, error: "Invalid signature" }, { status: 401 });
    }

    revalidatePath("/blog");
    if (body?.slug) revalidatePath(`/blog/${body.slug}`);

    return NextResponse.json({ success: true, revalidated: true, now: Date.now() });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 }
    );
  }
}
