export type SeedPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  body: string[];
};

// Offline fallback content so /blog is never empty before a Sanity project is connected.
// Once NEXT_PUBLIC_SANITY_PROJECT_ID is set and posts are published there, those take over.
export const blogSeed: SeedPost[] = [
  {
    slug: "what-to-expect-at-your-first-physiotherapy-assessment",
    title: "What to expect at your first physiotherapy assessment",
    excerpt:
      "Your first visit is 45–60 minutes of discussion, physical examination, and an honest, plain-language plan — here's how it unfolds.",
    category: "Getting started",
    publishedAt: "2026-01-12",
    body: [
      "Walking into a physiotherapy clinic for the first time can feel uncertain, especially if you're not sure what a session actually involves. At DocFit, the first assessment is built to remove that uncertainty from the very first minute.",
      "We start with a conversation: what's bothering you, when it started, what makes it better or worse, and what you're hoping to get back to — a sport, a job, simply sleeping through the night. This context shapes everything that follows.",
      "Next comes a physical examination — checking movement, strength, and the specific patterns that reproduce or ease your symptoms. This is assessment-led care: we don't reach for a technique until the exam has told us why it's the right one.",
      "By the end of the 45–60 minute visit, you'll leave with a plain-language explanation of what we found and a realistic plan — including an honest estimate of how many sessions it's likely to take. No referral is required to book.",
    ],
  },
  {
    slug: "understanding-low-back-pain-why-movement-often-helps",
    title: "Understanding low back pain: why movement often helps",
    excerpt:
      "Low back pain can arrive suddenly or build gradually — and for most people, careful movement is part of the solution, not the risk.",
    category: "Spine health",
    publishedAt: "2026-01-26",
    body: [
      "Low back pain is one of the most common reasons people come through our door — and one of the most misunderstood. The instinct to rest completely until it 'settles' is understandable, but it's often not the fastest route back to normal.",
      "In most cases, low back pain eases with graded movement rather than strict rest. That doesn't mean pushing through sharp pain — it means finding the positions and movements your back tolerates, and building from there under guidance.",
      "Manual therapy and mobilization can reduce the guarding and stiffness that make movement feel threatening in the first place, which is often what opens the door to exercise actually working.",
      "If your back pain is spreading down a leg, or comes with numbness, weakness, or tingling, that's worth a proper assessment rather than guesswork — sciatica and nerve-root irritation respond to a more specific plan.",
    ],
  },
  {
    slug: "frozen-shoulder-what-it-is-and-what-to-expect",
    title: "Frozen shoulder: what it is and what to expect",
    excerpt:
      "Frozen shoulder is a progressive, painful stiffness — slow to develop and slow to resolve, but predictable once you understand its stages.",
    category: "Shoulder and arm",
    publishedAt: "2026-02-09",
    body: [
      "Frozen shoulder — adhesive capsulitis — earns its name honestly: it's a gradual, often painful loss of shoulder movement that can take months to develop and months to resolve.",
      "It typically moves through stages: a painful 'freezing' phase where range of motion drops, a 'frozen' phase where stiffness dominates over pain, and a 'thawing' phase where movement slowly returns.",
      "Because the timeline is long, the biggest risk is losing patience with a plan that's actually working. Manual therapy, guided mobility work, and — when appropriate — cupping or electrotherapy for pain relief, are combined to keep progress moving at each stage.",
      "The honest answer to 'how long will this take' is that it varies by stage and by person. What we commit to is telling you clearly where you are in that process and what to expect next.",
    ],
  },
  {
    slug: "dry-needling-what-it-is-and-what-it-feels-like",
    title: "Dry needling: what it is and what it feels like",
    excerpt:
      "Dry needling uses fine, single-use needles to release tight muscle bands — here's what actually happens in a session, and what it feels like.",
    category: "Treatments",
    publishedAt: "2026-02-23",
    body: [
      "Dry needling is one of the most asked-about treatments we offer, usually because it sounds more intimidating than it is. Fine, single-use needles are inserted into tight, irritable bands of muscle — often called trigger points — to trigger a release.",
      "Sessions are short, typically 20–30 minutes, and are frequently combined with manual therapy in the same visit. It's commonly used for muscle spasm, piriformis syndrome, sciatica, and stubborn neck, back, and shoulder tension.",
      "As for what it feels like: most patients describe a brief ache or a muscle 'twitch' response as the needle finds the band, followed by a sense of the muscle loosening. It can feel tender in the moment, but we always work within your comfort — this isn't about pushing through pain.",
      "Afterward, some mild soreness for a day is normal, similar to a deep massage. Most people notice looser, easier movement in the treated area within a day or two.",
    ],
  },
];

export const getSeedPostBySlug = (slug: string) => blogSeed.find((p) => p.slug === slug);
