import { ShoppingCart, Sparkles, Video, Share2 } from "lucide-react";
import { SITE_NAME } from "@/lib/constants";

const STEPS = [
  { icon: Sparkles, title: "AI hunts winning products", detail: "Our engine scores every product on margin, demand, and trend signals." },
  { icon: Video, title: "AI generates bilingual ad videos", detail: "A script, voice-over, and rendered video are produced automatically." },
  { icon: Share2, title: "Auto-published to social media", detail: "Videos go out to TikTok, Facebook, and Instagram to drive traffic here." },
  { icon: ShoppingCart, title: "You shop with confidence", detail: "Browse, buy, and pay Cash on Delivery — fast and simple." },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-14">
      <h1 className="text-3xl font-bold">About {SITE_NAME}</h1>
      <p className="mt-4 text-[var(--text-secondary)]">
        {SITE_NAME} is an AI-powered ecommerce automation platform. Behind every product you see here is a pipeline
        that discovers winning products, creates marketing videos in Urdu and English, and publishes them across
        social media — so we can offer premium tech gadgets at the best prices, delivered fast across Pakistan.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {STEPS.map((s) => (
          <div key={s.title} className="card-surface flex gap-3 p-5">
            <s.icon className="size-8 shrink-0 text-brand-600" />
            <div>
              <p className="font-semibold">{s.title}</p>
              <p className="text-sm text-[var(--text-tertiary)]">{s.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
